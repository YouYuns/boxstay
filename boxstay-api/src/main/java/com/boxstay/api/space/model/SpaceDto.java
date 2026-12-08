package com.boxstay.api.space.model;

import com.boxstay.api.space.entity.SpaceEntity;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Getter
@Builder
public class SpaceDto {
    private Long id;
    private Long hostId;
    private String hostName;
    private String hostAvatarUrl;
    private String title;
    private String category;
    private String city;
    private String district;
    private String addressDetail;
    private String description;
    private String rules;
    private Integer maxBoxesS;
    private Integer maxBoxesM;
    private Integer maxBoxesL;
    private Integer availableBoxesS;
    private Integer availableBoxesM;
    private Integer availableBoxesL;
    private Integer pricePerMonthS;
    private Integer pricePerMonthM;
    private Integer pricePerMonthL;
    private List<String> amenities;
    private List<String> imageUrls;
    private Double rating;
    private Integer reviewCount;
    private String badge;
    private String ownershipType;
    private String availableHours;
    private Boolean legalConfirmed;
    private Integer maxLiabilityPerBox;
    private LocalDateTime createdAt;

    public static SpaceDto from(SpaceEntity entity, int usedS, int usedM, int usedL) {
        List<String> amenityList = (entity.getAmenities() == null || entity.getAmenities().isBlank())
                ? Collections.emptyList()
                : Arrays.stream(entity.getAmenities().split(","))
                        .map(String::trim)
                        .filter(s -> !s.isEmpty())
                        .toList();

        return SpaceDto.builder()
                .id(entity.getId())
                .hostId(entity.getHost().getId())
                .hostName(entity.getHost().getName())
                .hostAvatarUrl(entity.getHost().getAvatarUrl())
                .title(entity.getTitle())
                .category(entity.getCategory())
                .city(entity.getCity())
                .district(entity.getDistrict())
                .addressDetail(entity.getAddressDetail())
                .description(entity.getDescription())
                .rules(entity.getRules())
                .maxBoxesS(entity.getMaxBoxesS())
                .maxBoxesM(entity.getMaxBoxesM())
                .maxBoxesL(entity.getMaxBoxesL())
                .availableBoxesS(Math.max(0, entity.getMaxBoxesS() - usedS))
                .availableBoxesM(Math.max(0, entity.getMaxBoxesM() - usedM))
                .availableBoxesL(Math.max(0, entity.getMaxBoxesL() - usedL))
                .pricePerMonthS(entity.getPricePerMonthS())
                .pricePerMonthM(entity.getPricePerMonthM())
                .pricePerMonthL(entity.getPricePerMonthL())
                .amenities(amenityList)
                .imageUrls(entity.getImageUrls() != null ? List.copyOf(entity.getImageUrls()) : Collections.emptyList())
                .rating(entity.getRating())
                .reviewCount(entity.getReviewCount())
                .badge(entity.getBadge())
                .ownershipType(entity.getOwnershipType() != null ? entity.getOwnershipType() : "자가 아파트/빌라 (소량 공유)")
                .availableHours(entity.getAvailableHours() != null ? entity.getAvailableHours() : "화·목 18:00~20:00 / 토 10:00~12:00 (예약제)")
                .legalConfirmed(entity.getLegalConfirmed() != null ? entity.getLegalConfirmed() : true)
                .maxLiabilityPerBox(entity.getMaxLiabilityPerBox() != null ? entity.getMaxLiabilityPerBox() : 300000)
                .createdAt(entity.getCreatedAt())
                .build();
    }
}
