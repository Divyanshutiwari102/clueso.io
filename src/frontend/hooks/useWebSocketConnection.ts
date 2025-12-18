'use client';

import { useEffect, useRef, useState } from 'react';

const BACKEND_HTTP_URL =
process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

export interface Instruction {
type: string;
target?: any;
timestamp: number; // seconds relative to video start
metadata?: any;
}

export interface VideoData {
filename: string;
url: string;
metadata?: any;
receivedAt: Date;
}

export interface AudioData {
filename: string;
url: string;
text?: string;
receivedAt: Date;
}

export interface ErrorEvent {
message: string;
timestamp: Date;
}

export const useWebSocketConnection = (sessionId: string | null) => {
const [connectionState, setConnectionState] =
useState<'connected' | 'disconnected'>('disconnected');

const [videoData, setVideoData] = useState<VideoData | null>(null);
const [audioData, setAudioData] = useState<AudioData | null>(null);
const [instructions, setInstructions] = useState<Instruction[]>([]);
const [errors, setErrors] = useState<ErrorEvent[]>([]);

// ✅ Persist socket & video start time
const socketRef = useRef<WebSocket | null>(null);
const videoStartRef = useRef<number | null>(null);

useEffect(() => {
    if (!sessionId) return;

    // ✅ Prevent duplicate connections
    if (socketRef.current) {
      console.log('⚠️ WebSocket already connected');
      return;
    }

    const ws = new WebSocket(`ws://localhost:8080/ws/recording/${sessionId}`);
    socketRef.current = ws;

    ws.onopen = () => {
      console.log('✅ WebSocket connected');
      setConnectionState('connected');
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case 'video':
          if (!videoStartRef.current) {
            videoStartRef.current = Date.now();
          }
          setVideoData({
            filename: data.filename,
            url: `${BACKEND_HTTP_URL}${data.path}`,
            metadata: data.metadata,
            receivedAt: new Date(),
          });
          break;

        case 'audio':
          setAudioData({
            filename: data.filename,
            url: `${BACKEND_HTTP_URL}${data.path}`,
            text: data.text,
            receivedAt: new Date(),
          });
          break;

        case 'instruction':
        case 'CLICK':
        case 'SCROLL':
        case 'INPUT':
          if (!videoStartRef.current) return;

          setInstructions((prev) => [
            ...prev,
            {
              ...data,
              timestamp:
                (data.timestamp - videoStartRef.current) / 1000,
            },
          ]);
          break;

        case 'error':
          setErrors((prev) => [
            ...prev,
            { message: data.message, timestamp: new Date() },
          ]);
          break;
      }
    };

    ws.onclose = () => {
      console.log('🔌 WebSocket closed');
      socketRef.current = null;
      setConnectionState('disconnected');
    };

    ws.onerror = () => {
      setErrors((prev) => [
        ...prev,
        { message: 'WebSocket error', timestamp: new Date() },
      ]);
    };

    return () => {
      ws.close();
      socketRef.current = null;
    };
  }, [sessionId]);

  return {
    connectionState,
    videoData,
    audioData,
    instructions,
    errors,
  };
};
