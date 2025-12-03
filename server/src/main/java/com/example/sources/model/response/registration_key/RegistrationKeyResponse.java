package com.example.sources.model.response.registration_key;

import com.example.sources.domain.entities.RegistrationKey;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class RegistrationKeyResponse {
    private Long id;
    private String key;
    private String username;
    private String role;

    public RegistrationKeyResponse(RegistrationKey object){
        this.id = object.getId();
        this.key = object.getKey();
        this.username = object.getUsername();
        this.role = object.getRole().toString();
    }

    public static RegistrationKeyResponse convert(RegistrationKey object) {
        return new RegistrationKeyResponse(object);
    }

    public static List<RegistrationKeyResponse> convert(List<RegistrationKey> objects) {
        return objects.stream()
                .map(RegistrationKeyResponse::new)
                .collect(Collectors.toList());
    }
}
