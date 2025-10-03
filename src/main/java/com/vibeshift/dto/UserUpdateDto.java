package com.vibeshift.dto;

// A user can now update their username, email, bio, pronouns, and instagramLink
public record UserUpdateDto(String username, String email, String bio, String pronouns, String instagramLink) {
}