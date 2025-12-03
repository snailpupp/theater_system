package com.example.sources.model.response.order_entity;

import com.example.sources.domain.entities.OrderEntity;
import com.example.sources.model.response.comment.CommentResponse;
import com.example.sources.model.response.production_record.ProductionRecordResponse;
import com.example.sources.model.response.profile_info.ProfileInfoResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.hibernate.Hibernate;

import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class OrderEntityResponse {
    private Long id;
    private Integer count;

    private ProductionRecordResponse record;
    private ProfileInfoResponse profile;
    private CommentResponse comment;

    public OrderEntityResponse(OrderEntity object, boolean initRecord, boolean initProfile, boolean initComment){
        this.id = object.getId();
        this.count = object.getCount();

        if(initRecord){
            Hibernate.initialize(object.getRecord());
            if(object.getRecord() != null)
                this.record = ProductionRecordResponse.convert(object.getRecord(), true, true, false);
        }

        if(initProfile){
            Hibernate.initialize(object.getProfile());
            if(object.getProfile() != null)
                this.profile = ProfileInfoResponse.convert(object.getProfile(), false);
        }

        if(initComment){
            Hibernate.initialize(object.getComment());
            if(object.getComment() != null)
                this.comment = CommentResponse.convert(object.getComment(), false);
        }
    }

    public static OrderEntityResponse convert(OrderEntity object, boolean initRecord, boolean initProfile, boolean initComment) {
        return new OrderEntityResponse(object, initRecord, initProfile, initComment);
    }

    public static List<OrderEntityResponse> convert(List<OrderEntity> objects, boolean initRecord, boolean initProfile, boolean initComment) {
        return objects.stream()
                .map((object)-> new OrderEntityResponse(object, initRecord, initProfile, initComment))
                .collect(Collectors.toList());
    }

    public static OrderEntityResponse convert(OrderEntity object) {
        return new OrderEntityResponse(object, true, true, true);
    }

    public static List<OrderEntityResponse> convert(List<OrderEntity> objects) {
        return objects.stream()
                .map((object)-> new OrderEntityResponse(object, true, true, true))
                .collect(Collectors.toList());
    }
}
