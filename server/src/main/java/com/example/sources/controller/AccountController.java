package com.example.sources.controller;

import com.example.sources.domain.entities.Account;
import com.example.sources.domain.entities.ProfileInfo;
import com.example.sources.domain.entities.RegistrationKey;
import com.example.sources.domain.enums.Role;
import com.example.sources.model.request.authorization.*;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.JwtResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.AccountService;
import com.example.sources.utils.exception.*;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/account")
@AllArgsConstructor
public class AccountController {
    private final AccountService service;

    @PostMapping("/sign-in")
    public ResponseEntity<?> signIn(@RequestBody SignInRequest request){
        try{
            return ResponseEntity.ok(new JwtResponse(service.signIn(request)));
        }
        catch (AccountNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        } catch (AccountBlockedException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        } catch (WrongPasswordException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PostMapping("/sign-up")
    public ResponseEntity<?> signUp(@RequestBody SignUpRequest request){
        try {
            service.signUp(request);
        } catch (AccountAlreadyExistsException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Check key sent to " + request.getUsername()));
    }

    @PostMapping("/check-key")
    public ResponseEntity<?> checkKey(@RequestBody CheckKeyRequest request){
        try {
            return ResponseEntity.ok(new JwtResponse(service.checkKey(request)));
        } catch (AccountAlreadyExistsException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        } catch (WrongKeyException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<?> changeActive(@PathVariable Long id){
        try{
            service.changeActive(id);
        } catch (AccountNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Account status changed."));
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordRequest request, @AuthenticationPrincipal Account account){
        try {
            service.changePassword(request, account);
        } catch (WrongPasswordException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Password changed."));
    }

    @PostMapping("/init")
    public ResponseEntity<?> init(@RequestBody InitRequest request){
        try {
            service.init(request);
        } catch (ServerAlreadyInitializedException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Server successfully initialized."));
    }

    @GetMapping("/init")
    public ResponseEntity<?> init(){
        try {
            service.init(new InitRequest("admin@admin.com", "admin"));
        } catch (ServerAlreadyInitializedException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Server successfully initialized."));
    }
}
