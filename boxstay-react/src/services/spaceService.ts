import instance from "@/api/interceptors";
import { apiClient } from "@/api/apiClient";
import type { SpaceDto } from "@/shared/types/api";

export interface SpaceSearchParams {
  keyword?: string;
  category?: string;
  boxSize?: string;
  minBoxes?: number;
}

export interface SpaceCreatePayload {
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
  pricePerMonthS: number;
  pricePerMonthM: number;
  pricePerMonthL: number;
  amenities: string[];
  imageUrls: string[];
  ownershipType?: string;
  availableHours?: string;
  legalConfirmed?: boolean;
  maxLiabilityPerBox?: number;
}

export const spaceService = {
  getSpaces: (params?: SpaceSearchParams) =>
    apiClient<SpaceDto[]>(() => instance.get("/api/spaces", { params })),

  getSpace: (id: number | string) =>
    apiClient<SpaceDto>(() => instance.get(`/api/spaces/${id}`)),

  getMySpaces: () =>
    apiClient<SpaceDto[]>(() => instance.get("/api/spaces/my")),

  createSpace: (payload: SpaceCreatePayload) =>
    apiClient<SpaceDto>(() => instance.post("/api/spaces", payload)),

  deleteSpace: (id: number) =>
    apiClient<void>(() => instance.delete(`/api/spaces/${id}`)),
};
