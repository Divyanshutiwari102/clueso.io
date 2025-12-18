package com.clueso.backend.repository;

import com.clueso.backend.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    // Fetch events safely using sessionId (NO entity passing)
    List<Event> findBySessionId(Long sessionId);
}
