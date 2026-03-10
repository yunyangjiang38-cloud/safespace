import { GoogleGenAI } from '@google/genai';

export type CounselorHistoryItem = { role: 'user' | 'assistant'; text: string };

function requireGeminiKey(): string {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('Missing GEMINI_API_KEY');
  }
  return key;
}

export async function nearbyClinics(params: { lat: number; lng: number }) {
  const ai = new GoogleGenAI({ apiKey: requireGeminiKey() });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: '帮我找一下附近的诊所、医院和心理咨询室。请列出它们的名称、地址和联系方式。',
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: { latitude: params.lat, longitude: params.lng },
        },
      },
    },
  });

  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  const places =
    chunks
      ?.filter((chunk: any) => chunk.maps)
      .map((chunk: any) => ({
        title: chunk.maps.title,
        uri: chunk.maps.uri,
      })) ?? [];

  return { summary: response.text || '', places };
}

export async function counselorChat(params: { message: string; history?: CounselorHistoryItem[] }) {
  const ai = new GoogleGenAI({ apiKey: requireGeminiKey() });

  const systemInstruction =
    '你是一位专业、温柔、富有同理心的校园心理咨询师。你的目标是倾听学生的问题，提供情感支持，并给出实用的建议。你的语气应该温和、专业且保密。如果学生提到自残或自杀等极端情况，请务必引导他们联系学校保卫处或拨打110。';

  const history = (params.history || [])
    .slice(-20)
    .map((h) => ({
      role: h.role,
      parts: [{ text: h.text }],
    }));

  const contents = [
    ...history,
    { role: 'user' as const, parts: [{ text: params.message }] },
  ];

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents,
    config: { systemInstruction },
  });

  return { text: response.text || '' };
}

