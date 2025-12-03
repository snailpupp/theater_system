package com.example.sources.controller;

import com.example.sources.model.request.profile_info.UpdateProfileInfoRequest;
import com.example.sources.model.response.profile_info.ProfileInfoResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.service.ProfileInfoService;
import com.example.sources.utils.exception.ProfileInfoNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/profile-info")
public class ProfileInfoController {
    private final ProfileInfoService service;

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<?> findAll(){
        return ResponseEntity.ok(ProfileInfoResponse.convert(service.findAll()));
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Long id){
        try{
            return ResponseEntity.ok(ProfileInfoResponse.convert(service.findById(id)));
        } catch (ProfileInfoNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @GetMapping("/account/{id}")
    public ResponseEntity<?> findByAccountId(@PathVariable Long id){
        try{
            return ResponseEntity.ok(ProfileInfoResponse.convert(service.findByAccountId(id)));
        } catch (ProfileInfoNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @PutMapping
    public ResponseEntity<?> update(@RequestBody UpdateProfileInfoRequest request){
        try{
            return ResponseEntity.ok(ProfileInfoResponse.convert(service.update(request)));
        } catch (ProfileInfoNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }
}
