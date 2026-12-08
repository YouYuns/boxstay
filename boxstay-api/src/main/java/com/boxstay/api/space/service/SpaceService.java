package com.boxstay.api.space.service;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.core.exception.BusinessException;
import com.boxstay.api.reservation.repository.ReservationRepository;
import com.boxstay.api.space.entity.SpaceEntity;
import com.boxstay.api.space.model.SpaceCreateRequest;
import com.boxstay.api.space.model.SpaceDto;
import com.boxstay.api.space.repository.SpaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SpaceService {

    private static final List<String> ACTIVE_STATUSES = List.of("PENDING", "APPROVED");

    private final SpaceRepository spaceRepository;
    private final ReservationRepository reservationRepository;

    @Transactional(readOnly = true)
    public List<SpaceDto> searchSpaces(String keyword, String category, String boxSize, Integer minBoxes) {
        List<SpaceEntity> spaces = spaceRepository.findByActiveTrueOrderByCreatedAtDesc();

        return spaces.stream()
                .map(this::toDtoWithAvailability)
                .filter(dto -> {
                    if (StringUtils.hasText(keyword)) {
                        String q = keyword.trim().toLowerCase();
                        boolean matched = (dto.getTitle() != null && dto.getTitle().toLowerCase().contains(q))
                                || (dto.getCity() != null && dto.getCity().toLowerCase().contains(q))
                                || (dto.getDistrict() != null && dto.getDistrict().toLowerCase().contains(q))
                                || (dto.getDescription() != null && dto.getDescription().toLowerCase().contains(q));
                        if (!matched) return false;
                    }
                    if (StringUtils.hasText(category) && !"ALL".equalsIgnoreCase(category)) {
                        boolean catMatch = category.equalsIgnoreCase(dto.getCategory())
                                || matchesAmenityCategory(category, dto.getAmenities());
                        if (!catMatch) return false;
                    }
                    if (minBoxes != null && minBoxes > 0) {
                        int available = getAvailableBySize(dto, boxSize);
                        if (available < minBoxes) return false;
                    }
                    return true;
                })
                .toList();
    }

    @Transactional(readOnly = true)
    public SpaceDto getSpace(Long id) {
        SpaceEntity space = spaceRepository.findById(id)
                .filter(SpaceEntity::getActive)
                .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "공간을 찾을 수 없습니다."));
        return toDtoWithAvailability(space);
    }

    @Transactional(readOnly = true)
    public List<SpaceDto> getMySpaces(UserEntity host) {
        return spaceRepository.findByHostIdAndActiveTrueOrderByCreatedAtDesc(host.getId())
                .stream()
                .map(this::toDtoWithAvailability)
                .toList();
    }

    @Transactional
    public SpaceDto createSpace(UserEntity host, SpaceCreateRequest req) {
        List<String> images = (req.getImageUrls() != null && !req.getImageUrls().isEmpty())
                ? req.getImageUrls()
                : List.of("https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80");

        String amenitiesStr = req.getAmenities() != null ? String.join(",", req.getAmenities()) : "";

        SpaceEntity entity = SpaceEntity.builder()
                .host(host)
                .title(req.getTitle().trim())
                .category(req.getCategory().trim().toUpperCase())
                .city(req.getCity().trim())
                .district(req.getDistrict().trim())
                .addressDetail(req.getAddressDetail())
                .description(req.getDescription())
                .rules(StringUtils.hasText(req.getRules())
                        ? req.getRules()
                        : "음식물·위험물·반려동물 용품 등 변질/파손 우려 물품은 보관할 수 없습니다. 박스스테이 규격 박스 밀봉 후 입고해주세요.")
                .maxBoxesS(req.getMaxBoxesS())
                .maxBoxesM(req.getMaxBoxesM())
                .maxBoxesL(req.getMaxBoxesL())
                .pricePerMonthS(req.getPricePerMonthS())
                .pricePerMonthM(req.getPricePerMonthM())
                .pricePerMonthL(req.getPricePerMonthL())
                .amenities(amenitiesStr)
                .imageUrls(images)
                .rating(5.0)
                .reviewCount(0)
                .badge("신규 공간")
                .ownershipType(StringUtils.hasText(req.getOwnershipType()) ? req.getOwnershipType() : "자가 아파트/빌라 (소량 공유)")
                .availableHours(StringUtils.hasText(req.getAvailableHours()) ? req.getAvailableHours() : "화·목 18:00~20:00 / 토 10:00~12:00 (예약제)")
                .legalConfirmed(!Boolean.FALSE.equals(req.getLegalConfirmed()))
                .maxLiabilityPerBox(req.getMaxLiabilityPerBox() != null ? req.getMaxLiabilityPerBox() : 300000)
                .active(true)
                .build();

        spaceRepository.save(entity);
        return toDtoWithAvailability(entity);
    }

    @Transactional
    public void deleteSpace(UserEntity host, Long spaceId) {
        SpaceEntity entity = spaceRepository.findById(spaceId)
                .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "공간을 찾을 수 없습니다."));
        if (!entity.getHost().getId().equals(host.getId())) {
            throw new BusinessException(HttpStatus.FORBIDDEN, "본인이 등록한 공간만 삭제할 수 있습니다.");
        }
        entity.setActive(false);
    }

    public SpaceDto toDtoWithAvailability(SpaceEntity entity) {
        int usedS = reservationRepository.sumBoxCountBySpaceAndSizeAndStatuses(entity.getId(), "S", ACTIVE_STATUSES);
        int usedM = reservationRepository.sumBoxCountBySpaceAndSizeAndStatuses(entity.getId(), "M", ACTIVE_STATUSES);
        int usedL = reservationRepository.sumBoxCountBySpaceAndSizeAndStatuses(entity.getId(), "L", ACTIVE_STATUSES);
        return SpaceDto.from(entity, usedS, usedM, usedL);
    }

    private int getAvailableBySize(SpaceDto dto, String boxSize) {
        if ("S".equalsIgnoreCase(boxSize)) return dto.getAvailableBoxesS();
        if ("L".equalsIgnoreCase(boxSize)) return dto.getAvailableBoxesL();
        if ("M".equalsIgnoreCase(boxSize)) return dto.getAvailableBoxesM();
        return dto.getAvailableBoxesS() + dto.getAvailableBoxesM() + dto.getAvailableBoxesL();
    }

    private boolean matchesAmenityCategory(String category, List<String> amenities) {
        if (amenities == null) return false;
        return switch (category.toUpperCase()) {
            case "CLIMATE" -> amenities.stream().anyMatch(a -> a.contains("제습") || a.contains("항온"));
            case "CCTV" -> amenities.stream().anyMatch(a -> a.contains("CCTV") || a.contains("보안"));
            case "ELEVATOR" -> amenities.stream().anyMatch(a -> a.contains("엘리베이터"));
            case "PARKING" -> amenities.stream().anyMatch(a -> a.contains("주차"));
            default -> false;
        };
    }
}
