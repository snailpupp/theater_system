package com.example.sources.domain.enums;

import org.springframework.security.core.GrantedAuthority;

public enum Role implements GrantedAuthority {
    UNDEFINED,
    ADMIN,
    USER;

    @Override
    public String getAuthority() {
        return name();
    }
}
