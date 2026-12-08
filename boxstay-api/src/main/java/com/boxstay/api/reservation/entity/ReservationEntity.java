package com.boxstay.api.reservation.entity;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.space.entity.SpaceEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "reservations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReservationEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "space_id", nullable = false)
    private SpaceEntity space;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "guest_id", nullable = false)
    private UserEntity guest;

    @Column(nullable = false, length = 10)
    private String boxSize; // S, M, L

    @Column(nullable = false)
    private Integer boxCount;

    @Column(nullable = false)
    private LocalDate startDate;

    @Column(nullable = false)
    private Integer months;

    @Column(nullable = false)
    private LocalDate endDate;

    @Column(nullable = false)
    private Integer monthlyUnitPrice;

    @Column(nullable = false)
    @Builder.Default
    private Integer deposit = 0;

    @Column(nullable = false)
    private Integer serviceFee;

    @Column(nullable = false)
    private Integer totalPrice;

    @Column(length = 40)
    private String boxCode; // 예: A-01, B-03 (호스트 구역·번호표)

    @Column(nullable = false)
    @Builder.Default
    private Boolean sealRequested = true; // 특수 봉인 씰 / 자물쇠 보안

    @Column(nullable = false)
    @Builder.Default
    private Boolean termsAgreed = true; // 금지품목 및 책임한계 특약 동의

    @Column(nullable = false)
    @Builder.Default
    private Boolean inspectionAgreed = true; // 입고 시 개봉 육안 확인 후 봉인 씰 부착 동의

    @Column(length = 80)
    private String visitTimeSlot; // 사전 예약 입·출고 시간대

    @Column(length = 400)
    private String memo;

    @Column(nullable = false, length = 20)
    private String status; // PENDING, APPROVED, REJECTED, CANCELLED

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (status == null) {
            status = "PENDING";
        }
    }
}
