package com.example.sources.repo;

import com.example.sources.domain.entities.OrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderEntityRepo extends JpaRepository<OrderEntity, Long> {
    List<OrderEntity> findByProfile_Account_Id(Long id);
    Optional<OrderEntity> findByProfile_Account_IdAndRecord_Id(Long accountId, Long recordId);
}
