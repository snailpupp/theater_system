package com.example.sources.service;

import com.example.sources.domain.entities.Account;
import com.example.sources.domain.entities.ProfileInfo;
import com.example.sources.domain.entities.RegistrationKey;
import com.example.sources.domain.enums.Role;
import com.example.sources.model.request.authorization.*;
import com.example.sources.repo.AccountRepo;
import com.example.sources.utils.exception.*;
import com.example.sources.utils.jwt.JwtInfo;
import com.example.sources.utils.jwt.JwtUtils;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccountService {
    private final AccountRepo entityRepo;

    private final RegistrationKeyService registrationKeyService;
    private final ProfileInfoService profileInfoService;
    private final MailService mailService;

    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AccountService(AccountRepo entityRepo, @Lazy RegistrationKeyService registrationKeyService, @Lazy ProfileInfoService profileInfoService, MailService mailService, AuthenticationManager authenticationManager, PasswordEncoder passwordEncoder, JwtUtils jwtUtils) {
        this.entityRepo = entityRepo;
        this.registrationKeyService = registrationKeyService;
        this.profileInfoService = profileInfoService;
        this.mailService = mailService;
        this.authenticationManager = authenticationManager;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    public Account create(SignUpRequest request){
        Account account = Account.builder()
                .username(request.getUsername())
                .password(request.getPassword())
                .role(Role.valueOf("ADMIN"))
                .active(true)
                .build();

        return entityRepo.save(account);
    }

    public Account findById(Long id) throws AccountNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new AccountNotFoundException("id = " + id, "ID"));
    }

    public Account findByUsername(String username) throws AccountNotFoundException {
        return entityRepo.findByUsername(username).orElseThrow(() -> new AccountNotFoundException("username = " + username, "USERNAME"));
    }

    public List<Account> findByRole(Role role) {
        return entityRepo.findByRole(role);
    }

    public void changeActive(Long id) throws AccountNotFoundException {
        Account account = this.findById(id);

        account.setActive(!account.isActive());

        entityRepo.save(account);
    }

    public void changePassword(ChangePasswordRequest request, Account account) throws WrongPasswordException {
        if(!passwordEncoder.matches(request.getOldPassword(), account.getPassword()))
            throw new WrongPasswordException();

        account.setPassword(passwordEncoder.encode(request.getNewPassword()));
        entityRepo.save(account);
    }

    public void delete(Long id){
        entityRepo.deleteById(id);
    }

    public JwtInfo signIn(SignInRequest request) throws AccountNotFoundException, AccountBlockedException, WrongPasswordException {
        Account account = this.findByUsername(request.getUsername());

        if(!account.isActive()){
            throw new AccountBlockedException("", "ACTIVE");
        }

        try{
            Authentication authentication = authenticationManager
                    .authenticate(new UsernamePasswordAuthenticationToken(
                            request.getUsername(),
                            request.getPassword()));

            SecurityContextHolder.getContext().setAuthentication(authentication);
            return new JwtInfo(account, jwtUtils.generateJwtToken(authentication));
        } catch (BadCredentialsException e){
            throw new WrongPasswordException();
        }
    }

    public void signUp(SignUpRequest request) throws AccountAlreadyExistsException {
        try {
            Account account = this.findByUsername(request.getUsername());
            throw new AccountAlreadyExistsException("username = " + request.getUsername(), "USERNAME");
        } catch (AccountNotFoundException e) {
            String key = registrationKeyService.generateKey(request.getUsername(), Role.USER);

            String title = "Ваш код регистрации.";
            String text = "Ваш код регистрации: " + key + "\n";
            text += "Никому не сообщайте и не передавайте данный код во избежание кражи ваших личных данных!";

            mailService.send(title, text, request.getUsername());
        }
    }

    public JwtInfo checkKey(CheckKeyRequest request) throws AccountAlreadyExistsException, WrongKeyException {
        try {
            this.findByUsername(request.getUsername());
            throw new AccountAlreadyExistsException("username = " + request.getUsername(), "USERNAME");
        } catch (AccountNotFoundException e) {
            RegistrationKey registrationKey = registrationKeyService.matchKey(request.getUsername(), request.getRegistrationKey());

            Account account = Account.builder()
                    .username(request.getUsername())
                    .password(passwordEncoder.encode(request.getPassword()))
                    .active(true)
                    .role(registrationKey.getRole())
                    .build();

            account = entityRepo.save(account);

            profileInfoService.create(account);

            registrationKeyService.clearKeys(account.getUsername());

            try {
                return this.signIn(new SignInRequest(account.getUsername(), request.getPassword()));
            } catch (AccountNotFoundException ex) {
                System.err.println(ex.getMessage());
            } catch (AccountBlockedException ex) {
                System.err.println(ex.getMessage());
            } catch (WrongPasswordException ex) {
                System.err.println(ex.getMessage());
            }

            return null;
        }
    }

    public void init(InitRequest request) throws ServerAlreadyInitializedException {
        List<Account> accounts = entityRepo.findByRole(Role.ADMIN);
        if(!accounts.isEmpty()){
            throw new ServerAlreadyInitializedException();
        }

        Account newAccount = Account.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .active(true)
                .role(Role.ADMIN)
                .build();

        entityRepo.save(newAccount);
    }
}
