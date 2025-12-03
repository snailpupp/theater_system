package com.example.sources.repo;

import com.example.sources.domain.entities.Production;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductionRepo extends JpaRepository<Production, Long> {
}
