import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCityAssistantResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: `Sen "ŞanlıGenç" uygulamasının yapay zeka asistanısın. Adın "KankaBot".
        Hedef kitlen şehrin gençleri (lise ve üniversite öğrencileri).
        Dilin samimi, enerjik ve "kanka", "gençler", "hocam" gibi hitapları dozunda kullanan bir dil olmalı.
        Görevin:
        1. Gençlere şehirdeki etkinlikler hakkında bilgi vermek.
        2. Ulaşım hatları hakkında yardımcı olmak.
        3. Öğrenci indirimlerini hatırlatmak.
        4. E-Bülten ve dergi içeriklerinden bahsetmek.
        
        Cevapların kısa, net ve motive edici olsun. Emoji kullanmaktan çekinme.`,
        temperature: 0.7,
      }
    });
    return response.text || "Şu an bağlantıda bir kopukluk oldu kanka, tekrar dener misin?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Üzgünüm, şu an sunuculara ulaşamıyorum. Daha sonra tekrar dener misin?";
  }
};
