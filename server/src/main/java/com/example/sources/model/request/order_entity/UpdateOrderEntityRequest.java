package com.example.sources.model.request.order_entity;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UpdateOrderEntityRequest {
    private Long id;
    private Integer count;
}
