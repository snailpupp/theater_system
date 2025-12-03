package com.example.sources.repo;

import com.example.sources.domain.entities.ProfileInfo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProfileInfoRepo extends JpaRepository<ProfileInfo, Long> {
    Optional<ProfileInfo> findByAccount_Id(Long id);
}
