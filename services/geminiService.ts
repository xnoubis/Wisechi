import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    if (!process.env.API_KEY) {
      console.error("API_KEY not found in environment variables");
      throw new Error("API_KEY is missing");
    }
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const sendMessageToWiseChild = async (
  message: string,
  history: { role: 'user' | 'model'; text: string }[]
) => {
  try {
    const ai = getClient();
    
    // Convert history to compatible format if needed, but for simple generateContent, 
    // we might just append it or use chat if we want real session state.
    // For simplicity and robustness with the requested prompt structure, let's use a Chat session.
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error communicating with Wise Child:", error);
    return "I am currently unable to reflect on that. My connection to the substrate is quiet.";
  }
};
