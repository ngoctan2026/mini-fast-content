
export type Tone = 'Hài hước Gen Z' | 'Trang trọng doanh nhân' | 'Chốt đơn máu lửa';

export interface TikTokScene {
  scene: string;
  action: string;
  audio: string;
}

export interface TikTokScript {
  scenes: TikTokScene[];
  musicSuggestion: string;
}

export interface GeneratedContent {
  tiktok: TikTokScript;
  facebook: string;
  hashtags: string[];
}

export interface AppState {
  image: string | null;
  productInfo: string;
  tone: Tone;
  isLoading: boolean;
  result: GeneratedContent | null;
  error: string | null;
}
