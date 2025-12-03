package com.example.sources.model.response.utils;

import com.example.sources.utils.jwt.JwtInfo;
import lombok.Data;

@Data
public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String username;
    private String role;
    private boolean active;

    public JwtResponse(JwtInfo jwtInfo) {
        this.token = jwtInfo.getToken();
        this.id = jwtInfo.getId();
        this.username = jwtInfo.getUsername();
        this.role = jwtInfo.getRole();
        this.active = jwtInfo.isActive();
    }
}
