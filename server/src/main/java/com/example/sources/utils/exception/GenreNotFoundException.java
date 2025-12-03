package com.example.sources.utils.exception;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GenreNotFoundException extends Exception{
    private String message;
    private String key;

    public String getMessage(){
        return "Exception: Genre not found" + (message.isEmpty() ? "" : " (" + message + ")") + ".";
    }
}
