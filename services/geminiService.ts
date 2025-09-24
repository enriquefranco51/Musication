import { GoogleGenAI, Type } from "@google/genai";
import { CompositionIdeas } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateCompositionIdeas = async (mood: string): Promise<CompositionIdeas> => {
  const prompt = `Provide musical composition ideas for a piece with a "${mood}" mood. Include suggestions for tempo, instruments, chords, and general tips. Be creative and helpful for a beginner musician.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tempo: { type: Type.STRING, description: 'The suggested tempo, e.g., "Allegro (120-140 BPM)"' },
            instruments: { type: Type.STRING, description: 'A list of suitable instruments.' },
            chords: { type: Type.STRING, description: 'Chord suggestions, e.g., "Major chords (C, F, G)".' },
            tips: { type: Type.STRING, description: 'General tips for composing in this mood.' },
          },
          required: ["tempo", "instruments", "chords", "tips"],
        },
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);
    return parsedJson as CompositionIdeas;

  } catch (error) {
    console.error("Error generating or parsing Gemini response:", error);
    throw new Error("Failed to get composition ideas from the AI. Please try again.");
  }
};