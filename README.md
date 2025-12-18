🎥 Clueso.io – Session Recording & Replay System

This project is a simplified Clueso-like session recording and replay system built as part of an assignment.
It demonstrates real-time session playback, user action visualization, and audio transcription, using WebSockets for live data streaming.

🚀 Features Implemented

✅ Video playback streamed from backend
✅ WebSocket-based real-time communication
✅ Live user action events (CLICK / SCROLL / INPUT)
✅ Visual event overlay (spotlight + highlight + ripple)
✅ User Actions panel (chronological actions list)
✅ Audio playback with transcription panel
✅ Backend–Frontend fully connected
✅ Clean modular architecture

🧱 Tech Stack
Frontend

Next.js (App Router)

React + TypeScript

Tailwind CSS

Native WebSocket API

Backend

Spring Boot 3

WebSocket (TextWebSocketHandler)

REST APIs

H2 Database (in-memory)

Maven

🏗️ Architecture Overview
Frontend (Next.js)
 ├── WebSocket Client
 ├── Video Player
 ├── Event Overlay
 ├── User Actions Panel
 └── Transcript Panel
        ↓
WebSocket Connection (ws://localhost:8080/ws/recording/{sessionId})
        ↓
Backend (Spring Boot)
 ├── WebSocket Handler
 ├── Session Controller
 ├── Event Controller
 ├── Insight Controller
 └── Static Video Resource (sample.mp4)

🔄 WebSocket Event Flow

Client connects to:

ws://localhost:8080/ws/recording/{sessionId}


Backend sends:

video event → starts video playback

instruction events → CLICK / SCROLL actions with bounding box

Frontend:

Plays video

Displays live overlays on video

Updates User Actions panel in real time

▶️ How to Run the Project
🔹 Backend (Spring Boot)
cd src/backend
mvn spring-boot:run


Backend runs on:

http://localhost:8080


WebSocket endpoint:

ws://localhost:8080/ws/recording/{sessionId}

🔹 Frontend (Next.js)
cd src/frontend
npm install
npm run dev


Frontend runs on:

http://localhost:3000


Open demo session:

http://localhost:3000/recording/1

🧪 Demo Data

Sample video is placed in:

backend/src/main/resources/static/sample.mp4


Backend sends a timed CLICK event after ~3 seconds with:

Bounding box

Viewport dimensions

This enables accurate overlay rendering.

🖼️ What You Should See

✔ Video starts playing
✔ After ~3 seconds:

Dark spotlight overlay appears

Blue click highlight with ripple

“CLICK Login Button” label
✔ User Actions panel updates
✔ Audio transcription visible

📸 Screenshots (to be added)

Backend running logs

Frontend video playback

Event overlay highlight

User Actions panel

(Screenshots can be added here if required for submission)

✅ Checklist
Requirement	Status
Video playback	✅
WebSocket integration	✅
Real-time events	✅
Event overlay	✅
User action list	✅
Audio + transcript	✅
Backend + Frontend integration	✅
👨‍💻 Author

Divyanshu Tiwari
GitHub: Divyanshutiwari102

🏁 Final Note

This project focuses on clarity, correctness, and real-time interaction, closely aligned with how session replay tools like Clueso work internally.
