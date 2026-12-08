export interface BoxSpec {
  size: "S" | "M" | "L";
  label: string;
  dimensions: string;
  maxWeight: string;
  examples: string;
}

export const BOX_SPECS: BoxSpec[] = [
  {
    size: "S",
    label: "S 박스 (스몰)",
    dimensions: "35 × 25 × 20 cm",
    maxWeight: "최대 10kg",
    examples: "책 15권, 신발 2켤레, 소형 가전, 피규어",
  },
  {
    size: "M",
    label: "M 박스 (미디엄 · 표준)",
    dimensions: "45 × 35 × 30 cm",
    maxWeight: "최대 15kg",
    examples: "겨울 패딩 2~3벌, 니트/의류, 우체국 5호 수준",
  },
  {
    size: "L",
    label: "L 박스 (라지)",
    dimensions: "60 × 45 × 40 cm",
    maxWeight: "최대 20kg",
    examples: "겨울 이불 세트, 캠핑 장비, 캐리어급 대용량",
  },
];

export const SPACE_CATEGORIES = [
  { key: "ALL", label: "전체 공간" },
  { key: "PANTRY", label: "팬트리/수납장" },
  { key: "DRESSROOM", label: "드레스룸/옷장" },
  { key: "VERANDA", label: "베란다/다용도실" },
  { key: "STORAGE", label: "창고/독립공간" },
  { key: "STUDIO", label: "원룸/오피스텔" },
  { key: "CLIMATE", label: "항온·제습" },
  { key: "CCTV", label: "CCTV 보안" },
  { key: "ELEVATOR", label: "엘리베이터" },
  { key: "PARKING", label: "주차 가능" },
] as const;

export const AMENITY_OPTIONS = [
  "항온/제습",
  "24시간 CCTV",
  "엘리베이터",
  "도어락 보안",
  "무료 주차",
  "1층 진입",
  "비대면 픽업",
  "실내 쾌적",
];

export const CATEGORY_LABELS: Record<string, string> = {
  PANTRY: "팬트리 · 수납장",
  DRESSROOM: "드레스룸 · 옷장",
  VERANDA: "베란다 · 다용도실",
  STORAGE: "독립 창고",
  STUDIO: "원룸 · 오피스텔",
};

export const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  PENDING: { label: "승인 대기", color: "pending" },
  APPROVED: { label: "보관 확정", color: "approved" },
  REJECTED: { label: "거절됨", color: "rejected" },
  CANCELLED: { label: "취소됨", color: "cancelled" },
};

export const formatKRW = (amount: number) => `₩${amount.toLocaleString("ko-KR")}`;
