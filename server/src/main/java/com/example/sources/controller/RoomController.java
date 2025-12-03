package com.example.sources.controller;

import com.example.sources.model.request.room.CreateRoomRequest;
import com.example.sources.model.request.room.UpdateRoomRequest;
import com.example.sources.model.response.room.RoomResponse;
import com.example.sources.model.response.utils.ErrorMessageResponse;
import com.example.sources.model.response.utils.MessageResponse;
import com.example.sources.service.RoomService;
import com.example.sources.utils.exception.RoomNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/room")
public class RoomController {
    private final RoomService service;

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateRoomRequest request){
        return ResponseEntity.ok(RoomResponse.convert(service.create(request)));
    }

    @GetMapping
    public ResponseEntity<?> findAll(){
        return ResponseEntity.ok(RoomResponse.convert(service.findAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Long id){
        try{
            return ResponseEntity.ok(RoomResponse.convert(service.findById(id)));
        } catch (RoomNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @PutMapping
    public ResponseEntity<?> update(@RequestBody UpdateRoomRequest request){
        try{
            return ResponseEntity.ok(RoomResponse.convert(service.update(request)));
        } catch (RoomNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }
    }

    @PreAuthorize("hasAnyAuthority('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        try{
            service.delete(id);
        } catch (RoomNotFoundException e) {
            return ResponseEntity.badRequest().body(new ErrorMessageResponse(e.getKey(), e.getMessage()));
        }

        return ResponseEntity.ok(new MessageResponse("Successfully deleted"));
    }
}
