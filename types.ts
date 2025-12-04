export enum Gender {
  Male = "男",
  Female = "女",
  Other = "其他"
}

export enum FortuneTopic {
  General = "整體運勢",
  Love = "愛情桃花",
  Career = "事業工作",
  Wealth = "財運投資",
  Health = "健康平安"
}

export interface UserProfile {
  name: string;
  birthDate: string;
  birthTime: string; // Optional
  gender: Gender;
  topic: FortuneTopic;
  specificQuestion?: string;
}

export interface LuckyElement {
  label: string;
  value: string;
}

export interface FortuneResponse {
  overall_luck: string;
  score: number;
  poem: string; // A short poem or aphorism
  analysis: string;
  advice: string;
  lucky_elements: LuckyElement[];
}
