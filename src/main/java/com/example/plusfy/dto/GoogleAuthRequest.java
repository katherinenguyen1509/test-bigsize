package com.example.plusfy.dto;

import lombok.Data;

@Data
public class GoogleAuthRequest {
    private String credential;

    public String getCredential() {
        return credential;
    }

    public void setCredential(String credential) {
        this.credential = credential;
    }
}