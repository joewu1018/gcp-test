import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, FortuneResponse } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

const fortuneSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    overall_luck: {
      type: Type.STRING,
      description: "A short phrase describing overall luck (e.g., 大吉, 中平).",
    },
    score: {
      type: Type.INTEGER,
      description: "A luck score from 0 to 100.",
    },
    poem: {
      type: Type.STRING,
      description: "A 4-line traditional style poem related to the fortune.",
    },
    analysis: {
      type: Type.STRING,
      description: "Detailed analysis of the user's situation and future trajectory based on astrology.",
    },
    advice: {
      type: Type.STRING,
      description: "Actionable and practical advice for the user.",
    },
    lucky_elements: {
      type: Type.ARRAY,
      description: "List of 3-4 lucky items/colors/numbers.",
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: "Category (e.g., Color, Number, Direction)" },
          value: { type: Type.STRING, description: "The specific lucky item" }
        }
      }
    }
  },
  required: ["overall_luck", "score", "poem", "analysis", "advice", "lucky_elements"],
};

export const generateFortune = async (profile: UserProfile): Promise<FortuneResponse> => {
  const modelId = "gemini-2.5-flash"; // Using flash for speed and JSON capability

  const prompt = `
    請扮演一位精通紫微斗數、八字與現代心理學的算命大師。
    
    使用者資料:
    姓名: ${profile.name}
    性別: ${profile.gender}
    出生日期: ${profile.birthDate}
    出生時間: ${profile.birthTime || "未知"}
    
    想詢問的主題: ${profile.topic}
    ${profile.specificQuestion ? `具體問題: ${profile.specificQuestion}` : ""}
    
    請根據上述資料進行推算，並提供詳細的運勢分析。語氣應該神秘、充滿智慧，但同時給予溫暖的鼓勵。
    請使用繁體中文 (Traditional Chinese) 回答。
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: fortuneSchema,
        temperature: 0.7, // Slightly creative
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as FortuneResponse;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
