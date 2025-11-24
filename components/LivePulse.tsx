import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

// --- Audio Encoding / Decoding Helpers ---

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function createBlob(data: Float32Array): { data: string; mimeType: string } {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

// --- Component ---

const LivePulse: React.FC = () => {
  const [connected, setConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Refs for audio handling to persist across renders
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const cleanup = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    
    // Stop all playing sources
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (inputAudioContextRef.current) {
      inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }
    setConnected(false);
    setIsSpeaking(false);
    nextStartTimeRef.current = 0;
  };

  const connect = async () => {
    setError(null);
    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) throw new Error("API Key not found");

      const ai = new GoogleGenAI({ apiKey });
      
      // Initialize Audio Contexts
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      
      inputAudioContextRef.current = inputCtx;
      audioContextRef.current = outputCtx;

      // Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Connect to Gemini Live
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: "You are Exodiak, a helpful and professional creative technologist assistant. Keep responses concise.",
        },
        callbacks: {
            onopen: () => {
            setConnected(true);
            
            // Setup Input Processing
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;
            
            processor.onaudioprocess = (e) => {
                const inputData = e.inputBuffer.getChannelData(0);
                const pcmBlob = createBlob(inputData);
                
                sessionPromise.then((session) => {
                    session.sendRealtimeInput({ media: pcmBlob });
                });
            };
            
            source.connect(processor);
            processor.connect(inputCtx.destination);
            },
            onmessage: async (message: LiveServerMessage) => {
                const audioData = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                if (audioData) {
                    setIsSpeaking(true);
                    const ctx = audioContextRef.current;
                    if (!ctx) return;

                    // Ensure time sync
                    nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                    
                    const audioBuffer = await decodeAudioData(
                        decode(audioData),
                        ctx,
                        24000,
                        1
                    );

                    const source = ctx.createBufferSource();
                    source.buffer = audioBuffer;
                    source.connect(ctx.destination);
                    
                    source.addEventListener('ended', () => {
                        sourcesRef.current.delete(source);
                        if (sourcesRef.current.size === 0) setIsSpeaking(false);
                    });

                    source.start(nextStartTimeRef.current);
                    nextStartTimeRef.current += audioBuffer.duration;
                    sourcesRef.current.add(source);
                }
                
                if (message.serverContent?.interrupted) {
                    sourcesRef.current.forEach(s => s.stop());
                    sourcesRef.current.clear();
                    setIsSpeaking(false);
                    nextStartTimeRef.current = 0;
                }
            },
            onclose: () => {
                cleanup();
            },
            onerror: (e) => {
                console.error(e);
                setError("Connection error.");
                cleanup();
            }
        }
      });
      
      sessionRef.current = await sessionPromise;
      
    } catch (e: any) {
      console.error(e);
      setError(e.message || "Failed to connect.");
      cleanup();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => cleanup();
  }, []);

  return (
    <div className="w-full bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none"></div>

      <h3 className="text-2xl font-serif text-white mb-2 relative z-10">Real-time Interface</h3>
      <p className="text-zinc-400 text-sm max-w-md mb-8 relative z-10">
        Connect directly to the neural interface using Gemini 2.5 Flash Native Audio.
        Speak naturally to interact.
      </p>

      {/* Visualizer / Status Indicator */}
      <div className="relative mb-8">
        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-700 ${
          connected 
            ? isSpeaking 
               ? 'bg-indigo-500 shadow-[0_0_50px_rgba(99,102,241,0.6)] scale-110' 
               : 'bg-emerald-500/80 shadow-[0_0_30px_rgba(16,185,129,0.3)]'
            : 'bg-zinc-800 shadow-inner'
        }`}>
            {/* Inner pulsing circle */}
            {connected && (
                <div className={`absolute inset-0 rounded-full border border-white/20 animate-ping ${isSpeaking ? 'duration-[1s]' : 'duration-[3s]'}`}></div>
            )}
            
            {/* Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-12 w-12 transition-colors ${connected ? 'text-white' : 'text-zinc-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {connected ? (
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              ) : (
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              )}
            </svg>
        </div>
      </div>

      {error && (
        <p className="text-red-400 text-xs mb-4">{error}</p>
      )}

      {!connected ? (
        <button 
            onClick={connect}
            className="px-8 py-3 bg-white text-zinc-950 rounded-full font-medium text-sm hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10 z-10"
        >
            Initialize Connection
        </button>
      ) : (
        <button 
            onClick={cleanup}
            className="px-8 py-3 bg-zinc-800 text-red-400 border border-red-900/50 rounded-full font-medium text-sm hover:bg-zinc-700 transition-colors z-10"
        >
            Terminate Link
        </button>
      )}
      
      <div className="mt-6 flex items-center gap-2 text-[10px] text-zinc-600 uppercase tracking-widest font-medium">
         <span className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></span>
         {connected ? "System Online" : "System Offline"}
      </div>
    </div>
  );
};

export default LivePulse;
