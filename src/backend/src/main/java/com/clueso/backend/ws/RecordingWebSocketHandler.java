package com.clueso.backend.ws;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.*;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.util.concurrent.ConcurrentHashMap;

@Component
public class RecordingWebSocketHandler extends TextWebSocketHandler {

    private static final ConcurrentHashMap<String, WebSocketSession> sessions =
            new ConcurrentHashMap<>();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        String path = session.getUri().getPath(); // /ws/recording/1
        String sessionId = path.substring(path.lastIndexOf("/") + 1);

        sessions.put(sessionId, session);
        System.out.println("🟢 WebSocket connected for session " + sessionId);

        // 1️⃣ Send VIDEO event
        sendVideoEvent(session);

        // 2️⃣ Send CLICK instruction after delay
        sendTestInstruction(session);
    }

    private void sendVideoEvent(WebSocketSession session) {
        try {
            String payload =
                    "{"
                            + "\"type\":\"video\","
                            + "\"filename\":\"sample.mp4\","
                            + "\"path\":\"/sample.mp4\","
                            + "\"metadata\":{"
                            + "\"viewport\":{"
                            + "\"width\":1920,"
                            + "\"height\":1080"
                            + "}"
                            + "}"
                            + "}";

            session.sendMessage(new TextMessage(payload));
            System.out.println("🎥 Sent VIDEO event: sample.mp4");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private void sendTestInstruction(WebSocketSession session) {
        new Thread(() -> {
            try {
                Thread.sleep(3000); // wait 3s

                String payload =
                        "{"
                                + "\"type\":\"CLICK\","
                                + "\"timestamp\":" + System.currentTimeMillis() + ","
                                + "\"target\":{"
                                + "\"text\":\"Login Button\","
                                + "\"bbox\":{"
                                + "\"x\":600,"
                                + "\"y\":400,"
                                + "\"width\":180,"
                                + "\"height\":60"
                                + "}"
                                + "}"
                                + "}";

                session.sendMessage(new TextMessage(payload));
                System.out.println("📤 Sent CLICK instruction event");

            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();
    }
}
