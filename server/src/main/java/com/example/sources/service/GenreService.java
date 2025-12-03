package com.example.sources.service;

import com.example.sources.domain.entities.Genre;
import com.example.sources.model.request.genre.CreateGenreRequest;
import com.example.sources.model.request.genre.UpdateGenreRequest;
import com.example.sources.repo.GenreRepo;
import com.example.sources.utils.exception.GenreNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GenreService {
    private final GenreRepo entityRepo;

    public GenreService(GenreRepo entityRepo) {
        this.entityRepo = entityRepo;
    }

    public Genre create(CreateGenreRequest request){
        Genre object = Genre.builder()
                .name(request.getName())
                .build();

        return entityRepo.save(object);
    }

    public List<Genre> findAll(){
        return entityRepo.findAll();
    }

    public Genre findById(Long id) throws GenreNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new GenreNotFoundException("id = " + id, "ID"));
    }

    public Genre update(UpdateGenreRequest request) throws GenreNotFoundException {
        Genre object = this.findById(request.getId());

        object.setName(request.getName());

        return entityRepo.save(object);
    }

    public void delete(Long id) throws GenreNotFoundException {
        Genre object = this.findById(id);

        entityRepo.delete(object);
    }
}
