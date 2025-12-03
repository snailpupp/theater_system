package com.example.sources.service;

import com.example.sources.domain.entities.Production;
import com.example.sources.model.request.production.CreateProductionRequest;
import com.example.sources.model.request.production.UpdateProductionRequest;
import com.example.sources.repo.ProductionRepo;
import com.example.sources.utils.exception.GenreNotFoundException;
import com.example.sources.utils.exception.ProductionNotFoundException;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductionService {
    private final ProductionRepo entityRepo;
    private final GenreService genreService;

    public ProductionService(ProductionRepo entityRepo, @Lazy GenreService genreService) {
        this.entityRepo = entityRepo;
        this.genreService = genreService;
    }

    public Production create(CreateProductionRequest request) throws GenreNotFoundException {
        Production object = Production.builder()
                .name(request.getName())
                .author(request.getAuthor())
                .description(request.getDescription())
                .actors(request.getActors())
                .duration(request.getDuration())
                .includeIntermission(request.getIncludeIntermission())
                .image(request.getImage())
                .genre(genreService.findById(request.getGenreId()))
                .build();

        return entityRepo.save(object);
    }

    public List<Production> findAll(){
        return entityRepo.findAll();
    }

    public Production findById(Long id) throws ProductionNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new ProductionNotFoundException("id = " + id, "ID"));
    }

    public Production update(UpdateProductionRequest request) throws ProductionNotFoundException, GenreNotFoundException {
        Production object = this.findById(request.getId());

        object.setName(request.getName());
        object.setAuthor(request.getAuthor());
        object.setDescription(request.getDescription());
        object.setActors(request.getActors());
        object.setDuration(request.getDuration());
        object.setIncludeIntermission(request.getIncludeIntermission());
        object.setImage(request.getImage());
        object.setGenre(genreService.findById(request.getGenreId()));

        return entityRepo.save(object);
    }

    public void delete(Long id) throws ProductionNotFoundException {
        Production object = this.findById(id);

        entityRepo.delete(object);
    }
}
