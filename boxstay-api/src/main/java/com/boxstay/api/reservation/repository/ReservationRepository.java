package com.boxstay.api.reservation.repository;

import com.boxstay.api.reservation.entity.ReservationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;

public interface ReservationRepository extends JpaRepository<ReservationEntity, Long> {

    List<ReservationEntity> findByGuestIdOrderByCreatedAtDesc(Long guestId);

    @Query("SELECT r FROM ReservationEntity r JOIN FETCH r.space s JOIN FETCH r.guest g WHERE s.host.id = :hostId ORDER BY r.createdAt DESC")
    List<ReservationEntity> findByHostIdOrderByCreatedAtDesc(@Param("hostId") Long hostId);

    @Query("SELECT COALESCE(SUM(r.boxCount), 0) FROM ReservationEntity r WHERE r.space.id = :spaceId AND r.boxSize = :boxSize AND r.status IN :statuses")
    int sumBoxCountBySpaceAndSizeAndStatuses(
            @Param("spaceId") Long spaceId,
            @Param("boxSize") String boxSize,
            @Param("statuses") Collection<String> statuses
    );
}
