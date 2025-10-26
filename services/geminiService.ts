import { GoogleGenAI, Chat } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export function createChatSession(): Chat {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'أنت مساعد ذكاء اصطناعي مبدع ومفيد. قدم إجابات واضحة وموجزة وودودة باللغة العربية.',
        },
    });
}

export async function generateImage(prompt: string, aspectRatio: string): Promise<string> {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: aspectRatio as "1:1" | "3:4" | "4:3" | "9:16" | "16:9",
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("لم يتم توليد أي صورة.");
        }
    } catch (error) {
        console.error("Error generating image:", error);
        if (error instanceof Error) {
            return Promise.reject(error.message);
        }
        return Promise.reject("حدث خطأ غير معروف أثناء توليد الصورة.");
    }
}