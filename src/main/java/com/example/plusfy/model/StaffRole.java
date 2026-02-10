package com.example.plusfy.model;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

public enum StaffRole {
    ADMIN,
    STAFF;
    public SimpleGrantedAuthority toAuthority() {
        return new SimpleGrantedAuthority("ROLE_" + this.name());
    }
}
