package com.example.sources.model.request.profile_info;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UpdateProfileInfoRequest {
    private Long id;
    private String surname;
    private String name;
    private String patronymic;
    private String telephone;
}
