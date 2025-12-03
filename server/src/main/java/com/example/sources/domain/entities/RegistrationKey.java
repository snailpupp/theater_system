package com.example.sources.domain.entities;

import com.example.sources.domain.enums.Role;
import lombok.*;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "registration_keys")
public class RegistrationKey {
    @Id
    @Setter(AccessLevel.PROTECTED)
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @NotBlank(message = "Ключ не может быть пустым")
    private String key;
    @NotBlank(message = "Имя пользователя не может быть пустым")
    private String username;
    @Enumerated(EnumType.STRING)
    private Role role;
}
