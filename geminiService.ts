
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedContent, Tone } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProductContent = async (
  imageData: string,
  productName: string,
  tone: Tone
): Promise<GeneratedContent> => {
  const modelName = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    Bạn là một chuyên gia sáng tạo nội dung mạng xã hội hàng đầu tại Việt Nam, đặc biệt am hiểu sâu sắc văn hóa Gen Z, TikTok, Facebook và các xu hướng thương mại điện tử.
    Nhiệm vụ của bạn là phân tích hình ảnh sản phẩm và tạo ra nội dung cực kỳ thu hút, bắt trend.
    
    Yêu cầu cụ thể theo từng nền tảng:
    1. Kịch bản TikTok 15 giây: Nhịp điệu nhanh, sáng tạo, có 'hook' gây chú ý ngay 3 giây đầu.
    2. Bài đăng Facebook: Trình bày đẹp mắt, sử dụng icon linh hoạt, có lời kêu gọi hành động (CTA) khéo léo.
    3. Hashtag: Danh sách 10 hashtag trending nhất Việt Nam.
    
    ĐẶC BIỆT LƯU Ý VỀ TONE GIỌNG:
    Nếu tone giọng là "Hài hước Gen Z": Nội dung phải cực kỳ 'mặn', lầy lội, sử dụng ngôn ngữ Gen Z đang hot một cách tự nhiên như: 'vibe', 'keo lỳ', 'tới công chuyện', 'slay', 'mãi keo', 'chấn động', 'flex', 'ngoan xinh yêu', 'over hợp', 'nhức nách'. Tránh dùng từ cũ kỹ.
    
    Tone giọng hiện tại yêu cầu: ${tone}.
    Thông tin sản phẩm bổ sung: ${productName}.
    
    Trả về kết quả hoàn toàn bằng tiếng Việt dưới định dạng JSON.
  `;

  const response = await ai.models.generateContent({
    model: modelName,
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: imageData.split(',')[1],
            },
          },
          {
            text: `Phân tích sản phẩm này và viết nội dung "mặn mà" nhất có thể theo yêu cầu với tone: ${tone}. Tên/mô tả sản phẩm: ${productName}`,
          },
        ],
      },
    ],
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tiktok: {
            type: Type.OBJECT,
            properties: {
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    scene: { type: Type.STRING, description: "Tên cảnh hoặc thời gian (e.g. 0-3s)" },
                    action: { type: Type.STRING, description: "Hành động/Cảnh quay" },
                    audio: { type: Type.STRING, description: "Lời thoại hoặc Voiceover mang đậm vibe Gen Z" },
                  },
                  required: ["scene", "action", "audio"],
                }
              },
              musicSuggestion: { type: Type.STRING, description: "Gợi ý nhạc nền đang trend" }
            },
            required: ["scenes", "musicSuggestion"],
          },
          facebook: { type: Type.STRING, description: "Nội dung bài đăng Facebook 'mặn mòi'" },
          hashtags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Danh sách 10 hashtag hot"
          }
        },
        required: ["tiktok", "facebook", "hashtags"],
      },
    },
  });

  try {
    const text = response.text;
    return JSON.parse(text) as GeneratedContent;
  } catch (err) {
    console.error("Failed to parse Gemini response:", err);
    throw new Error("Không thể xử lý phản hồi từ AI. Vui lòng thử lại.");
  }
};
