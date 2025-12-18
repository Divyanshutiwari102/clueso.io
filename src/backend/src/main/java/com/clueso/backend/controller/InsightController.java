package com.clueso.backend.controller;

import com.clueso.backend.model.Event;
import com.clueso.backend.repository.EventRepository;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/insights")
@CrossOrigin
public class InsightController {

    private final EventRepository eventRepository;

    public InsightController(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }


    @GetMapping("/{sessionId}")
    public Map<String, Object> getInsights(@PathVariable("sessionId") Long sessionId) {

        List<Event> events = eventRepository.findBySessionId(sessionId);

        long clickCount = events.stream()
                .filter(e -> "CLICK".equalsIgnoreCase(e.getType()))
                .count();

        long scrollCount = events.stream()
                .filter(e -> "SCROLL".equalsIgnoreCase(e.getType()))
                .count();

        Map<String, Object> insights = new HashMap<>();
        insights.put("totalEvents", events.size());
        insights.put("clicks", clickCount);
        insights.put("scrolls", scrollCount);

        return insights;
    }
}
