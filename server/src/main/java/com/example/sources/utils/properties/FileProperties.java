package com.example.sources.utils.properties;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Properties;

public class FileProperties {
    private static final String filename = "src/main/resources/file.properties";
    private static Properties properties = null;
    private static void initialize(){
        properties = new Properties();

        try {
            properties.load(Files.newInputStream(Paths.get(filename)));

        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    public static Properties getProperties(){
        if(properties == null)
            initialize();

        return properties;
    }
}
