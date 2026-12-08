import instance from "@/api/interceptors";
import { apiClient } from "@/api/apiClient";
import type { ReservationDto } from "@/shared/types/api";

export interface ReservationCreatePayload {
  spaceId: number;
  boxSize: "S" | "M" | "L";
  boxCount: number;
  startDate: string;
  months: number;
  sealRequested?: boolean;
  termsAgreed?: boolean;
  inspectionAgreed?: boolean;
  visitTimeSlot?: string;
  memo?: string;
}

export const reservationService = {
  create: (payload: ReservationCreatePayload) =>
    apiClient<ReservationDto>(() => instance.post("/api/reservations", payload)),

  getMyReservations: () =>
    apiClient<ReservationDto[]>(() => instance.get("/api/reservations/my")),

  getHostReservations: () =>
    apiClient<ReservationDto[]>(() => instance.get("/api/reservations/host")),

  updateStatus: (id: number, status: "APPROVED" | "REJECTED" | "CANCELLED") =>
    apiClient<ReservationDto>(() =>
      instance.patch(`/api/reservations/${id}/status`, { status }),
    ),
};
