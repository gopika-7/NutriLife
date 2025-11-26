import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not defined in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const askNutritionist = async (question: string): Promise<string> => {
  try {
    const ai = getClient();
    const model = ai.models;
    
    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: "You are a professional, encouraging, and scientific nutrition expert. Keep answers concise, practical, and focused on health. Do not provide medical prescriptions, but rather general wellness advice.",
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate a response at the moment. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I am having trouble connecting to the nutrition database right now.";
  }
};