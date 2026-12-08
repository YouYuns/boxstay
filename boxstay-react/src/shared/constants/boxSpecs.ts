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
    label: "S 박스 (50L · 우체국 5호 / 소형 리빙박스)",
    dimensions: "48 × 38 × 30 cm (50L)",
    maxWeight: "최대 15kg",
    examples: "책 20권, 신발·소형 가전, 키덜트 수집품·피규어",
  },
  {
    size: "M",
    label: "M 박스 (70L · 표준 이삿짐 / 리빙박스)",
    dimensions: "55 × 40 × 35 cm (70L)",
    maxWeight: "최대 20kg",
    examples: "원룸 계절옷·겨울 패딩, 소형 캠핑용품, 이사 임시짐",
  },
  {
    size: "L",
    label: "L 박스 (100L · 대형 이삿짐 / 리빙박스)",
    dimensions: "65 × 45 × 40 cm (100L)",
    maxWeight: "최대 25kg",
    examples: "겨울 이불 세트, 대형 캠핑장비, 대량 살림살이",
  },
];

export const SPACE_CATEGORIES = [
  { key: "ALL", label: "전체 공간" },
  { key: "STORAGE", label: "안방·앵글창고" },
  { key: "PANTRY", label: "팬트리/알파룸" },
  { key: "DRESSROOM", label: "드레스룸/옷장" },
  { key: "VERANDA", label: "베란다/다용도실" },
  { key: "STUDIO", label: "원룸/오피스텔" },
  { key: "CLIMATE", label: "항온·제습" },
  { key: "CCTV", label: "CCTV 보안" },
  { key: "ELEVATOR", label: "엘리베이터" },
  { key: "PARKING", label: "주차 가능" },
] as const;

export const AMENITY_OPTIONS = [
  "항온/제습",
  "철제 앵글 선반",
  "이동식 카트(구루마)",
  "봉인 씰 제공",
  "리빙박스 제공",
  "24시간 CCTV",
  "엘리베이터",
  "도어락 보안",
  "무료 주차",
  "비대면 픽업",
];

export const CATEGORY_LABELS: Record<string, string> = {
  PANTRY: "팬트리 · 알파룸",
  DRESSROOM: "드레스룸 · 옷장",
  VERANDA: "베란다 · 다용도실",
  STORAGE: "안방 · 앵글 스토리지",
  STUDIO: "원룸 · 오피스텔",
};

export const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  PENDING: { label: "승인 대기", color: "pending" },
  APPROVED: { label: "보관 확정", color: "approved" },
  REJECTED: { label: "거절됨", color: "rejected" },
  CANCELLED: { label: "취소됨", color: "cancelled" },
};

export const formatKRW = (amount: number) => `₩${amount.toLocaleString("ko-KR")}`;
