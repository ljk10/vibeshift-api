package com.vibeshift.repository;

import com.vibeshift.model.Vibe;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VibeRepository extends JpaRepository<Vibe, Long> {
}