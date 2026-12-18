import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BASE_DOCUMENT_TITLE, DEFAULT_SETTINGS, INITIAL_SECONDS } from './constants';
import { playEventChime } from './lib/chime';
import { clearSettings, loadDurationSeconds, loadSettings, saveDurationSeconds, saveSettings } from './lib/storage';
import { computeDisplayPayload, formatDocumentTitle } from './lib/time';
import { useCountdown } from './hooks/useCountdown';
import { useProjectorConnection } from './hooks/useProjectorConnection';
import { useWakeLock } from './hooks/useWakeLock';
import { Header } from './components/Header';
import { PopupBlockedBanner } from './components/PopupBlockedBanner';
import { PreviewCard } from './components/PreviewCard';
import { TimerControls } from './components/TimerControls';
import { SettingsPanel } from './components/settings/SettingsPanel';
import { LocalFullscreenOverlay } from './components/LocalFullscreenOverlay';
import type { CountdownSettings } from './types';

export default function App() {
  const [settings, setSettings] = useState<CountdownSettings>(() => loadSettings());
  const [initialDuration] = useState(() => loadDurationSeconds(INITIAL_SECONDS));
  const [isLocalFullscreen, setIsLocalFullscreen] = useState(false);
  const [isBlackout, setIsBlackout] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleFinish = useCallback(() => {
    if (settings.audioChime) playEventChime();
  }, [settings.audioChime]);

  const countdown = useCountdown({ initialSeconds: initialDuration, onFinish: handleFinish });
  useWakeLock(countdown.isRunning);

  const isPaused =
    !countdown.isRunning &&
    !countdown.isFinished &&
    countdown.remainingMs > 0 &&
    countdown.remainingMs < countdown.initialSeconds * 1000;

  const payload = useMemo(
    () => computeDisplayPayload(countdown.remainingMs, countdown.isFinished, settings, isBlackout, isPaused),
    [countdown.remainingMs, countdown.isFinished, settings, isBlackout, isPaused],
  );

  const { connected, popupBlocked, openProjector, dismissPopupBlocked } = useProjectorConnection(payload);

  const updateSettings = useCallback((patch: Partial<CountdownSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    clearSettings();
    setSettings({ ...DEFAULT_SETTINGS });
  }, []);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveDurationSeconds(countdown.initialSeconds);
  }, [countdown.initialSeconds]);

  useEffect(() => {
    const hasProgress = countdown.remainingMs < countdown.initialSeconds * 1000 && countdown.remainingMs > 0;
    document.title = formatDocumentTitle(payload.text, {
      isRunning: countdown.isRunning,
      isFinished: countdown.isFinished,
      hasProgress,
    });
  }, [countdown.initialSeconds, countdown.isFinished, countdown.isRunning, countdown.remainingMs, payload.text]);

  useEffect(() => {
    return () => {
      document.title = BASE_DOCUMENT_TITLE;
    };
  }, []);

  const toggleBlackout = useCallback(() => {
    setIsBlackout((current) => !current);
  }, []);

  const enterLocalFullscreen = useCallback(() => {
    setIsLocalFullscreen(true);
  }, []);

  const exitLocalFullscreen = useCallback(() => {
    setIsLocalFullscreen(false);
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!isLocalFullscreen) return;

    const overlay = overlayRef.current;
    if (overlay?.requestFullscreen) {
      void overlay.requestFullscreen().catch(() => {});
    }
  }, [isLocalFullscreen]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) setIsLocalFullscreen(false);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isLocalFullscreen) {
        exitLocalFullscreen();
        return;
      }

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase() ?? '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) return;

      if (event.code === 'Space') {
        event.preventDefault();
        countdown.toggle();
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        countdown.reset();
      } else if (event.key === 'b' || event.key === 'B') {
        event.preventDefault();
        toggleBlackout();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        enterLocalFullscreen();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        countdown.adjustSeconds(60);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        countdown.adjustSeconds(-60);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [
    countdown.adjustSeconds,
    countdown.reset,
    countdown.toggle,
    enterLocalFullscreen,
    exitLocalFullscreen,
    isLocalFullscreen,
    toggleBlackout,
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        projectorConnected={connected}
        isBlackout={isBlackout}
        onToggleBlackout={toggleBlackout}
        onOpenProjector={openProjector}
        onEnterFullscreen={enterLocalFullscreen}
      />

      <PopupBlockedBanner
        visible={popupBlocked}
        onRetry={openProjector}
        onUseFullscreen={enterLocalFullscreen}
        onDismiss={dismissPopupBlocked}
      />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 flex flex-col gap-5">
          <PreviewCard
            payload={payload}
            initialSeconds={countdown.initialSeconds}
            remainingMs={countdown.remainingMs}
            isRunning={countdown.isRunning}
            isFinished={countdown.isFinished}
          />
          <TimerControls
            initialSeconds={countdown.initialSeconds}
            remainingMs={countdown.remainingMs}
            isRunning={countdown.isRunning}
            onToggle={countdown.toggle}
            onReset={countdown.reset}
            onAdjust={countdown.adjustSeconds}
            onSetPreset={countdown.setPresetMinutes}
            onApplyManual={countdown.applyManualTime}
          />
        </section>

        <SettingsPanel settings={settings} onChange={updateSettings} onReset={resetSettings} />
      </main>

      <LocalFullscreenOverlay
        visible={isLocalFullscreen}
        payload={payload}
        containerRef={overlayRef}
        onExit={exitLocalFullscreen}
      />
    </div>
  );
}
