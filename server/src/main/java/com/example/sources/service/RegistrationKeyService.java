package com.example.sources.service;

import com.example.sources.domain.entities.Account;
import com.example.sources.domain.entities.RegistrationKey;
import com.example.sources.domain.enums.Role;
import com.example.sources.model.request.registration_key.CreateRegistrationKeyRequest;
import com.example.sources.repo.RegistrationKeyRepo;
import com.example.sources.utils.exception.AccountAlreadyExistsException;
import com.example.sources.utils.exception.AccountNotFoundException;
import com.example.sources.utils.exception.WrongKeyException;
import lombok.AllArgsConstructor;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Random;

@Service
public class RegistrationKeyService {
    private final RegistrationKeyRepo entityRepo;

    private final AccountService accountService;
    private final MailService mailService;

    public RegistrationKeyService(RegistrationKeyRepo entityRepo, @Lazy AccountService accountService, MailService mailService) {
        this.entityRepo = entityRepo;
        this.accountService = accountService;
        this.mailService = mailService;
    }

    private String getKey(){
        Random random = new Random((new Date().getTime()));
        String str = "";
        for(int i=0; i<16; ++i){
            str += (char)(Math.abs(random.nextInt()%26) + (random.nextInt()%2==0?  + 'a' : 'A'));

        }

        return str;
    }

    public String generateKey(String username, Role role){
        RegistrationKey key = entityRepo.findByUsername(username);
        if(key == null)
            key = RegistrationKey.builder()
                    .username(username)
                    .build();

        key.setRole(role);
        key.setKey(getKey());

        entityRepo.save(key);

        return key.getKey();
    }

    public RegistrationKey matchKey(String username, String key) throws WrongKeyException {
        RegistrationKey registrationKey = entityRepo.findByUsernameAndKey(username, key);
        if(registrationKey == null)
            throw new WrongKeyException("key = " + key, "KEY");

        return registrationKey;
    }

    public void clearKeys(String username){
        RegistrationKey key = entityRepo.findByUsername(username);
        entityRepo.delete(key);
    }

    public RegistrationKey create(CreateRegistrationKeyRequest request) throws AccountAlreadyExistsException {
        try {
            Account account = accountService.findByUsername(request.getUsername());
            throw new AccountAlreadyExistsException("username = account.getUsername()", "USERNAME");
        } catch (AccountNotFoundException e) {
            String key = generateKey(request.getUsername(), Role.valueOf(request.getRole()));

            String title = "Ваш код регистрации аккаунта сотрудника.";
            String text = "Ваш код регистрации аккаунта сотрудника: " + key + "\n";
            text += "Никому не сообщайте и не передавайте данный код во избежание кражи ваших личных данных!";

            mailService.send(title, text, request.getUsername());
        }

        return entityRepo.findByUsername(request.getUsername());
    }

    public List<RegistrationKey> readByRole(String role){
        return entityRepo.findByRole(Role.valueOf(role));
    }
}
