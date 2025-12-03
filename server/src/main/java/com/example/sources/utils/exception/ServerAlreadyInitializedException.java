package com.example.sources.utils.exception;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ServerAlreadyInitializedException extends Exception{
    public String getMessage(){
        return "Exception: Server already initialized.";
    }

    public String getKey(){
        return "ROLE";
    }
}
