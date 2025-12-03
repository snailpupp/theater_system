package com.example.sources.model.response.comment;

import com.example.sources.domain.entities.Comment;
import com.example.sources.domain.entities.OrderEntity;
import com.example.sources.model.response.order_entity.OrderEntityResponse;
import com.example.sources.model.response.production_record.ProductionRecordResponse;
import com.example.sources.model.response.profile_info.ProfileInfoResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.hibernate.Hibernate;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class CommentResponse {
    private Long id;
    private Date date;
    private String text;

    private OrderEntityResponse order;

    public CommentResponse(Comment object, boolean initOrder){
        this.id = object.getId();
        this.date = object.getDate();
        this.text = object.getText();

        if(initOrder){
            Hibernate.initialize(object.getOrderEntity());
            if(object.getOrderEntity() != null)
                this.order = OrderEntityResponse.convert(object.getOrderEntity(), false, false, false);
        }
    }

    public static CommentResponse convert(Comment object, boolean initOrder) {
        return new CommentResponse(object, initOrder);
    }

    public static List<CommentResponse> convert(List<Comment> objects, boolean initOrder) {
        return objects.stream()
                .map((object)-> new CommentResponse(object, initOrder))
                .collect(Collectors.toList());
    }

    public static CommentResponse convert(Comment object) {
        return new CommentResponse(object, true);
    }

    public static List<CommentResponse> convert(List<Comment> objects) {
        return objects.stream()
                .map((object)-> new CommentResponse(object, true))
                .collect(Collectors.toList());
    }
}
