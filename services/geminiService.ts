import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ClassificationResult, WasteCategory, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const classificationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    category: {
      type: Type.STRING,
      enum: [
        WasteCategory.PLASTIC,
        WasteCategory.METAL,
        WasteCategory.PAPER,
        WasteCategory.ORGANIC,
        WasteCategory.GLASS,
        WasteCategory.ELECTRONIC,
        WasteCategory.TRASH
      ],
      description: "The primary material category of the waste item."
    },
    confidence: {
      type: Type.NUMBER,
      description: "Confidence score between 0 and 100."
    },
    detectedItem: {
      type: Type.STRING,
      description: "A short name for the detected object."
    },
    disposalTip: {
      type: Type.STRING,
      description: "A brief, actionable tip on how to recycle or dispose of this specific item correctly."
    }
  },
  required: ["category", "confidence", "detectedItem", "disposalTip"],
};

export const classifyWasteImage = async (base64Image: string, language: Language): Promise<ClassificationResult> => {
  try {
    // Remove the data URL prefix if present to get raw base64
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, "");
    
    const langName = language === 'my' ? 'Burmese' : 'English';

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          {
            text: `Analyze this image and identify the central waste object. 
            Classify it strictly into one of the defined categories (return the category enum in English).
            Provide a confidence score.
            Provide the 'detectedItem' name and 'disposalTip' in ${langName}.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: classificationSchema,
        temperature: 0.4, 
      },
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response from Gemini.");
    }

    const result = JSON.parse(text) as ClassificationResult;
    return result;

  } catch (error) {
    console.error("Gemini classification failed:", error);
    throw new Error("Failed to classify image. Please try again.");
  }
};
