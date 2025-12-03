package com.example.sources.model.response.genre;

import com.example.sources.domain.entities.Genre;
import com.example.sources.model.response.production.ProductionResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.hibernate.Hibernate;

import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class GenreResponse {
    private Long id;
    private String name;

    private List<ProductionResponse> productions;

    public GenreResponse(Genre object, boolean initProductions){
        this.id = object.getId();
        this.name = object.getName();

        if(initProductions){
            Hibernate.initialize(object.getProductions());
            if(object.getProductions() != null)
                this.productions = ProductionResponse.convert(object.getProductions(), false, false);
        }
    }

    public static GenreResponse convert(Genre object, boolean initProductions) {
        return new GenreResponse(object, initProductions);
    }

    public static List<GenreResponse> convert(List<Genre> objects, boolean initProductions) {
        return objects.stream()
                .map((object)-> new GenreResponse(object, initProductions))
                .collect(Collectors.toList());
    }

    public static GenreResponse convert(Genre object) {
        return new GenreResponse(object, true);
    }

    public static List<GenreResponse> convert(List<Genre> objects) {
        return objects.stream()
                .map((object)-> new GenreResponse(object, true))
                .collect(Collectors.toList());
    }
}
