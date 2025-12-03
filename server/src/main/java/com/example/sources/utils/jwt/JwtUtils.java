package com.example.sources.utils.jwt;

import com.example.sources.domain.entities.Account;
import com.example.sources.utils.properties.SecurityProperties;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import java.util.Date;

@Component
public class JwtUtils {
    public String generateJwtToken(Authentication authentication){
        Account account = (Account) authentication.getPrincipal();

        return Jwts.builder().setSubject((account.getUsername())).setIssuedAt(new Date())
                .setExpiration(new Date(new Date().getTime() + Long.parseLong(SecurityProperties.getProperties().getProperty("expiration"))))
                .signWith(SignatureAlgorithm.HS512, SecurityProperties.getProperties().getProperty("secret")).compact();
    }

    public boolean validateJwtToken(String jwt){
        try {
            Jwts.parser().setSigningKey(SecurityProperties.getProperties().getProperty("secret")).parseClaimsJws(jwt);
            return true;
        }
        catch (MalformedJwtException | IllegalArgumentException e){
            System.err.println(e.getMessage());
        }

        return false;
    }

    public String getUsername(String jwt){
        return Jwts.parser().setSigningKey(SecurityProperties.getProperties().getProperty("secret")).parseClaimsJws(jwt).getBody().getSubject();
    }
}
