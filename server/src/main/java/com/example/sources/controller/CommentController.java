package com.example.sources.controller;

import com.example.sources.model.request.comment.CreateCommentRequest;
import com.example.sources.model.request.comment.UpdateCommentRequest;
import com.example.sources.model.response.comment.CommentResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.CommentService;
import com.example.sources.utils.exception.CommentNotFoundException;
import com.example.sources.utils.exception.OrderEntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/comment")
public class CommentController {
    private final CommentService service;

    @PreAuthorize("hasAnyAuthority('USER')")
    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateCommentRequest request){
        try {
            return ResponseEntity.ok(CommentResponse.convert(service.create(request)));
        } catch (OrderEntityNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<?> findAll(){
        return ResponseEntity.ok(CommentResponse.convert(service.findAll()));
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @GetMapping("/account/{id}")
    public ResponseEntity<?> findByAccountId(@PathVariable Long id){
        return ResponseEntity.ok(CommentResponse.convert(service.findByAccountId(id)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Long id){
        try{
            return ResponseEntity.ok(CommentResponse.convert(service.findById(id)));
        } catch (CommentNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @PutMapping
    public ResponseEntity<?> update(@RequestBody UpdateCommentRequest request){
        try{
            return ResponseEntity.ok(CommentResponse.convert(service.update(request)));
        } catch (CommentNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        try{
            service.delete(id);
        } catch (CommentNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Successfully deleted"));
    }
}
