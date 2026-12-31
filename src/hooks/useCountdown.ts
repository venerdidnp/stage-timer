import { useCallback, useEffect, useRef, useState } from 'react';

interface UseCountdownOptions {
  initialSeconds: number;
  onFinish?: () => void;
}

export interface CountdownController {
  initialSeconds: number;
  remainingMs: number;
  isRunning: boolean;
  isFinished: boolean;
  isPaused: boolean;
  toggle: () => void;
  reset: () => void;
  adjustSeconds: (deltaSeconds: number) => void;
  setPresetMinutes: (minutes: number) => void;
  applyManualTime: (hours: number, minutes: number, seconds: number) => void;
}

export function useCountdown({ initialSeconds: initial, onFinish }: UseCountdownOptions): CountdownController {
  const [initialSeconds, setInitialSeconds] = useState(initial);
  const [remainingMs, setRemainingMs] = useState(initial * 1000);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const endTimestampRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastRenderedSecondRef = useRef(-1);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      const endTimestamp = endTimestampRef.current;
      if (endTimestamp === null) return;

      const diff = endTimestamp - Date.now();
      if (diff <= 0) {
        setRemainingMs(0);
        setIsRunning(false);
        setIsFinished(true);
        setHasStarted(false);
        onFinishRef.current?.();
        return;
      }

      const currentSecond = Math.ceil(diff / 1000);
      if (currentSecond !== lastRenderedSecondRef.current) {
        lastRenderedSecondRef.current = currentSecond;
        setRemainingMs(diff);
      }

      animationFrameRef.current = requestAnimationFrame(tick);
    };

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [isRunning]);

  const toggle = useCallback(() => {
    if (isRunning) {
      const endTimestamp = endTimestampRef.current;
      endTimestampRef.current = null;
      setIsRunning(false);
      setRemainingMs(endTimestamp === null ? 0 : Math.max(0, endTimestamp - Date.now()));
      return;
    }

    const nextRemainingMs = remainingMs <= 0 ? initialSeconds * 1000 : remainingMs;
    if (nextRemainingMs <= 0) return;

    lastRenderedSecondRef.current = -1;
    setIsFinished(false);
    setHasStarted(true);
    endTimestampRef.current = Date.now() + nextRemainingMs;
    setIsRunning(true);
  }, [initialSeconds, isRunning, remainingMs]);

  const reset = useCallback(() => {
    endTimestampRef.current = null;
    lastRenderedSecondRef.current = -1;
    setIsRunning(false);
    setIsFinished(false);
    setHasStarted(false);
    setRemainingMs(initialSeconds * 1000);
  }, [initialSeconds]);

  const adjustSeconds = useCallback(
    (deltaSeconds: number) => {
      const deltaMs = deltaSeconds * 1000;
      lastRenderedSecondRef.current = -1;

      if (isRunning) {
        const nextEndTimestamp = (endTimestampRef.current ?? Date.now()) + deltaMs;
        endTimestampRef.current = nextEndTimestamp <= Date.now() ? Date.now() : nextEndTimestamp;
        setRemainingMs(Math.max(0, nextEndTimestamp - Date.now()));
        return;
      }

      const nextRemainingMs = Math.max(0, remainingMs + deltaMs);

      if (!hasStarted || isFinished) {
        if (isFinished && deltaMs < 0) return;
        setInitialSeconds(nextRemainingMs / 1000);
        setRemainingMs(nextRemainingMs);
        setIsFinished(false);
        setHasStarted(false);
        return;
      }

      if (nextRemainingMs <= 0) {
        setRemainingMs(0);
        setIsFinished(true);
        setHasStarted(false);
        onFinishRef.current?.();
        return;
      }

      setRemainingMs(nextRemainingMs);
    },
    [hasStarted, isFinished, isRunning, remainingMs],
  );

  const setPresetMinutes = useCallback((minutes: number) => {
    const totalSeconds = minutes * 60;
    endTimestampRef.current = null;
    lastRenderedSecondRef.current = -1;
    setIsRunning(false);
    setIsFinished(false);
    setHasStarted(false);
    setInitialSeconds(totalSeconds);
    setRemainingMs(totalSeconds * 1000);
  }, []);

  const applyManualTime = useCallback((hours: number, minutes: number, seconds: number) => {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    if (totalSeconds <= 0) return;

    endTimestampRef.current = null;
    lastRenderedSecondRef.current = -1;
    setIsRunning(false);
    setIsFinished(false);
    setHasStarted(false);
    setInitialSeconds(totalSeconds);
    setRemainingMs(totalSeconds * 1000);
  }, []);

  const isPaused = !isRunning && !isFinished && hasStarted;

  return {
    initialSeconds,
    remainingMs,
    isRunning,
    isFinished,
    isPaused,
    toggle,
    reset,
    adjustSeconds,
    setPresetMinutes,
    applyManualTime,
  };
}
