package com.example.sources.model.request.comment;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Date;

@Data
@AllArgsConstructor
public class CreateCommentRequest {
    private Long orderId;
    private String text;
}
