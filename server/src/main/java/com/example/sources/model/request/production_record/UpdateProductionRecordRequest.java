package com.example.sources.model.request.production_record;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Date;

@Data
@AllArgsConstructor
public class UpdateProductionRecordRequest {
    private Long id;
    private String state;
    private Date date;
    private Double cost;
}
