package com.example.plusfy.controller;

import com.example.plusfy.common.ApiResponse;
import com.example.plusfy.common.ErrorCode;
import com.example.plusfy.dto.AuthRequest;
import com.example.plusfy.dto.AuthResponse;
import com.example.plusfy.dto.CustomerRegisterRequest;
import com.example.plusfy.model.Customer;
import com.example.plusfy.security.JwtTokenProvider;
import com.example.plusfy.security.UserPrincipal;
import com.example.plusfy.service.CustomerService;
import com.example.plusfy.service.StaffService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.plusfy.service.GoogleAuthService;
import com.example.plusfy.dto.GoogleAuthRequest;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final CustomerService customerService;
    private final StaffService staffService;
    private final JwtTokenProvider jwtTokenProvider;
    private final GoogleAuthService googleAuthService;

    public AuthController(
    AuthenticationManager authenticationManager,
    CustomerService customerService,
    StaffService staffService,
    JwtTokenProvider jwtTokenProvider,
    GoogleAuthService googleAuthService
) {
    this.authenticationManager = authenticationManager;
    this.customerService = customerService;
    this.staffService = staffService;
    this.jwtTokenProvider = jwtTokenProvider;
    this.googleAuthService = googleAuthService;
}

    @PostMapping("/customer/register")
    public ResponseEntity<ApiResponse> registerCustomer(@RequestBody CustomerRegisterRequest request) {
        try {
            Customer customer = customerService.register(request);
            return ResponseEntity.ok(
                    new ApiResponse(
                            ErrorCode.SUCCESS.name(),
                            "Customer register successfully!",
                            null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    new ApiResponse(
                            ErrorCode.BAD_REQUEST.name(),
                            e.getMessage(),
                            null));
        }
    }

    @PostMapping("/customer/login")
    public ResponseEntity<ApiResponse> loginCustomer(@RequestBody AuthRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()));

            UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();

            if (!"CUSTOMER".equals(principal.getUserType())) {
                return ResponseEntity.badRequest().body(
                        new ApiResponse(
                                ErrorCode.UNAUTHORIZED.name(),
                                "Invalid credentials for customer login",
                                null));
            }

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtTokenProvider.generateToken(authentication);

            return ResponseEntity.ok(
                    new ApiResponse(
                            ErrorCode.SUCCESS.name(),
                            "Loggin successfully",
                            new AuthResponse(jwt, "CUSTOMER")));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    new ApiResponse(
                            ErrorCode.UNAUTHORIZED.name(),
                            "Invalid email or password",
                            null));
        }
    }

    @PostMapping("/staff/login")
    public ResponseEntity<ApiResponse> loginStaff(@RequestBody AuthRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()));

            UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();

            if (!"STAFF".equals(principal.getUserType())) {
                return ResponseEntity.badRequest().body(
                        new ApiResponse(
                                ErrorCode.UNAUTHORIZED.name(),
                                "Invalid credentials for staff login",
                                null));
            }

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtTokenProvider.generateToken(authentication);

            return ResponseEntity.ok(
                    new ApiResponse(
                            ErrorCode.SUCCESS.name(),
                            "Staff login successfully!",
                            new AuthResponse(jwt, "STAFF", principal.getRole())));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    new ApiResponse(
                            ErrorCode.UNAUTHORIZED.name(),
                            "Invalid email or password",
                            null));
        }
    }
    @PostMapping("/customer/google")
public ResponseEntity<ApiResponse> loginCustomerWithGoogle(
        @RequestBody GoogleAuthRequest request) {

    try {

        GoogleIdToken.Payload payload = googleAuthService
                .verify(request.getCredential())
                .orElseThrow(() -> new RuntimeException("Invalid Google token"));

        String email = payload.getEmail();
        String name = payload.get("name") != null
                ? payload.get("name").toString()
                : email;

        // Tạo hoặc lấy customer từ DB
        Customer customer = customerService
                .findOrCreateGoogleCustomer(email, name);

        Authentication authentication = new UsernamePasswordAuthenticationToken(
                customer.getEmail(),
                null
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtTokenProvider.generateToken(authentication);

        return ResponseEntity.ok(
                new ApiResponse(
                        ErrorCode.SUCCESS.name(),
                        "Google login successfully",
                        new AuthResponse(jwt, "CUSTOMER")
                )
        );

    } catch (Exception e) {
        return ResponseEntity.badRequest().body(
                new ApiResponse(
                        ErrorCode.UNAUTHORIZED.name(),
                        e.getMessage(),
                        null
                )
        );
    }
}
}
