package com.clueso.backend.service;

import com.clueso.backend.model.Event;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InsightService {

    public String generateInsight(List<Event> events) {
        if (events.isEmpty()) {
            return "No activity recorded in this session.";
        }

        return "Session has " + events.size() +
                " events. Most user actions involve navigation and interaction.";
    }
}
