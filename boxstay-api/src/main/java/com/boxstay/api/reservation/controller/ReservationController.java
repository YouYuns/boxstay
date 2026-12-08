package com.boxstay.api.reservation.controller;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.core.base.BaseController;
import com.boxstay.api.core.model.ListResult;
import com.boxstay.api.core.model.SingleResult;
import com.boxstay.api.reservation.model.ReservationCreateRequest;
import com.boxstay.api.reservation.model.ReservationDto;
import com.boxstay.api.reservation.service.ReservationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
@RequiredArgsConstructor
public class ReservationController extends BaseController {

    private final ReservationService reservationService;

    @PostMapping
    public SingleResult<ReservationDto> createReservation(
            @AuthenticationPrincipal UserEntity user,
            @Valid @RequestBody ReservationCreateRequest request
    ) {
        return responseService.getSingleResult(reservationService.createReservation(user, request));
    }

    @GetMapping("/my")
    public ListResult<ReservationDto> getMyReservations(@AuthenticationPrincipal UserEntity user) {
        return responseService.getListResult(reservationService.getMyReservations(user));
    }

    @GetMapping("/host")
    public ListResult<ReservationDto> getHostReservations(@AuthenticationPrincipal UserEntity user) {
        return responseService.getListResult(reservationService.getHostReservations(user));
    }

    @PatchMapping("/{id}/status")
    public SingleResult<ReservationDto> updateStatus(
            @AuthenticationPrincipal UserEntity user,
            @PathVariable Long id,
            @RequestBody Map<String, String> body
    ) {
        String status = body.getOrDefault("status", "");
        return responseService.getSingleResult(reservationService.updateStatus(user, id, status));
    }
}
