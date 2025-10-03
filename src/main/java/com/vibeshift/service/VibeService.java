package com.vibeshift.service;

import com.vibeshift.model.User;
import com.vibeshift.model.Vibe;
import com.vibeshift.repository.UserRepository;
import com.vibeshift.repository.VibeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VibeService {

    @Autowired
    private VibeRepository vibeRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Finds all available Vibe templates.
     * @return A list of all Vibes.
     */
    public List<Vibe> findAllVibes() {
        return vibeRepository.findAll();
    }

    /**
     * Sets the current Vibe for a given user.
     * @param vibeId The ID of the Vibe to select.
     * @param username The username of the currently authenticated user.
     * @return The updated User object.
     */
    public User selectVibe(Long vibeId, String username) {
        // Find the user and the vibe from the database
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Vibe vibe = vibeRepository.findById(vibeId)
                .orElseThrow(() -> new RuntimeException("Vibe not found"));

        // Set the user's current vibe and save the change
        user.setCurrentVibe(vibe);
        return userRepository.save(user);
    }
}