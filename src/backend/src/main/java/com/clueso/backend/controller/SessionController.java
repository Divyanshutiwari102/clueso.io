package com.clueso.backend.controller;

import com.clueso.backend.model.RecordingSession;
import com.clueso.backend.service.SessionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sessions")
@CrossOrigin
public class SessionController {

    private final SessionService service;

    // Constructor Injection (REQUIRED)
    public SessionController(SessionService service) {
        this.service = service;
    }

    // GET all sessions
    @GetMapping
    public List<RecordingSession> getAllSessions() {
        return service.getAll();
    }

    // GET session by ID (FIXED)
    @GetMapping("/{id}")
    public RecordingSession getSession(@PathVariable("id") Long id) {
        return service.getById(id);
    }
    @PostMapping
    public RecordingSession createSession(@RequestBody RecordingSession session) {
        return service.create(session);
    }

}
