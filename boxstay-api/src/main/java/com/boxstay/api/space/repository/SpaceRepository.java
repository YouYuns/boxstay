package com.boxstay.api.space.repository;

import com.boxstay.api.space.entity.SpaceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SpaceRepository extends JpaRepository<SpaceEntity, Long> {
    List<SpaceEntity> findByActiveTrueOrderByCreatedAtDesc();
    List<SpaceEntity> findByHostIdAndActiveTrueOrderByCreatedAtDesc(Long hostId);
}
