package com.example.sources.controller;

import com.example.sources.model.request.order_entity.CreateOrderEntityRequest;
import com.example.sources.model.request.order_entity.UpdateOrderEntityRequest;
import com.example.sources.model.response.order_entity.OrderEntityResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.OrderEntityService;
import com.example.sources.utils.exception.OrderEntityNotFoundException;
import com.example.sources.utils.exception.ProductionRecordNotFoundException;
import com.example.sources.utils.exception.ProfileInfoNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/order")
public class OrderEntityController {
    private final OrderEntityService service;

    @PreAuthorize("hasAnyAuthority('USER')")
    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateOrderEntityRequest request){
        try {
            return ResponseEntity.ok(OrderEntityResponse.convert(service.create(request)));
        } catch (ProfileInfoNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        } catch (ProductionRecordNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<?> findAll(){
        return ResponseEntity.ok(OrderEntityResponse.convert(service.findAll()));
    }

    @PreAuthorize("hasAnyAuthority('USER')")
    @GetMapping("/account/{id}")
    public ResponseEntity<?> findByAccountId(@PathVariable Long id){
        return ResponseEntity.ok(OrderEntityResponse.convert(service.findByAccountId(id)));
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Long id){
        try{
            return ResponseEntity.ok(OrderEntityResponse.convert(service.findById(id)));
        } catch (OrderEntityNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('USER')")
    @PutMapping
    public ResponseEntity<?> update(@RequestBody UpdateOrderEntityRequest request){
        try{
            return ResponseEntity.ok(OrderEntityResponse.convert(service.update(request)));
        } catch (OrderEntityNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('USER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        try{
            service.delete(id);
        } catch (OrderEntityNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Successfully deleted"));
    }
}
