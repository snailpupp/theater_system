package com.example.sources.model.response.production;

import com.example.sources.domain.entities.Production;
import com.example.sources.model.response.genre.GenreResponse;
import com.example.sources.model.response.production_record.ProductionRecordResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.hibernate.Hibernate;
import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class ProductionResponse {
    private Long id;
    private String name;
    private String author;
    private String description;
    private String actors;
    private Integer duration;
    private Boolean includeIntermission;
    private String image;

    private GenreResponse genre;
    private List<ProductionRecordResponse> records;

    public ProductionResponse(Production object, boolean initGenre, boolean initRecords){
        this.id = object.getId();
        this.name = object.getName();
        this.author = object.getAuthor();
        this.description = object.getDescription();
        this.actors = object.getActors();
        this.duration = object.getDuration();
        this.includeIntermission = object.getIncludeIntermission();
        this.image = object.getImage();

        if(initGenre){
            Hibernate.initialize(object.getGenre());
            if(object.getGenre() != null)
                this.genre = GenreResponse.convert(object.getGenre(), false);
        }

        if(initRecords){
            Hibernate.initialize(object.getRecords());
            if(object.getRecords() != null)
                this.records = ProductionRecordResponse.convert(object.getRecords());
        }
    }

    public static ProductionResponse convert(Production object, boolean initGenre, boolean initRecords) {
        return new ProductionResponse(object, initGenre, initRecords);
    }

    public static List<ProductionResponse> convert(List<Production> objects, boolean initGenre, boolean initRecords) {
        return objects.stream()
                .map((object)-> new ProductionResponse(object, initGenre, initRecords))
                .collect(Collectors.toList());
    }

    public static ProductionResponse convert(Production object) {
        return new ProductionResponse(object, true, true);
    }

    public static List<ProductionResponse> convert(List<Production> objects) {
        return objects.stream()
                .map((object)-> new ProductionResponse(object, true, true))
                .collect(Collectors.toList());
    }
}
