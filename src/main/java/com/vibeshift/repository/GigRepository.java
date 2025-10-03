package com.vibeshift.repository;

import com.vibeshift.model.Gig;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GigRepository extends JpaRepository<Gig, Long> {

    /**
     * Spring Data JPA automatically creates this query for us
     * based on the method name. It finds all Gig entities
     * where the 'vibe' field's 'id' matches the given vibeId.
     */
    List<Gig> findByVibeId(Long vibeId);
}