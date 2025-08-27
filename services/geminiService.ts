
import { GoogleGenAI, Modality } from "@google/genai";
import type { Scene } from './types';

// Utility function to convert a File object to a base64 string
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });
};

export const generateMergedImage = async (
  userImageFile: File,
  celebritySource: { name: string } | { imageFile: File },
  scene: Scene
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const userImageBase64 = await fileToBase64(userImageFile);
    
    const parts: any[] = [
      {
        inlineData: {
          data: userImageBase64,
          mimeType: userImageFile.type,
        },
      }
    ];

    if ('name' in celebritySource) {
      const promptText = scene.description.replace(/\[Celebrity Name\]/g, celebritySource.name);
      parts.push({ text: promptText });
    } else {
      const celebrityImageBase64 = await fileToBase64(celebritySource.imageFile);
      parts.push({
        inlineData: {
          data: celebrityImageBase64,
          mimeType: celebritySource.imageFile.type,
        },
      });
      const promptText = `Take the person from the first image and the person from the second image and place them together in a new, realistic photo according to this scene description: "${scene.description.replace(/\[Celebrity Name\]/g, 'the second person')}" Ensure the final image is cohesive and looks like a single, real photograph.`;
      parts.push({ text: promptText });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: parts,
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    // Find the image part in the response
    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
      const base64ImageBytes: string = imagePart.inlineData.data;
      return `data:${imagePart.inlineData.mimeType};base64,${base64ImageBytes}`;
    } else {
      // Check for safety ratings or other reasons for no image
      const safetyReason = response.candidates?.[0]?.finishReason;
      const safetyRatings = response.candidates?.[0]?.safetyRatings;
      console.error("API Response without image:", { safetyReason, safetyRatings });
      throw new Error("The AI could not generate an image for this request. It might be due to safety filters or an issue with the prompt. Please try a different photo or scene.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate image. Please check your network connection and API key.");
  }
};
