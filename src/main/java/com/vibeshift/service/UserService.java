package com.vibeshift.service;

import com.vibeshift.dto.UserUpdateDto;
import com.vibeshift.model.User;
import com.vibeshift.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FileStorageService fileStorageService;

    @Transactional
    public User updateUser(String currentUsername, UserUpdateDto userUpdateDto) {
        User user = userRepository.findByUsername(currentUsername)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!currentUsername.equals(userUpdateDto.username())) {
            userRepository.findByUsername(userUpdateDto.username()).ifPresent(existingUser -> {
                throw new IllegalStateException("Username already taken.");
            });
            user.setUsername(userUpdateDto.username());
        }

        if (user.getEmail() != null && !user.getEmail().equals(userUpdateDto.email())) {
            userRepository.findByEmail(userUpdateDto.email()).ifPresent(existingUser -> {
                if (!existingUser.getUsername().equals(currentUsername)) {
                     throw new IllegalStateException("Email already in use by another account.");
                }
            });
            user.setEmail(userUpdateDto.email());
        }

        user.setBio(userUpdateDto.bio());
        user.setPronouns(userUpdateDto.pronouns());
        user.setInstagramLink(userUpdateDto.instagramLink());

        return userRepository.save(user);
    }

    @Transactional
    public User updateProfilePicture(String username, MultipartFile file) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String filename = fileStorageService.save(file);
        String fileUrl = "/uploads/" + filename;

        user.setProfilePictureUrl(fileUrl);
        return userRepository.save(user);
    }
}