package com.vibeshift.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "vibes")
public class Vibe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name; // e.g., "Gym Rat"

    private String description; // e.g., "A 30-day challenge to build a consistent workout habit."

    private String category; // e.g., "Fitness", "Mindfulness", "Productivity"
}