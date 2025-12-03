package com.example.sources.utils.exception;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AccountBlockedException extends Exception{
    private String message;
    private String key;

    public String getMessage(){
        return "Exception: Account was blocked" + (message.isEmpty() ? "" : " (" + message + ")") + ".";
    }
}
