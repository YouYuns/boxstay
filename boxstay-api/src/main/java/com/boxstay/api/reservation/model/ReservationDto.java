package com.boxstay.api.reservation.model;

import com.boxstay.api.reservation.entity.ReservationEntity;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Builder
public class ReservationDto {
    private Long id;
    private Long spaceId;
    private String spaceTitle;
    private String spaceDistrict;
    private String spaceThumbnail;
    private Long hostId;
    private String hostName;
    private Long guestId;
    private String guestName;
    private String guestEmail;
    private String guestPhone;
    private String boxSize;
    private Integer boxCount;
    private LocalDate startDate;
    private Integer months;
    private LocalDate endDate;
    private Integer monthlyUnitPrice;
    private Integer deposit;
    private Integer serviceFee;
    private Integer totalPrice;
    private String boxCode;
    private Boolean sealRequested;
    private Boolean termsAgreed;
    private Boolean inspectionAgreed;
    private String visitTimeSlot;
    private String memo;
    private String status;
    private LocalDateTime createdAt;

    public static ReservationDto from(ReservationEntity entity) {
        String thumbnail = (entity.getSpace().getImageUrls() != null && !entity.getSpace().getImageUrls().isEmpty())
                ? entity.getSpace().getImageUrls().get(0)
                : "";
        return ReservationDto.builder()
                .id(entity.getId())
                .spaceId(entity.getSpace().getId())
                .spaceTitle(entity.getSpace().getTitle())
                .spaceDistrict(entity.getSpace().getCity() + " " + entity.getSpace().getDistrict())
                .spaceThumbnail(thumbnail)
                .hostId(entity.getSpace().getHost().getId())
                .hostName(entity.getSpace().getHost().getName())
                .guestId(entity.getGuest().getId())
                .guestName(entity.getGuest().getName())
                .guestEmail(entity.getGuest().getEmail())
                .guestPhone(entity.getGuest().getPhone())
                .boxSize(entity.getBoxSize())
                .boxCount(entity.getBoxCount())
                .startDate(entity.getStartDate())
                .months(entity.getMonths())
                .endDate(entity.getEndDate())
                .monthlyUnitPrice(entity.getMonthlyUnitPrice())
                .deposit(entity.getDeposit() != null ? entity.getDeposit() : 0)
                .serviceFee(entity.getServiceFee())
                .totalPrice(entity.getTotalPrice())
                .boxCode(entity.getBoxCode())
                .sealRequested(entity.getSealRequested() != null ? entity.getSealRequested() : true)
                .termsAgreed(entity.getTermsAgreed() != null ? entity.getTermsAgreed() : true)
                .inspectionAgreed(entity.getInspectionAgreed() != null ? entity.getInspectionAgreed() : true)
                .visitTimeSlot(entity.getVisitTimeSlot())
                .memo(entity.getMemo())
                .status(entity.getStatus())
                .createdAt(entity.getCreatedAt())
                .build();
    }
}
