package com.example.plusfy.service;

import com.example.plusfy.dto.RecaptchaVerificationResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

@Service
public class RecaptchaService {

    private final RestTemplate restTemplate;

    @Value("${app.auth.recaptcha.secret-key:}")
    private String secretKey;

    @Value("${app.auth.recaptcha.verify-url:https://www.google.com/recaptcha/api/siteverify}")
    private String verifyUrl;

    public RecaptchaService() {
        this.restTemplate = new RestTemplate();
    }

    public boolean verify(String token) {
        if (secretKey == null || secretKey.isBlank()) {
            return false;
        }

        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("secret", secretKey);
        form.add("response", token);

        RecaptchaVerificationResponse response = restTemplate.postForObject(
            verifyUrl,
            form,
            RecaptchaVerificationResponse.class
        );

        return response != null && response.isSuccess();
    }
}