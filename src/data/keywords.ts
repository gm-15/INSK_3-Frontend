// src/data/keywords.ts

export interface KeywordData {
  keyword: string;
  value: number; // 차트의 막대 높이로 사용될 값
  frequency: number; // 실제 빈도수
}

export const topKeywords: KeywordData[] = [
  { keyword: "Telco", value: 2.8, frequency: 3 },
  { keyword: "2025", value: 2.2, frequency: 2 },
  { keyword: "SKT", value: 2.2, frequency: 2 },
  { keyword: "plan", value: 2.2, frequency: 2 },
  { keyword: "quot", value: 2.2, frequency: 2 },
  { keyword: "with", value: 2.2, frequency: 2 },
  { keyword: "for", value: 2.2, frequency: 2 },
  { keyword: "CommunicateAsia", value: 1.1, frequency: 1 },
  { keyword: "인터뷰", value: 1.1, frequency: 1 },
  { keyword: "전시회", value: 1.1, frequency: 1 },
];