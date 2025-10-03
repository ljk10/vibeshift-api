package com.vibeshift.controller;

import com.vibeshift.model.Gig;
import com.vibeshift.model.User;
import com.vibeshift.service.GigService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class GigController {

    @Autowired
    private GigService gigService;

    @GetMapping("/vibes/{vibeId}/gigs")
    public List<Gig> getGigsForVibe(@PathVariable Long vibeId) {
        return gigService.findGigsByVibe(vibeId);
    }

    // --- NEW ENDPOINT ---
    @PostMapping("/gigs/{gigId}/complete")
    public ResponseEntity<User> completeGig(@PathVariable Long gigId, Authentication authentication) {
        String username = authentication.getName();
        User updatedUser = gigService.completeGig(gigId, username);
        return ResponseEntity.ok(updatedUser);
    }
}