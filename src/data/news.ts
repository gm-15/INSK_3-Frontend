// src/data/news.ts

// 뉴스 아이템 하나의 모양(타입)을 미리 정의합니다.
export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  category: string;
}

// 실제 뉴스 데이터 목록입니다.
export const mockNewsData: NewsItem[] = [
  {
    id: 1,
    title: "Telco 'Roaming Service' differentiates itself",
    summary: "'로밍 서비스 차별화 전략'으로 경쟁력을 강화하는 통신사들의 움직임이 주목받고 있다. 이를 통해 글로벌 네트워크 확장과 고객 편의성을 높이고 있다.",
    category: "Telco",
  },
  {
    id: 2,
    title: "SKT unveils W1tr post-hack plan after government probe",
    summary: "SKT가 해킹 사고 이후 정부 조사에 대응하는 1조 원이 넘는 보안 강화 계획을 발표하며 통신 인프라 보안 중요성을 강조했다.",
    category: "Telco",
  },
  {
    id: 3,
    title: "SKT loses 800,000 subscribers amid fallout from hacking scandal",
    summary: "SKT가 해킹 스캔들과 고객 이탈로 80만 명의 가입자를 잃으며 위기 상황에 처했다.",
    category: "Telco",
  },
  {
    id: 4,
    title: "Consumer rights tied to Telco pricing plan What should I do?",
    summary: "소비자 권리와 통신사 요금제 관련 이슈로, 고객 보호 및 규제 강화 방안을 다루고 있다.",
    category: "Telco",
  },
  {
    id: 5,
    title: "Telco compete for 'exclusive phones' in midsummer",
    summary: "이동통신사들이 하반기 특정 스마트폰을 위해 경쟁하며 시장 점유율 확대를 노리고 있다.",
    category: "Telco",
  },
  {
    id: 6,
    title: "'AI가 상담 전면에'…통신3사 AI 상담 시대 본격 돌입",
    summary: "통신3사가 AI 상담 서비스를 도입하며 고객 상담의 AI 전환과 분석하는 움직임이 나타났으며, AI 기술을 활용한 고객지원 시스템 구축에 집중하고 있다.",
    category: "Telco",
  },
];