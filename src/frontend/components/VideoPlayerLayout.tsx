'use client';

import { useRef, useState, useEffect } from 'react';
import { AudioData, VideoData, Instruction } from '@/hooks/useWebSocketConnection';
import Timeline from './Timeline';
import TranscriptPanel from './TranscriptPanel';
import ExportButton from './ExportButton';
import EventOverlay from './EventOverlay';
import InstructionPanel from './InstructionPanel';

interface VideoPlayerLayoutProps {
  audioData: AudioData | null;
  videoData: VideoData | null;
  instructions: Instruction[];
  sessionId: string;
  connectionState: string;
}

export default function VideoPlayerLayout({
  audioData,
  videoData,
  instructions,
  sessionId,
  connectionState
}: VideoPlayerLayoutProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  // ✅ VIDEO SIZE STATE (CRITICAL FIX)
  const [videoSize, setVideoSize] = useState({ width: 0, height: 0 });

  const TRIM_START = 1;
  const TRIM_END = 1;

  // ---------------------------
  // Load media sources
  // ---------------------------
  useEffect(() => {
    if (videoRef.current && videoData) {
      videoRef.current.src = videoData.url;
    }
    if (audioRef.current && audioData) {
      audioRef.current.src = audioData.url;
    }
  }, [videoData, audioData]);

  // ---------------------------
  // Metadata + video size
  // ---------------------------
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(Math.max(0, video.duration - TRIM_START - TRIM_END));
      video.currentTime = TRIM_START;
      if (audioRef.current) audioRef.current.currentTime = TRIM_START;

      setVideoSize({
        width: video.offsetWidth,
        height: video.offsetHeight
      });
    };

    const handleResize = () => {
      setVideoSize({
        width: video.offsetWidth,
        height: video.offsetHeight
      });
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    window.addEventListener('resize', handleResize);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // ---------------------------
  // Time tracking
  // ---------------------------
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const rawTime = video.currentTime;

      if (rawTime >= video.duration - TRIM_END) {
        video.pause();
        if (audioRef.current) audioRef.current.pause();
        setIsPlaying(false);
        video.currentTime = TRIM_START;
        if (audioRef.current) audioRef.current.currentTime = TRIM_START;
        setCurrentTime(0);
        return;
      }

      setCurrentTime(Math.max(0, rawTime - TRIM_START));
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, []);

  // ---------------------------
  // Play / Pause
  // ---------------------------
  const togglePlayPause = () => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video || !audio) return;

    if (isPlaying) {
      video.pause();
      audio.pause();
    } else {
      video.play().catch(() => {});
      audio.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (time: number) => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video || !audio) return;

    video.currentTime = time + TRIM_START;
    audio.currentTime = time + TRIM_START;
    setCurrentTime(time);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume || 0.5;
    } else {
      audioRef.current.volume = 0;
    }
    setIsMuted(!isMuted);
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--color-bg-primary)]">
      {/* HEADER */}
      <header className="h-16 px-6 flex items-center justify-between bg-[var(--color-bg-secondary)] border-b">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold gradient-text">Clueso Player</h1>

          <div className={`px-3 py-1.5 rounded-full text-xs font-medium ${
            connectionState === 'connected'
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}>
            {connectionState === 'connected' ? 'Live' : 'Disconnected'}
          </div>

          <code className="hidden md:block text-xs">{sessionId}</code>
        </div>

        <ExportButton audioData={audioData} videoData={videoData} sessionId={sessionId} />
      </header>

      {/* CONTENT */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 relative bg-black flex items-center justify-center">
          {videoData ? (
            <>
              <video
                ref={videoRef}
                className="max-w-full max-h-full object-contain"
                onClick={togglePlayPause}
              />

              {/* ✅ EVENT OVERLAY — NOW GUARANTEED */}
              {videoSize.width > 0 && videoSize.height > 0 && instructions.length > 0 && (
                <EventOverlay
                  currentTime={currentTime}
                  events={instructions}
                  videoWidth={videoSize.width}
                  videoHeight={videoSize.height}
                  originalViewport={
                    videoData.metadata?.viewport || { width: 1920, height: 1080 }
                  }
                />
              )}

              {!isPlaying && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                  onClick={togglePlayPause}
                >
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                    ▶
                  </div>
                </div>
              )}

              <audio ref={audioRef} />
            </>
          ) : (
            <p className="text-gray-400">Waiting for video...</p>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="w-96 flex flex-col border-l">
          <InstructionPanel instructions={instructions} />
          <TranscriptPanel audioData={audioData} currentTime={currentTime} onSeek={handleSeek} />
        </div>
      </div>

      <Timeline
        currentTime={currentTime}
        duration={duration}
        events={instructions}
        onSeek={handleSeek}
        isPlaying={isPlaying}
      />
    </div>
  );
}
