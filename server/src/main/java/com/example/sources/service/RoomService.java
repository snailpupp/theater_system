package com.example.sources.service;

import com.example.sources.domain.entities.Room;
import com.example.sources.model.request.room.CreateRoomRequest;
import com.example.sources.model.request.room.UpdateRoomRequest;
import com.example.sources.repo.RoomRepo;
import com.example.sources.utils.exception.RoomNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {
    private final RoomRepo entityRepo;

    public RoomService(RoomRepo entityRepo) {
        this.entityRepo = entityRepo;
    }

    public Room create(CreateRoomRequest request){
        Room object = Room.builder()
                .name(request.getName())
                .capacity(request.getCapacity())
                .build();

        return entityRepo.save(object);
    }

    public List<Room> findAll(){
        return entityRepo.findAll();
    }

    public Room findById(Long id) throws RoomNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new RoomNotFoundException("id = " + id, "ID"));
    }

    public Room update(UpdateRoomRequest request) throws RoomNotFoundException {
        Room object = this.findById(request.getId());

        object.setName(request.getName());
        object.setCapacity(request.getCapacity());

        return entityRepo.save(object);
    }

    public void delete(Long id) throws RoomNotFoundException {
        Room object = this.findById(id);

        entityRepo.delete(object);
    }
}
