
import { GoogleGenAI, Type } from "@google/genai";

export async function generateCurriculumTheme(topic: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a kindergarten curriculum theme for the topic: "${topic}". Include weekly goals and a list of 5 activities for Art, Music, Language, Motor skills, and Social skills.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          goals: { type: Type.ARRAY, items: { type: Type.STRING } },
          activities: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "goals", "activities"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
}

export async function generateProgressSummary(studentName: string, observations: string[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Write a warm, encouraging progress report summary for a kindergarten student named ${studentName} based on these observations: ${observations.join(", ")}. Focus on Cognitive, Language, Motor, and Social-emotional development. Keep it parent-friendly.`,
  });

  return response.text;
}
