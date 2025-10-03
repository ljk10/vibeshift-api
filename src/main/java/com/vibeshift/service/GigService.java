package com.vibeshift.service;

import com.vibeshift.model.Gig;
import com.vibeshift.model.User;
import com.vibeshift.repository.GigRepository;
import com.vibeshift.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
public class GigService {

    @Autowired
    private GigRepository gigRepository;

    // We need the UserRepository to update the user's points
    @Autowired
    private UserRepository userRepository;

    public List<Gig> findGigsByVibe(Long vibeId) {
        return gigRepository.findByVibeId(vibeId);
    }

    // --- NEW METHOD ---
    public User completeGig(Long gigId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Gig gig = gigRepository.findById(gigId)
                .orElseThrow(() -> new RuntimeException("Gig not found"));

        // Security Check: Make sure the gig belongs to the user's current vibe
        if (user.getCurrentVibe() == null || !Objects.equals(gig.getVibe().getId(), user.getCurrentVibe().getId())) {
            throw new IllegalStateException("This gig is not part of your current vibe.");
        }

        // Update the user's points and save
        int newGup = user.getGup() + gig.getPoints();
        user.setGup(newGup);
        return userRepository.save(user);
    }
}