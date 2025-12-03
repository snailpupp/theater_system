package com.example.sources.utils.exception;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class OrderEntityNotFoundException extends Exception{
    private String message;
    private String key;

    public String getMessage(){
        return "Exception: OrderEntity not found" + (message.isEmpty() ? "" : " (" + message + ")") + ".";
    }
}
