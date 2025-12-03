package com.example.sources.utils.jwt;

import com.example.sources.domain.entities.Account;
import lombok.Data;

@Data
public class JwtInfo {
    private String type = "Bearer";
    private Long id;
    private String username;
    private String role;
    private boolean active;
    private String token;

    public JwtInfo(Long id, String username, String role, boolean active, String token) {
        this.id = id;
        this.username = username;
        this.role = role;
        this.active = active;
        this.token = token;
    }

    public JwtInfo(Account account, String token) {
        this.id = account.getId();
        this.username = account.getUsername();
        this.role = account.getRole().toString();
        this.active = account.isActive();
        this.token = token;
    }
}
