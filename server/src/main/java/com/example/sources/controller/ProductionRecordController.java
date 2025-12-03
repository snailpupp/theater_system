package com.example.sources.controller;

import com.example.sources.model.request.production_record.CreateProductionRecordRequest;
import com.example.sources.model.request.production_record.UpdateProductionRecordRequest;
import com.example.sources.model.response.production_record.ProductionRecordResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.ProductionRecordService;
import com.example.sources.utils.exception.ProductionNotFoundException;
import com.example.sources.utils.exception.ProductionRecordNotFoundException;
import com.example.sources.utils.exception.RoomNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/record")
public class ProductionRecordController {
    private final ProductionRecordService service;

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateProductionRecordRequest request){
        try {
            return ResponseEntity.ok(ProductionRecordResponse.convert(service.create(request)));
        } catch (ProductionNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        } catch (RoomNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<?> findAll(){
        return ResponseEntity.ok(ProductionRecordResponse.convert(service.findAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Long id){
        try{
            return ResponseEntity.ok(ProductionRecordResponse.convert(service.findById(id)));
        } catch (ProductionRecordNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PutMapping
    public ResponseEntity<?> update(@RequestBody UpdateProductionRecordRequest request){
        try{
            return ResponseEntity.ok(ProductionRecordResponse.convert(service.update(request)));
        } catch (ProductionRecordNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        try{
            service.delete(id);
        } catch (ProductionRecordNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Successfully deleted"));
    }
}
