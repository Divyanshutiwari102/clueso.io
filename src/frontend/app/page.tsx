'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import VideoPlayerLayout from "@/components/VideoPlayerLayout";
import { useWebSocketConnection } from "@/hooks/useWebSocketConnection";
import { api } from "@/lib/api";

export default function RecordingPage() {
  const params = useParams();
  const sessionId = params?.sessionId as string;

  const [sessionName, setSessionName] = useState<string>("Loading...");
  const [loading, setLoading] = useState(true);

  const {
    connectionState,
    instructions,
    audioData,
    videoData,
    errors
  } = useWebSocketConnection(sessionId);

  // ✅ FETCH SESSION DETAILS
  useEffect(() => {
    if (!sessionId) return;

    api.getSession(sessionId)
      .then((data) => {
        setSessionName(data.sessionName);
        setLoading(false);
      })
      .catch(() => {
        setSessionName("Session not found");
        setLoading(false);
      });
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* HEADER */}
      <div className="p-4 border-b border-gray-800">
        <h1 className="text-xl font-semibold">
          {loading ? "Loading session..." : sessionName}
        </h1>
        <p className="text-sm text-gray-400">
          Session ID: {sessionId}
        </p>
      </div>

      {/* MAIN PLAYER */}
      <VideoPlayerLayout
        audioData={audioData}
        videoData={videoData}
        instructions={instructions}
        sessionId={sessionId}
        connectionState={connectionState}
      />

      {/* ERROR POPUPS */}
      {errors.length > 0 && (
        <div className="fixed top-4 right-4 space-y-2">
          {errors.map((err, i) => (
            <div key={i} className="bg-red-600 p-3 rounded">
              {err.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
