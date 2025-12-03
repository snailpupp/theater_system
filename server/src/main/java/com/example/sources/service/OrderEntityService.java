package com.example.sources.service;

import com.example.sources.domain.entities.OrderEntity;
import com.example.sources.model.request.order_entity.CreateOrderEntityRequest;
import com.example.sources.model.request.order_entity.UpdateOrderEntityRequest;
import com.example.sources.repo.OrderEntityRepo;
import com.example.sources.utils.exception.OrderEntityNotFoundException;
import com.example.sources.utils.exception.ProductionRecordNotFoundException;
import com.example.sources.utils.exception.ProfileInfoNotFoundException;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderEntityService {
    private final OrderEntityRepo entityRepo;
    private final ProductionRecordService productionRecordService;
    private final ProfileInfoService profileInfoService;

    public OrderEntityService(OrderEntityRepo entityRepo, @Lazy ProductionRecordService productionRecordService, @Lazy ProfileInfoService profileInfoService) {
        this.entityRepo = entityRepo;
        this.productionRecordService = productionRecordService;
        this.profileInfoService = profileInfoService;
    }

    public OrderEntity create(CreateOrderEntityRequest request) throws ProfileInfoNotFoundException, ProductionRecordNotFoundException {
        Optional<OrderEntity> oldState = entityRepo.findByProfile_Account_IdAndRecord_Id(request.getAccountId(), request.getRecordId());
        if(oldState.isPresent()){
            OrderEntity newState = oldState.get();
            newState.setCount(newState.getCount() + request.getCount());

            return entityRepo.save(newState);
        }

        OrderEntity object = OrderEntity.builder()
                .count(request.getCount())
                .record(productionRecordService.findById(request.getRecordId()))
                .profile(profileInfoService.findByAccountId(request.getAccountId()))
                .build();

        return entityRepo.save(object);
    }

    public List<OrderEntity> findAll(){
        return entityRepo.findAll();
    }

    public List<OrderEntity> findByAccountId(Long id){
        return entityRepo.findByProfile_Account_Id(id);
    }

    public OrderEntity findById(Long id) throws OrderEntityNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new OrderEntityNotFoundException("id = " + id, "ID"));
    }

    public OrderEntity update(UpdateOrderEntityRequest request) throws OrderEntityNotFoundException {
        OrderEntity object = this.findById(request.getId());

        object.setCount(request.getCount());

        return entityRepo.save(object);
    }

    public void delete(Long id) throws OrderEntityNotFoundException {
        OrderEntity object = this.findById(id);

        entityRepo.delete(object);
    }
}
