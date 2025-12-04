import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Parses user natural language intent and converts it into a formatted QR string.
 * Supports WiFi, vCards, Mailto, SMS, etc.
 */
export const generateFormattedQRData = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: `You are an expert at formatting data for QR codes. 
        Your goal is to convert the user's natural language request into a standard QR code string format.
        
        Rules:
        1. Output ONLY the raw string content for the QR code. No markdown, no explanations.
        2. If the user asks for WiFi, use the format: WIFI:S:SSID;T:WPA;P:PASSWORD;; (Adjust T based on request, default WPA).
        3. If vCard, use proper VCF format.
        4. If email, use mailto:address?subject=...
        5. If SMS, use smsto:number:message
        6. If geo location, use geo:lat,long
        7. If just text or a joke, return the plain text.
        
        Example Input: "Make a wifi code for 'HomeNet' with password 'secure123'"
        Example Output: WIFI:S:HomeNet;T:WPA;P:secure123;;
        `,
        temperature: 0.1, // Low temperature for deterministic formatting
      },
    });

    const text = response.text || "";
    // Clean up any potential markdown code blocks if the model ignores instructions
    return text.replace(/```\w*\n?|```/g, '').trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to process AI request.");
  }
};