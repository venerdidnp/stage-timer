import { useCallback, useEffect, useState } from 'react';
import { CHANNEL_NAME, INITIAL_PAYLOAD } from '../constants';
import type { DisplayPayload, SyncMessage } from '../types';
import { ProjectorStage } from './stage/ProjectorStage';

export function ProjectorView() {
  const [payload, setPayload] = useState<DisplayPayload>(INITIAL_PAYLOAD);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let channel: BroadcastChannel | null = null;
    let receivedPayload = false;

    const applyMessage = (data: unknown) => {
      if (!data || typeof data !== 'object') return;

      const message = data as SyncMessage;
      if (message.type === 'SYNC_COUNTDOWN' && message.payload) {
        receivedPayload = true;
        setPayload(message.payload);
      }
    };

    try {
      if ('BroadcastChannel' in window) {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.onmessage = (event) => applyMessage(event.data);
      }
    } catch {
      channel = null;
    }

    const handleWindowMessage = (event: MessageEvent) => applyMessage(event.data);
    window.addEventListener('message', handleWindowMessage);

    const requestSync = () => {
      channel?.postMessage({ type: 'REQUEST_SYNC' } satisfies SyncMessage);
      try {
        window.opener?.postMessage({ type: 'REQUEST_SYNC' } satisfies SyncMessage, '*');
      } catch {
        // Ignore cross-origin restrictions.
      }
    };

    requestSync();
    const intervalId = window.setInterval(() => {
      if (!receivedPayload) requestSync();
    }, 1000);

    return () => {
      window.removeEventListener('message', handleWindowMessage);
      channel?.close();
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen().catch(() => {});
    } else {
      void document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'f' || event.key === 'F') toggleFullscreen();
    };
    const handleDoubleClick = () => toggleFullscreen();

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('dblclick', handleDoubleClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('dblclick', handleDoubleClick);
    };
  }, [toggleFullscreen]);

  useEffect(() => {
    let idleTimer: number | undefined;

    const resetIdle = () => {
      setIdle(false);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIdle(true), 2000);
    };

    document.addEventListener('mousemove', resetIdle);
    resetIdle();

    return () => {
      document.removeEventListener('mousemove', resetIdle);
      window.clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div className={`h-screen w-screen overflow-hidden bg-white ${idle ? 'cursor-none' : ''}`}>
      <ProjectorStage payload={payload} fill />
      <button
        type="button"
        onClick={toggleFullscreen}
        className={`fixed top-4 right-4 z-[999] px-4 py-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-900/85 text-white border border-white/20 text-[13px] font-bold backdrop-blur-md transition-opacity duration-300 ${
          idle ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {isFullscreen ? 'Keluar Layar Penuh (F)' : 'Layar Penuh (F)'}
      </button>
    </div>
  );
}
