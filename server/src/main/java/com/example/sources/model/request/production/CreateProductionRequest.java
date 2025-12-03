package com.example.sources.model.request.production;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CreateProductionRequest {
    private Long genreId;
    private String name;
    private String author;
    private String description;
    private String actors;
    private Integer duration;
    private Boolean includeIntermission;
    private String image;
}
