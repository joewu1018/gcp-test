import { FortuneTopic, Gender } from "./types";

export const GENDER_OPTIONS = [
  { value: Gender.Male, label: "男" },
  { value: Gender.Female, label: "女" },
  { value: Gender.Other, label: "其他" },
];

export const TOPIC_OPTIONS = [
  { value: FortuneTopic.General, label: "整體運勢 (General Luck)", icon: "🌟" },
  { value: FortuneTopic.Love, label: "愛情桃花 (Love & Relationships)", icon: "💕" },
  { value: FortuneTopic.Career, label: "事業工作 (Career & Job)", icon: "💼" },
  { value: FortuneTopic.Wealth, label: "財運投資 (Wealth & Money)", icon: "💰" },
  { value: FortuneTopic.Health, label: "健康平安 (Health & Wellness)", icon: "🌿" },
];

export const LOADING_MESSAGES = [
  "觀星象...",
  "排八字...",
  "卜卦中...",
  "感應天機...",
  "解析命盤...",
];
