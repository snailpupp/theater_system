package com.example.sources.repo;

import com.example.sources.domain.entities.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepo extends JpaRepository<Comment, Long> {
    List<Comment> findByOrderEntity_Profile_Account_Id(Long id);
}
