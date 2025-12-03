package com.example.sources.controller;

import com.example.sources.model.request.registration_key.CreateRegistrationKeyRequest;
import com.example.sources.model.response.registration_key.RegistrationKeyResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.RegistrationKeyService;
import com.example.sources.utils.exception.AccountAlreadyExistsException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/registration-key")
@AllArgsConstructor
@PreAuthorize("hasAuthority('ADMIN')")
public class RegistrationKeyController {
    private final RegistrationKeyService service;


    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateRegistrationKeyRequest request){
        try {
            return ResponseEntity.ok(RegistrationKeyResponse.convert(service.create(request)));
        } catch (AccountAlreadyExistsException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @GetMapping("/{role}")
    public ResponseEntity<?> readByRole(@PathVariable String role){
        return ResponseEntity.ok(RegistrationKeyResponse.convert(service.readByRole(role)));
    }

    @DeleteMapping("/{username}")
    public ResponseEntity<?> deleteByUsername(@PathVariable String username){
        service.clearKeys(username);

        return ResponseEntity.ok(new MessageResponse("Key deleted"));
    }
}
