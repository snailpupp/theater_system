package com.example.sources.service;

import com.example.sources.repo.AccountRepo;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserService implements UserDetailsService {
    private final AccountRepo entityRepo;

    public UserService(AccountRepo entityRepo) {
        this.entityRepo = entityRepo;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return entityRepo.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("Not found"));
    }
}
