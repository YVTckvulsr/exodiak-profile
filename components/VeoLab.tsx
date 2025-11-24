import React, { useState } from 'react';
import { generateVeoVideo } from '../services/geminiService';
import { VideoGenerationState } from '../types';

const VeoLab: React.FC = () => {
  const [prompt, setPrompt] = useState('A futuristic cybersecurity command center with neon green data streams, cinematic lighting, 4k');
  const [videoState, setVideoState] = useState<VideoGenerationState>({
    isLoading: false,
    statusMessage: '',
    videoUri: null,
    error: null
  });

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    // Check for API Key first (client-side check for prompt flow)
    if (typeof window !== 'undefined' && window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if(!hasKey) {
            await window.aistudio.openSelectKey();
            // We assume success and continue, or user re-clicks.
            // But let's verify before API call in service.
        }
    }

    setVideoState({
      isLoading: true,
      statusMessage: 'Initializing Quantum Render...',
      videoUri: null,
      error: null
    });

    try {
      const uri = await generateVeoVideo(prompt);
      setVideoState({
        isLoading: false,
        statusMessage: 'Render Complete.',
        videoUri: uri,
        error: null
      });
    } catch (e: any) {
      setVideoState({
        isLoading: false,
        statusMessage: '',
        videoUri: null,
        error: e.message || 'An error occurred during generation.'
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-slate-900/80 backdrop-blur-md border border-emerald-500/30 rounded-lg shadow-2xl">
      <div className="mb-6 border-b border-emerald-500/20 pb-4">
        <h2 className="text-2xl font-display text-emerald-400 mb-2">Exodiak Creative Lab <span className="text-xs align-top text-emerald-600 border border-emerald-600 px-1 rounded">VEO-3.1</span></h2>
        <p className="text-slate-400 text-sm">
          Pushing visual technology limits. Generate high-fidelity futuristic concepts using Google's Veo model.
          <br/>
          <span className="text-xs text-yellow-500/80">* Requires paid API key selection (Billing enabled project)</span>
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-emerald-500 text-xs uppercase tracking-wider mb-2">Prompt Directive</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 bg-black/50 border border-emerald-900 rounded p-3 text-emerald-100 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
              placeholder="Describe the simulation..."
            />
            <button 
              onClick={handleGenerate}
              disabled={videoState.isLoading}
              className={`px-6 py-3 font-bold uppercase tracking-wider transition-all clip-path-slant
                ${videoState.isLoading 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-emerald-600 text-black hover:bg-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                }`}
            >
              {videoState.isLoading ? 'Processing' : 'Generate'}
            </button>
          </div>
        </div>

        <div className="min-h-[300px] w-full bg-black/60 rounded-lg border border-emerald-900/50 flex items-center justify-center relative overflow-hidden group">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

          {videoState.isLoading && (
            <div className="text-center z-10">
              <div className="w-16 h-16 border-4 border-emerald-900 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-emerald-500 animate-pulse font-mono text-sm">{videoState.statusMessage}</p>
              <p className="text-slate-500 text-xs mt-2">This may take a minute...</p>
            </div>
          )}

          {!videoState.isLoading && !videoState.videoUri && !videoState.error && (
            <p className="text-slate-600 font-mono text-sm z-10">System Ready. Awaiting Input.</p>
          )}

          {videoState.error && (
            <div className="text-red-400 text-center z-10 p-4">
              <p className="font-bold">SYSTEM ERROR</p>
              <p className="text-sm font-mono mt-2">{videoState.error}</p>
            </div>
          )}

          {videoState.videoUri && (
            <video 
              src={videoState.videoUri} 
              controls 
              autoPlay 
              loop 
              className="w-full h-full object-contain z-10"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default VeoLab;