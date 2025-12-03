package com.example.sources.model.request.room;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UpdateRoomRequest {
    private Long id;
    private String name;
    private Integer capacity;
}
