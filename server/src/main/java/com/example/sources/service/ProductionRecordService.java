package com.example.sources.service;

import com.example.sources.domain.entities.ProductionRecord;
import com.example.sources.domain.enums.RecordState;
import com.example.sources.model.request.production_record.CreateProductionRecordRequest;
import com.example.sources.model.request.production_record.UpdateProductionRecordRequest;
import com.example.sources.repo.ProductionRecordRepo;
import com.example.sources.utils.exception.ProductionNotFoundException;
import com.example.sources.utils.exception.ProductionRecordNotFoundException;
import com.example.sources.utils.exception.RoomNotFoundException;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductionRecordService {
    private final ProductionRecordRepo entityRepo;
    private final ProductionService productionService;
    private final RoomService roomService;

    public ProductionRecordService(ProductionRecordRepo entityRepo, @Lazy ProductionService productionService, @Lazy RoomService roomService) {
        this.entityRepo = entityRepo;
        this.productionService = productionService;
        this.roomService = roomService;
    }

    public ProductionRecord create(CreateProductionRecordRequest request) throws ProductionNotFoundException, RoomNotFoundException {
        ProductionRecord object = ProductionRecord.builder()
                .date(request.getDate())
                .cost(request.getCost())
                .state(RecordState.NEW)
                .production(productionService.findById(request.getProductionId()))
                .room(roomService.findById(request.getRoomId()))
                .build();

        return entityRepo.save(object);
    }

    public List<ProductionRecord> findAll(){
        return entityRepo.findAll();
    }

    public ProductionRecord findById(Long id) throws ProductionRecordNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new ProductionRecordNotFoundException("id = " + id, "ID"));
    }

    public ProductionRecord update(UpdateProductionRecordRequest request) throws ProductionRecordNotFoundException {
        ProductionRecord object = this.findById(request.getId());

        object.setCost(request.getCost());
        object.setDate(request.getDate());
        object.setState(RecordState.valueOf(request.getState()));

        return entityRepo.save(object);
    }

    public void delete(Long id) throws ProductionRecordNotFoundException {
        ProductionRecord object = this.findById(id);

        entityRepo.delete(object);
    }
}
