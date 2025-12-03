package com.example.sources.repo;

import com.example.sources.domain.entities.RegistrationKey;
import com.example.sources.domain.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RegistrationKeyRepo extends JpaRepository<RegistrationKey, Long> {
    RegistrationKey findByUsername(String username);
    RegistrationKey findByUsernameAndKey(String username, String key);
    List<RegistrationKey> findByRole(Role role);
}
