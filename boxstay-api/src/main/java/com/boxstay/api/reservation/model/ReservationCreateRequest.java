package com.boxstay.api.reservation.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class ReservationCreateRequest {

    @NotNull(message = "공간을 선택해주세요.")
    private Long spaceId;

    @NotBlank(message = "박스 규격을 선택해주세요.")
    private String boxSize; // S, M, L

    @NotNull
    @Min(value = 1, message = "최소 1개 이상 선택해주세요.")
    private Integer boxCount;

    @NotNull(message = "보관 시작일을 선택해주세요.")
    private LocalDate startDate;

    @NotNull
    @Min(value = 1, message = "보관 기간은 최소 1개월입니다.")
    private Integer months;

    private Boolean sealRequested = true;

    private Boolean termsAgreed = true;

    private Boolean inspectionAgreed = true;

    private String visitTimeSlot;

    private String memo;
}
