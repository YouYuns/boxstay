package com.boxstay.api.space.entity;

import com.boxstay.api.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "spaces")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SpaceEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "host_id", nullable = false)
    private UserEntity host;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 40)
    private String category; // PANTRY, DRESSROOM, VERANDA, STORAGE, STUDIO, CLIMATE, CCTV, ELEVATOR, PARKING

    @Column(nullable = false, length = 40)
    private String city;

    @Column(nullable = false, length = 80)
    private String district;

    @Column(length = 200)
    private String addressDetail;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String rules;

    @Column(nullable = false)
    private Integer maxBoxesS;

    @Column(nullable = false)
    private Integer maxBoxesM;

    @Column(nullable = false)
    private Integer maxBoxesL;

    @Column(nullable = false)
    private Integer pricePerMonthS;

    @Column(nullable = false)
    private Integer pricePerMonthM;

    @Column(nullable = false)
    private Integer pricePerMonthL;

    @Column(length = 500)
    private String amenities; // comma-separated

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "space_images", joinColumns = @JoinColumn(name = "space_id"))
    @OrderColumn(name = "sort_order")
    @Column(name = "image_url", length = 500)
    @Builder.Default
    private List<String> imageUrls = new ArrayList<>();

    @Column(nullable = false)
    @Builder.Default
    private Double rating = 4.9;

    @Column(nullable = false)
    @Builder.Default
    private Integer reviewCount = 0;

    @Column(length = 40)
    private String badge; // 게스트 선호, 슈퍼호스트, 신규 공간 등

    @Column(length = 60)
    private String ownershipType; // 자가 단독/상가 | 자가 공동주택(소량) | 상가/오피스 유휴창고

    @Column(length = 120)
    private String availableHours; // 고정 입·출고 가능 시간대 (24시간 대기 방지)

    @Column(nullable = false)
    @Builder.Default
    private Boolean legalConfirmed = true; // 임대차·관리규약 위반 없음 확인

    @Column(nullable = false)
    @Builder.Default
    private Integer maxLiabilityPerBox = 300000; // 박스당 배상 한도 (예: 30만원)

    @Column(nullable = false)
    @Builder.Default
    private Boolean active = true;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (active == null) {
            active = true;
        }
        if (rating == null) {
            rating = 4.9;
        }
        if (reviewCount == null) {
            reviewCount = 0;
        }
    }
}
