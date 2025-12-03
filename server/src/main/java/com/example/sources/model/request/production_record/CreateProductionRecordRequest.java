package com.example.sources.model.request.production_record;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Date;

@Data
@AllArgsConstructor
public class CreateProductionRecordRequest {
    private Long productionId;
    private Long roomId;
    private Date date;
    private Double cost;
}
