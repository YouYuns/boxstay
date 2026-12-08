package com.boxstay.api.reservation.service;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.core.exception.BusinessException;
import com.boxstay.api.reservation.entity.ReservationEntity;
import com.boxstay.api.reservation.model.ReservationCreateRequest;
import com.boxstay.api.reservation.model.ReservationDto;
import com.boxstay.api.reservation.repository.ReservationRepository;
import com.boxstay.api.space.entity.SpaceEntity;
import com.boxstay.api.space.repository.SpaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReservationService {

    private static final List<String> ACTIVE_STATUSES = List.of("PENDING", "APPROVED");

    private final ReservationRepository reservationRepository;
    private final SpaceRepository spaceRepository;

    @Transactional
    public ReservationDto createReservation(UserEntity guest, ReservationCreateRequest req) {
        SpaceEntity space = spaceRepository.findById(req.getSpaceId())
                .filter(SpaceEntity::getActive)
                .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "공간을 찾을 수 없습니다."));

        String size = req.getBoxSize().toUpperCase();
        int maxCap;
        int unitPrice;
        switch (size) {
            case "S" -> {
                maxCap = space.getMaxBoxesS();
                unitPrice = space.getPricePerMonthS();
            }
            case "M" -> {
                maxCap = space.getMaxBoxesM();
                unitPrice = space.getPricePerMonthM();
            }
            case "L" -> {
                maxCap = space.getMaxBoxesL();
                unitPrice = space.getPricePerMonthL();
            }
            default -> throw new BusinessException("박스 규격은 S, M, L 중 선택해주세요.");
        }

        int used = reservationRepository.sumBoxCountBySpaceAndSizeAndStatuses(space.getId(), size, ACTIVE_STATUSES);
        int available = Math.max(0, maxCap - used);
        if (req.getBoxCount() > available) {
            throw new BusinessException("선택하신 " + size + "박스 잔여 공간(" + available + "개)을 초과했습니다.");
        }

        int subtotal = unitPrice * req.getBoxCount() * req.getMonths();
        int serviceFee = (int) Math.round(subtotal * 0.08);
        int totalPrice = subtotal + serviceFee;

        ReservationEntity entity = ReservationEntity.builder()
                .space(space)
                .guest(guest)
                .boxSize(size)
                .boxCount(req.getBoxCount())
                .startDate(req.getStartDate())
                .months(req.getMonths())
                .endDate(req.getStartDate().plusMonths(req.getMonths()))
                .monthlyUnitPrice(unitPrice)
                .serviceFee(serviceFee)
                .totalPrice(totalPrice)
                .memo(req.getMemo())
                .status("PENDING")
                .build();

        reservationRepository.save(entity);
        return ReservationDto.from(entity);
    }

    @Transactional(readOnly = true)
    public List<ReservationDto> getMyReservations(UserEntity guest) {
        return reservationRepository.findByGuestIdOrderByCreatedAtDesc(guest.getId())
                .stream()
                .map(ReservationDto::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ReservationDto> getHostReservations(UserEntity host) {
        return reservationRepository.findByHostIdOrderByCreatedAtDesc(host.getId())
                .stream()
                .map(ReservationDto::from)
                .toList();
    }

    @Transactional
    public ReservationDto updateStatus(UserEntity user, Long reservationId, String newStatus) {
        ReservationEntity entity = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "예약을 찾을 수 없습니다."));

        String normalized = newStatus.toUpperCase();
        boolean isHost = entity.getSpace().getHost().getId().equals(user.getId());
        boolean isGuest = entity.getGuest().getId().equals(user.getId());

        if ("CANCELLED".equals(normalized)) {
            if (!isGuest && !isHost) {
                throw new BusinessException(HttpStatus.FORBIDDEN, "예약을 취소할 권한이 없습니다.");
            }
        } else if ("APPROVED".equals(normalized) || "REJECTED".equals(normalized)) {
            if (!isHost) {
                throw new BusinessException(HttpStatus.FORBIDDEN, "호스트만 예약을 승인하거나 거절할 수 있습니다.");
            }
        } else {
            throw new BusinessException("지원하지 않는 예약 상태입니다.");
        }

        entity.setStatus(normalized);
        return ReservationDto.from(entity);
    }
}
