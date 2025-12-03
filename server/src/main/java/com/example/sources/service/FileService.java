package com.example.sources.service;

import com.example.sources.utils.exception.SavedFileNotFoundException;
import com.example.sources.utils.properties.FileProperties;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;

import java.io.*;
import java.nio.file.Paths;
import java.util.Objects;
import java.util.UUID;

@Service
public class FileService {
    public Resource get(String filename) throws IOException, SavedFileNotFoundException {
        Resource resource = new UrlResource(Paths.get(FileProperties.getProperties().getProperty("container") + filename).toUri());

        if (!resource.exists() && !resource.isReadable())
            throw new SavedFileNotFoundException("filename = " + filename, "FILENAME");

        return resource;
    }

    public String saveFile(MultipartFile file) throws IOException {
        String extension = Objects.requireNonNull(file.getOriginalFilename()).substring(file.getOriginalFilename().lastIndexOf('.'));
        String filename = UUID.randomUUID() + extension;
        String filePath = FileProperties.getProperties().getProperty("container") + filename;
        try (FileOutputStream fos = new FileOutputStream(filePath)) {
            fos.write(file.getBytes());
        }
        return filename;
    }

    public void delete(String filename){
        File file = new File(FileProperties.getProperties().getProperty("container") + filename);
        if (file.exists() && !file.delete())
            System.err.println("Error of deleting file (filename = " + filename + ")");
    }

    public Boolean isExists(String filename){
        return new File(FileProperties.getProperties().getProperty("container") + filename).exists();
    }
}
