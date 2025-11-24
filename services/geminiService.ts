import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateChatResponse = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  const ai = getClient();
  const model = "gemini-2.5-flash"; 
  
  const chat = ai.chats.create({
    model: model,
    history: history,
    config: {
      systemInstruction: "You are the AI portfolio assistant for Exodiak. You are professional, warm, and helpful. You answer questions about Exodiak's skills in Cybersecurity, Software Engineering, and System Architecture concisely and politely. Avoid excessive technical jargon unless asked.",
    }
  });

  const response = await chat.sendMessage({ message });
  return response.text || "I apologize, I couldn't generate a response at this moment.";
};

export const generateVeoVideo = async (prompt: string): Promise<string> => {
  // Ensure we use the latest API key from the environment (it may have been set by the key selector)
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment.");
  }
  const ai = new GoogleGenAI({ apiKey });

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '1080p',
      aspectRatio: '16:9'
    }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    operation = await ai.operations.getVideosOperation({operation: operation});
  }

  if (operation.error) {
    throw new Error(`Video generation failed: ${operation.error.message}`);
  }

  const video = operation.response?.generatedVideos?.[0]?.video;
  if (!video?.uri) {
    throw new Error("No video URI generated.");
  }

  // Fetch the video content using the URI and API key
  const response = await fetch(`${video.uri}&key=${apiKey}`);
  if (!response.ok) {
    throw new Error("Failed to fetch generated video.");
  }
  
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};