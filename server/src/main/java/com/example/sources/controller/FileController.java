package com.example.sources.controller;

import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.FileService;
import com.example.sources.utils.exception.SavedFileNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@AllArgsConstructor
@RequestMapping("/api/file")
public class FileController {
    private final FileService service;

    @GetMapping("/{filename}")
    public ResponseEntity<?> get(@PathVariable String filename) {
        try {
            return ResponseEntity.ok().body(service.get(filename));
        } catch (IOException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse("FILE", e.getMessage()));
        } catch (SavedFileNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @PostMapping
    public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file) {
        try {
            return ResponseEntity.ok(new MessageResponse(service.saveFile(file)));
        } catch (IOException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse("FILE", e.getMessage()));
        }
    }
}
