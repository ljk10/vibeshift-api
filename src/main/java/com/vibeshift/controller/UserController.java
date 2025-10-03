package com.vibeshift.controller;

import com.vibeshift.dto.UserUpdateDto;
import com.vibeshift.model.User;
import com.vibeshift.repository.UserRepository;
import com.vibeshift.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserService userService;

    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(user);
    }

    @PutMapping("/me")
    public ResponseEntity<User> updateUser(@RequestBody UserUpdateDto userUpdateDto, Authentication authentication) {
        String username = authentication.getName();
        User updatedUser = userService.updateUser(username, userUpdateDto);
        return ResponseEntity.ok(updatedUser);
    }

    @PostMapping("/me/picture")
    public ResponseEntity<User> uploadProfilePicture(@RequestParam("file") MultipartFile file, Authentication authentication) {
        String username = authentication.getName();
        User updatedUser = userService.updateProfilePicture(username, file);
        return ResponseEntity.ok(updatedUser);
    }
}