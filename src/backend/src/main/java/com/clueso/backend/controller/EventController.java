package com.clueso.backend.controller;

import com.clueso.backend.model.Event;
import com.clueso.backend.service.EventService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/events")
@CrossOrigin
public class EventController {

    private final EventService service;

    public EventController(EventService service) {
        this.service = service;
    }

    @PostMapping
    public Event save(@RequestBody Event event) {
        return service.save(event);
    }


    @GetMapping("/{sessionId}")
    public List<Event> getBySession(@PathVariable("sessionId") Long sessionId) {
        return service.getBySessionId(sessionId);
    }
}
