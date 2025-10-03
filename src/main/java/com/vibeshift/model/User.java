package com.vibeshift.model;

import jakarta.persistence.*; // Make sure this is imported
import lombok.Data;

@Data
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(columnDefinition = "integer default 0")
    private Integer gup = 0;

    @Column(columnDefinition = "integer default 1")
    private Integer level = 1;
    

  @Column(length = 500) // Allow for a longer text block
    private String bio;

    private String pronouns;
    private String instagramLink;
    private String profilePictureUrl; // For when we add image uploads

    @ManyToOne
    @JoinColumn(name = "current_vibe_id", nullable = true)
    private Vibe currentVibe;
}