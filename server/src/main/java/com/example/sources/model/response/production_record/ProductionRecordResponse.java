package com.example.sources.model.response.production_record;

import com.example.sources.domain.entities.ProductionRecord;
import com.example.sources.model.response.order_entity.OrderEntityResponse;
import com.example.sources.model.response.production.ProductionResponse;
import com.example.sources.model.response.room.RoomResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.hibernate.Hibernate;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class ProductionRecordResponse {
    private Long id;
    private Date date;
    private Double cost;
    private String state;

    private ProductionResponse production;
    private RoomResponse room;
    private List<OrderEntityResponse> orders;

    public ProductionRecordResponse(ProductionRecord object, boolean initProduction, boolean initRoom, boolean initOrders){
        this.id = object.getId();
        this.date = object.getDate();
        this.cost = object.getCost();
        this.state = object.getState().toString();

        if(initProduction){
            Hibernate.initialize(object.getProduction());
            if(object.getProduction() != null)
                this.production = ProductionResponse.convert(object.getProduction(), true, false);
        }

        if(initRoom){
            Hibernate.initialize(object.getRoom());
            if(object.getRoom() != null)
                this.room = RoomResponse.convert(object.getRoom(), false);
        }

        if(initOrders){
            Hibernate.initialize(object.getOrders());
            if(object.getOrders() != null)
                this.orders = OrderEntityResponse.convert(object.getOrders(), false, true, true);
        }
    }

    public static ProductionRecordResponse convert(ProductionRecord object, boolean initProduction, boolean initRoom, boolean initOrders) {
        return new ProductionRecordResponse(object, initProduction, initRoom, initOrders);
    }

    public static List<ProductionRecordResponse> convert(List<ProductionRecord> objects, boolean initProduction, boolean initRoom, boolean initOrders) {
        return objects.stream()
                .map((object)-> new ProductionRecordResponse(object, initProduction, initRoom, initOrders))
                .collect(Collectors.toList());
    }

    public static ProductionRecordResponse convert(ProductionRecord object) {
        return new ProductionRecordResponse(object, true, true, true);
    }

    public static List<ProductionRecordResponse> convert(List<ProductionRecord> objects) {
        return objects.stream()
                .map((object)-> new ProductionRecordResponse(object, true, true, true))
                .collect(Collectors.toList());
    }
}
