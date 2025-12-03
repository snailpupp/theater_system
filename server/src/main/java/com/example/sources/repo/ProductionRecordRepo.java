package com.example.sources.repo;

import com.example.sources.domain.entities.ProductionRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductionRecordRepo extends JpaRepository<ProductionRecord, Long> {
}
