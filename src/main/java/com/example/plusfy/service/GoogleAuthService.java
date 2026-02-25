package com.example.plusfy.service;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.Optional;

@Service
public class GoogleAuthService {

    @Value("${app.auth.google-client-id}")
    private String clientId;

    public Optional<GoogleIdToken.Payload> verify(String credential) {
        if (credential == null || credential.isBlank()) {
            return Optional.empty();
        }

        try {
            GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(
                    new NetHttpTransport(),
                    GsonFactory.getDefaultInstance()
            )
            .setAudience(Collections.singletonList(clientId))
            .build();

            GoogleIdToken idToken = verifier.verify(credential);

            return idToken != null
                    ? Optional.of(idToken.getPayload())
                    : Optional.empty();

        } catch (Exception e) {
            return Optional.empty();
        }
    }
}
