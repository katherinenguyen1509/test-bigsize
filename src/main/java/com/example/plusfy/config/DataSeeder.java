package com.example.plusfy.config;

import com.example.plusfy.model.User;
import com.example.plusfy.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(UserRepository repo, BCryptPasswordEncoder encoder) {
        return args -> {
            seedIfNotExist(repo, encoder,
                    "nguyenvana",
                    "Nguyen Van A",
                    "nguyenvana@gmail.com",
                    "0901234567",
                    "USER",
                    "123456"
            );
        };
    }

    private void seedIfNotExist(
            UserRepository repo,
            BCryptPasswordEncoder encoder,
            String username,
            String displayName,
            String email,
            String phone,
            String role,
            String rawPassword
    ) {
        if (repo.findByName(username).isEmpty()) {
            repo.save(User.builder()
                    .name(username)
                    .password(encoder.encode(rawPassword))
                    .phone(phone)
                    .email(email)
                    .role(role)
                    .build());

            System.out.println("✅ Seeded user: " + displayName);
        }
    }
}