package com.example.sources.model.request.order_entity;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Date;

@Data
@AllArgsConstructor
public class CreateOrderEntityRequest {
    private Long recordId;
    private Long accountId;
    private Integer count;
}
