package com.vibeshift.controller;

import com.vibeshift.model.User;
import com.vibeshift.model.Vibe;
import com.vibeshift.service.VibeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vibes")
public class VibeController {

    @Autowired
    private VibeService vibeService;

    /**
     * Endpoint to get all available Vibe templates.
     * Accessible by any authenticated user.
     * @return A list of all Vibes.
     */
    @GetMapping
    public List<Vibe> getAllVibes() {
        return vibeService.findAllVibes();
    }

    /**
     * Endpoint for the authenticated user to select their current Vibe.
     * @param vibeId The ID of the Vibe to select, passed in the URL path.
     * @param authentication The Authentication object injected by Spring Security, contains the current user's details.
     * @return The updated User object.
     */
    @PostMapping("/{vibeId}/select")
    public ResponseEntity<User> selectUserVibe(@PathVariable Long vibeId, Authentication authentication) {
        String username = authentication.getName(); // Get username of the logged-in user
        User updatedUser = vibeService.selectVibe(vibeId, username);
        return ResponseEntity.ok(updatedUser);
    }
}