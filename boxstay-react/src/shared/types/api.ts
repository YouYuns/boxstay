export interface ApiEnvelope<T = any> {
  status?: boolean;
  resultCode?: number;
  httpStatus?: string;
  resultMsg?: string;
  result?: T;
  list?: T;
  [key: string]: any;
}

export interface UserDto {
  id: number;
  email: string;
  name: string;
  phone?: string;
  role: string;
  avatarUrl?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: UserDto;
}

export interface SpaceDto {
  id: number;
  hostId: number;
  hostName: string;
  hostAvatarUrl?: string;
  title: string;
  category: string;
  city: string;
  district: string;
  addressDetail?: string;
  description: string;
  rules?: string;
  maxBoxesS: number;
  maxBoxesM: number;
  maxBoxesL: number;
  availableBoxesS: number;
  availableBoxesM: number;
  availableBoxesL: number;
  pricePerMonthS: number;
  pricePerMonthM: number;
  pricePerMonthL: number;
  amenities: string[];
  imageUrls: string[];
  rating: number;
  reviewCount: number;
  badge?: string;
  ownershipType?: string;
  availableHours?: string;
  legalConfirmed?: boolean;
  maxLiabilityPerBox?: number;
  createdAt: string;
}

export interface ReservationDto {
  id: number;
  spaceId: number;
  spaceTitle: string;
  spaceDistrict: string;
  spaceThumbnail: string;
  hostId: number;
  hostName: string;
  guestId: number;
  guestName: string;
  guestEmail: string;
  guestPhone?: string;
  boxSize: "S" | "M" | "L";
  boxCount: number;
  startDate: string;
  months: number;
  endDate: string;
  monthlyUnitPrice: number;
  deposit: number;
  serviceFee: number;
  totalPrice: number;
  boxCode?: string;
  sealRequested?: boolean;
  termsAgreed?: boolean;
  inspectionAgreed?: boolean;
  visitTimeSlot?: string;
  memo?: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";
  createdAt: string;
}
