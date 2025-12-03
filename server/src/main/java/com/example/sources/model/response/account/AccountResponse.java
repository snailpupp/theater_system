package com.example.sources.model.response.account;

import com.example.sources.domain.entities.Account;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class AccountResponse {
    private Long id;
    private String username;
    private String role;
    private Boolean isActive;

    public AccountResponse(Account object){

        this.id = object.getId();
        this.username = object.getUsername();
        this.role = object.getRole().toString();
        this.isActive = object.isActive();
    }

    public static AccountResponse convert(Account object) {
        return new AccountResponse(object);
    }

    public static List<AccountResponse> convert(List<Account> objects) {
        return objects.stream()
                .map(AccountResponse::new)
                .collect(Collectors.toList());
    }
}
