package com.example.sources.model.response.room;

import com.example.sources.domain.entities.Room;
import com.example.sources.model.response.production_record.ProductionRecordResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.hibernate.Hibernate;

import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class RoomResponse {
    private Long id;
    private String name;
    private Integer capacity;

    private List<ProductionRecordResponse> records;

    public RoomResponse(Room object, boolean initRecords){
        this.id = object.getId();
        this.name = object.getName();
        this.capacity = object.getCapacity();

        if(initRecords){
            Hibernate.initialize(object.getRecords());
            if(object.getRecords() != null)
                this.records = ProductionRecordResponse.convert(object.getRecords(), false, false, false);
        }
    }

    public static RoomResponse convert(Room object, boolean initRecords) {
        return new RoomResponse(object, initRecords);
    }

    public static List<RoomResponse> convert(List<Room> objects, boolean initRecords) {
        return objects.stream()
                .map((object)-> new RoomResponse(object, initRecords))
                .collect(Collectors.toList());
    }

    public static RoomResponse convert(Room object) {
        return new RoomResponse(object, true);
    }

    public static List<RoomResponse> convert(List<Room> objects) {
        return objects.stream()
                .map((object)-> new RoomResponse(object, true))
                .collect(Collectors.toList());
    }
}
