package com.vibeshift.service;

import com.vibeshift.dto.JwtResponse;
import com.vibeshift.dto.LoginRequest;
import com.vibeshift.model.User;
import com.vibeshift.repository.UserRepository;
import com.vibeshift.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // NEWLY INJECTED DEPENDENCIES
    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    public User registerUser(User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent() ||
            userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Error: Username or Email is already taken!");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        
        return userRepository.save(user);
    }

    // NEWLY ADDED METHOD
    public JwtResponse login(LoginRequest loginRequest) {
        // This is the standard Spring Security way to authenticate
       // After (no warning)
authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(loginRequest.username(), loginRequest.password())
);

        // If authentication is successful, generate a token
        String token = jwtUtil.generateToken(loginRequest.username());

        // Return the token in our response object
        return new JwtResponse(token);
    }
}