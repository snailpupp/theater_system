package com.example.sources.model.request.genre;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UpdateGenreRequest {
    private Long id;
    private String name;
}
