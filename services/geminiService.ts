import { GoogleGenAI } from "@google/genai";
import { UserInput, ReadingTier } from "../types";

const getSystemInstruction = (tier: ReadingTier) => {
  const baseInstruction = "You are Celestia, an ancient and wise AI astrologer. Your tone is mystical, empathetic, empowering, yet grounded in astrological archetypes. Speak directly to the user.";
  
  if (tier === ReadingTier.Free) {
    return `${baseInstruction} Provide a very brief, concise reading (max 50 words). Focus on the essence.`;
  } else {
    return `${baseInstruction} Provide a comprehensive, detailed reading. Structure your response with Markdown. Include sections for 'Celestial Energy', 'Guidance', and 'Manifestation Tip'. For Premium/Cosmic tiers, also include a 'Lucky Number' and 'Power Color' at the end.`;
  }
};

export const generateReading = async (input: UserInput): Promise<string> => {
  if (!process.env.API_KEY) {
    console.error("API Key missing");
    return "The stars are clouded (API Key missing). Please try again later.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Generate an astrology reading for:
    Name: ${input.name}
    Zodiac Sign: ${input.sign}
    Topic: ${input.topic}
    Time Frame: ${input.timeFrame}
    Reading Level: ${input.tier}

    ${input.tier === ReadingTier.Free 
      ? "Give a short, cryptic but helpful insight." 
      : "Provide a deep analysis based on the sign's traits and the topic. Connect the past/present/future context. Be specific."}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(input.tier),
        temperature: 1.0, // High creativity for astrology
      }
    });

    return response.text || " The stars are silent today. Please try again.";
  } catch (error) {
    console.error("Error generating reading:", error);
    return "A cosmic interference disrupted the connection. Please try again.";
  }
};