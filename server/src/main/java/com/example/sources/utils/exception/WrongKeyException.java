package com.example.sources.utils.exception;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class WrongKeyException extends Exception{
    private String message;
    private String key;

    public String getMessage(){
        return "Exception: Wrong key" + (message.isEmpty() ? "" : " (" + message + ")") + ".";
    }
}
