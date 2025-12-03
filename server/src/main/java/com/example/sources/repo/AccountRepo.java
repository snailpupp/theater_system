package com.example.sources.repo;

import com.example.sources.domain.entities.Account;
import com.example.sources.domain.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AccountRepo extends JpaRepository<Account, Long> {
    Optional<Account> findByUsername(String username);
    List<Account> findByRole(Role role);
}
