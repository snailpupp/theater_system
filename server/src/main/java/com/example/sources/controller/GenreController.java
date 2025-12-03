package com.example.sources.controller;


import com.example.sources.model.request.genre.CreateGenreRequest;
import com.example.sources.model.request.genre.UpdateGenreRequest;
import com.example.sources.model.response.genre.GenreResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.GenreService;
import com.example.sources.utils.exception.GenreNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/genre")
public class GenreController {
    private final GenreService service;

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateGenreRequest request){
        return ResponseEntity.ok(GenreResponse.convert(service.create(request)));
    }

    @GetMapping
    public ResponseEntity<?> findAll(){
        return ResponseEntity.ok(GenreResponse.convert(service.findAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Long id){
        try{
            return ResponseEntity.ok(GenreResponse.convert(service.findById(id)));
        } catch (GenreNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PutMapping
    public ResponseEntity<?> update(@RequestBody UpdateGenreRequest request){
        try{
            return ResponseEntity.ok(GenreResponse.convert(service.update(request)));
        } catch (GenreNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        try{
            service.delete(id);
        } catch (GenreNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Successfully deleted"));
    }
}
