package com.vibeshift.controller;

import com.vibeshift.dto.JwtResponse;
import com.vibeshift.dto.LoginRequest;
import com.vibeshift.model.User;
import com.vibeshift.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        try {
            User registeredUser = authService.registerUser(user);
            return new ResponseEntity<>(registeredUser, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    // NEWLY ADDED ENDPOINT
   @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
    try {
        JwtResponse jwtResponse = authService.login(loginRequest);
        // On success, return 200 OK with the token
        return ResponseEntity.ok(jwtResponse);
    } catch (BadCredentialsException e) {
        // On failure, return 401 Unauthorized with the error message
        return new ResponseEntity<>("Invalid username or password", HttpStatus.UNAUTHORIZED);
    
}
}
}
