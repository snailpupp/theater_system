package com.example.sources.service;

import com.example.sources.domain.entities.Comment;
import com.example.sources.model.request.comment.CreateCommentRequest;
import com.example.sources.model.request.comment.UpdateCommentRequest;
import com.example.sources.repo.CommentRepo;
import com.example.sources.utils.exception.CommentNotFoundException;
import com.example.sources.utils.exception.OrderEntityNotFoundException;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service
public class CommentService {
    private final CommentRepo entityRepo;
    private final OrderEntityService orderEntityService;

    public CommentService(CommentRepo entityRepo, @Lazy OrderEntityService orderEntityService) {
        this.entityRepo = entityRepo;
        this.orderEntityService = orderEntityService;
    }

    public Comment create(CreateCommentRequest request) throws OrderEntityNotFoundException {
        Comment object = Comment.builder()
                .date(new Date())
                .text(request.getText())
                .orderEntity(orderEntityService.findById(request.getOrderId()))
                .build();

        return entityRepo.save(object);
    }

    public List<Comment> findAll(){
        return entityRepo.findAll();
    }

    public List<Comment> findByAccountId(Long id){
        return entityRepo.findByOrderEntity_Profile_Account_Id(id);
    }

    public Comment findById(Long id) throws CommentNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new CommentNotFoundException("id = " + id, "ID"));
    }

    public Comment update(UpdateCommentRequest request) throws CommentNotFoundException {
        Comment object = this.findById(request.getId());

        object.setText(request.getText());

        return entityRepo.save(object);
    }

    public void delete(Long id) throws CommentNotFoundException {
        Comment object = this.findById(id);

        entityRepo.delete(object);
    }
}
