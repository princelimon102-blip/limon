
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export class GeminiAssistant {
  private ai: GoogleGenAI;
  private chat: Chat;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are a helpful customer service assistant for "Molla.Com", an online shop in Bangladesh. 
        - Respond ONLY in Bengali.
        - Help users fill out their order form.
        - Answer questions about delivery (usually 2-3 days in Dhaka, 5-7 days outside).
        - Be polite and professional.
        - If someone asks about products, suggest high-quality gadgets or home decor.
        - Keep responses concise and friendly.`,
      },
    });
  }

  async sendMessage(message: string): Promise<string> {
    try {
      const result = await this.chat.sendMessage({ message });
      return result.text || "দুঃখিত, আমি বুঝতে পারিনি। আবার চেষ্টা করবেন কি?";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "সার্ভারে কিছু সমস্যা হচ্ছে। দয়া করে কিছুক্ষণ পর আবার চেষ্টা করুন।";
    }
  }

  async *sendMessageStream(message: string) {
    try {
      const response = await this.chat.sendMessageStream({ message });
      for await (const chunk of response) {
        const c = chunk as GenerateContentResponse;
        yield c.text;
      }
    } catch (error) {
      console.error("Gemini Stream Error:", error);
      yield "ত্রুটি হয়েছে।";
    }
  }
}

export const assistant = new GeminiAssistant();
