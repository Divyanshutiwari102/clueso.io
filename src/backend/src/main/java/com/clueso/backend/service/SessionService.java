package com.clueso.backend.service;

import com.clueso.backend.model.RecordingSession;
import com.clueso.backend.repository.SessionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SessionService {

    private final SessionRepository repository;

    public SessionService(SessionRepository repository) {
        this.repository = repository;
    }

    public List<RecordingSession> getAll() {
        return repository.findAll();
    }

    public RecordingSession getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Session not found"));
    }

    // CREATE SESSION (IMPORTANT)
    public RecordingSession create(RecordingSession session) {
        session.setCreatedAt(LocalDateTime.now());
        return repository.save(session);
    }
}
