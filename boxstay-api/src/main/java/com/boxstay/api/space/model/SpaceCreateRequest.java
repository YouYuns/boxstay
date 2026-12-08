package com.boxstay.api.space.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class SpaceCreateRequest {

    @NotBlank(message = "공간 제목을 입력해주세요.")
    private String title;

    @NotBlank(message = "공간 유형을 선택해주세요.")
    private String category;

    @NotBlank(message = "도시를 입력해주세요.")
    private String city;

    @NotBlank(message = "구/동 위치를 입력해주세요.")
    private String district;

    private String addressDetail;

    @NotBlank(message = "공간 설명을 입력해주세요.")
    private String description;

    private String rules;

    @NotNull
    @Min(0)
    private Integer maxBoxesS;

    @NotNull
    @Min(0)
    private Integer maxBoxesM;

    @NotNull
    @Min(0)
    private Integer maxBoxesL;

    @NotNull
    @Min(1000)
    private Integer pricePerMonthS;

    @NotNull
    @Min(1000)
    private Integer pricePerMonthM;

    @NotNull
    @Min(1000)
    private Integer pricePerMonthL;

    private List<String> amenities;
    private List<String> imageUrls;

    private String ownershipType;
    private String availableHours;
    private Boolean legalConfirmed = true;
    private Integer maxLiabilityPerBox = 300000;
}
