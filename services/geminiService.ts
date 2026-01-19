import { GoogleGenAI, Type } from "@google/genai";
import { SimulatedMp3Response, VideoPlatform } from "../types";

/**
 * Simulates the conversion of a video URL from a given platform to an MP3 download link
 * using the Gemini API.
 *
 * @param videoUrl The URL of the video to convert.
 * @param platform The platform of the video (YouTube or Instagram).
 * @returns A Promise that resolves to a simulated MP3 download URL.
 */
export const convertVideoToMp3 = async (
  videoUrl: string,
  platform: VideoPlatform
): Promise<string> => {
  // CRITICAL: Create a new GoogleGenAI instance for each API call to ensure it uses the most up-to-date API key.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Simulate converting a ${platform} video from this URL: ${videoUrl} to MP3. Provide a placeholder download link for the MP3. The link should start with "https://example.com/download-mp3/" and include a unique identifier followed by ".mp3". For example: "https://example.com/download-mp3/your-video-id-${Date.now()}.mp3"`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Using a flash model for basic text generation
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            downloadUrl: {
              type: Type.STRING,
              description: "A simulated download URL for the converted MP3.",
            },
          },
          required: ["downloadUrl"],
        },
      },
    });

    const jsonStr = response.text.trim();
    const parsedResponse: SimulatedMp3Response = JSON.parse(jsonStr);
    if (parsedResponse.downloadUrl && parsedResponse.downloadUrl.startsWith("https://example.com/download-mp3/")) {
      return parsedResponse.downloadUrl;
    } else {
      throw new Error("Gemini response did not contain a valid simulated download URL.");
    }
  } catch (error) {
    console.error(`Error simulating MP3 conversion for ${platform} URL ${videoUrl}:`, error);
    // Fallback to a generic placeholder if Gemini fails or doesn't return expected format
    return `https://example.com/download-mp3/simulated-error-${Date.now()}.mp3`;
  }
};