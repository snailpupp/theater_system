package com.example.sources.controller;


import com.example.sources.model.request.production.CreateProductionRequest;
import com.example.sources.model.request.production.UpdateProductionRequest;
import com.example.sources.model.response.production.ProductionResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.ProductionService;
import com.example.sources.utils.exception.GenreNotFoundException;
import com.example.sources.utils.exception.ProductionNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/production")
public class ProductionController {
    private final ProductionService service;

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateProductionRequest request){
        try {
            return ResponseEntity.ok(ProductionResponse.convert(service.create(request)));
        } catch (GenreNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<?> findAll(){
        return ResponseEntity.ok(ProductionResponse.convert(service.findAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Long id){
        try{
            return ResponseEntity.ok(ProductionResponse.convert(service.findById(id)));
        } catch (ProductionNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PutMapping
    public ResponseEntity<?> update(@RequestBody UpdateProductionRequest request){
        try{
            return ResponseEntity.ok(ProductionResponse.convert(service.update(request)));
        } catch (ProductionNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        } catch (GenreNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        try{
            service.delete(id);
        } catch (ProductionNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Successfully deleted"));
    }
}
