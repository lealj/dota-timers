import React, { useState, useRef, useEffect } from "react";
import { alarmDefinitions } from "../constants/Alarms";

interface LineTimerProps {
  activeAlarms: Record<string, boolean>;
}

const LineTimer: React.FC<LineTimerProps> = ({ activeAlarms }) => {
  const DURATION = 60 * 60; // 60 minutes
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // seconds
  const [isDragging, setIsDragging] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const toggle = () => setIsPlaying(p => !p);

  // Auto-advance
  useEffect(() => {
    if (isPlaying && !isDragging) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => Math.min(prev + 1, DURATION));
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, isDragging]);

  // Stop dragging when pointer released anywhere
  useEffect(() => {
    const handlePointerUp = () => setIsDragging(false);
    if (isDragging) window.addEventListener("pointerup", handlePointerUp);
    return () => window.removeEventListener("pointerup", handlePointerUp);
  }, [isDragging]);

  const progress = currentTime / DURATION;

  // Trigger alarms
  useEffect(() => {
    alarmDefinitions.forEach(alarm => {
      if (!activeAlarms[alarm.id]) return;
      if (currentTime % alarm.intervalSeconds === alarm.offsetSeconds) {
        const sound = new Audio("/alarmtone6.wav");
        sound.play();
      }
    });
  }, [currentTime, activeAlarms]);

  // Play/pause button component
  const PlayPauseButton: React.FC = () => (
    <button
      onClick={toggle}
      style={{
        margin: 12,
        width: 50,
        height: 50,
        borderRadius: "50%",
        border: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        backgroundColor: "#4caf50",
        padding: 0,
        overflow: "visible",
      }}
    >
      {isPlaying ? (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
          <rect x="6" y="4" width="5" height="16" />
          <rect x="13" y="4" width="5" height="16" />
        </svg>
      ) : (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
          <polygon points="7,4 21,12 7,20" />
        </svg>
      )}
    </button>
  );

  // Progress bar component
  const ProgressBar: React.FC<{ progress: number; onChange: (p: number) => void }> = ({ progress, onChange }) => {
    const barRef = useRef<HTMLDivElement>(null);
    const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

    const pointerToProgress = (clientX: number) => {
      const rect = barRef.current!.getBoundingClientRect();
      return clamp((clientX - rect.left) / rect.width);
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      setIsDragging(true);
      barRef.current?.setPointerCapture(e.pointerId);
      onChange(pointerToProgress(e.clientX));
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      onChange(pointerToProgress(e.clientX));
    };

    return (
      <div
        ref={barRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        style={{
          position: "relative",
          width: "100%",
          height: "100px",
          backgroundColor: "#ddd",
          borderRadius: "4px",
          margin: "20px 0",
          cursor: "pointer",
          userSelect: "none",
          touchAction: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: `${progress * 100}%`,
            backgroundColor: "#4caf50",
            borderRadius: "4px 0 0 4px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${progress * 100}%`,
            width: "5px",
            backgroundColor: "black",
            transform: "translateX(-50%)",
            cursor: "ew-resize",
          }}
        />
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
      <PlayPauseButton />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, marginLeft: 8 }}>
        <ProgressBar progress={progress} onChange={(p) => setCurrentTime(Math.round(p * DURATION))} />
        <div style={{ textAlign: "center", marginTop: 8, fontFamily: "monospace" }}>
          {String(Math.floor(currentTime / 60)).padStart(2, "0")}:
          {String(currentTime % 60).padStart(2, "0")} / 60:00
        </div>
      </div>
    </div>
  );
};

export default LineTimer;