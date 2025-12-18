package com.clueso.backend.repository;

import com.clueso.backend.model.RecordingSession;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionRepository extends JpaRepository<RecordingSession, Long> {
}
