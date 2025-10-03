package com.vibeshift.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "gigs")
public class Gig {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String description; // e.g., "Run for 30 minutes" or "Read one chapter of a book"

    private int points; // Glow Up Points (GUP) awarded for completion

    private String difficulty; // e.g., "Low-key", "Mid", "Max Effort"

    // This creates the relationship: Many Gigs can belong to one Vibe.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vibe_id", nullable = false)
    @JsonIgnore // Prevents infinite loops when converting to JSON
    private Vibe vibe;
}