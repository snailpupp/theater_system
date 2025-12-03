package com.example.sources.model.request.registration_key;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CreateRegistrationKeyRequest {
    private String username;
    private String role;
}
