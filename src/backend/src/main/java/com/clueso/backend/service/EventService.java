package com.clueso.backend.service;

import com.clueso.backend.model.Event;
import com.clueso.backend.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {

    private final EventRepository repository;

    public EventService(EventRepository repository) {
        this.repository = repository;
    }

    public Event save(Event event) {
        return repository.save(event);
    }

    // SAFE method (no Hibernate serialization issue)
    public List<Event> getBySessionId(Long sessionId) {
        return repository.findBySessionId(sessionId);
    }
}
