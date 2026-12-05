import { useCallback, useEffect, useRef, useState } from 'react';
import { CHANNEL_NAME, PROJECTOR_HASH } from '../constants';
import type { DisplayPayload, SyncMessage } from '../types';

export interface ProjectorConnection {
  connected: boolean;
  popupBlocked: boolean;
  openProjector: () => void;
  dismissPopupBlocked: () => void;
}

export function useProjectorConnection(payload: DisplayPayload): ProjectorConnection {
  const [connected, setConnected] = useState(false);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const projectorWindowRef = useRef<Window | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const payloadRef = useRef(payload);

  useEffect(() => {
    payloadRef.current = payload;
  }, [payload]);

  useEffect(() => {
    let channel: BroadcastChannel | null = null;

    try {
      if ('BroadcastChannel' in window) {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.onmessage = (event: MessageEvent<SyncMessage>) => {
          if (event.data?.type === 'REQUEST_SYNC') {
            channel?.postMessage({ type: 'SYNC_COUNTDOWN', payload: payloadRef.current });
          }
        };
        channelRef.current = channel;
      }
    } catch {
      channelRef.current = null;
    }

    const handleWindowMessage = (event: MessageEvent<SyncMessage>) => {
      if (event.data?.type !== 'REQUEST_SYNC') return;

      const projectorWindow = projectorWindowRef.current;
      if (projectorWindow && !projectorWindow.closed) {
        projectorWindow.postMessage({ type: 'SYNC_COUNTDOWN', payload: payloadRef.current }, '*');
      }
    };

    window.addEventListener('message', handleWindowMessage);

    return () => {
      window.removeEventListener('message', handleWindowMessage);
      channel?.close();
      channelRef.current = null;
    };
  }, []);

  useEffect(() => {
    channelRef.current?.postMessage({ type: 'SYNC_COUNTDOWN', payload });

    const projectorWindow = projectorWindowRef.current;
    if (projectorWindow && !projectorWindow.closed) {
      projectorWindow.postMessage({ type: 'SYNC_COUNTDOWN', payload }, '*');
    }
  }, [payload]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const projectorWindow = projectorWindowRef.current;
      if (!projectorWindow) {
        setConnected(false);
        return;
      }

      if (projectorWindow.closed) {
        projectorWindowRef.current = null;
        setConnected(false);
        return;
      }

      setConnected(true);
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const openProjector = useCallback(() => {
    const existingWindow = projectorWindowRef.current;
    if (existingWindow && !existingWindow.closed) {
      existingWindow.focus();
      existingWindow.postMessage({ type: 'SYNC_COUNTDOWN', payload: payloadRef.current }, '*');
      return;
    }

    const url = new URL(window.location.href);
    url.hash = PROJECTOR_HASH;

    const projectorWindow = window.open(
      url.toString(),
      'ProjectorCountdownWindow',
      'width=1280,height=720,menubar=no,toolbar=no,location=no,status=no',
    );

    if (!projectorWindow) {
      setPopupBlocked(true);
      return;
    }

    projectorWindowRef.current = projectorWindow;
    setPopupBlocked(false);
    setConnected(true);

    const sendInitialPayload = () => {
      try {
        projectorWindow.postMessage({ type: 'SYNC_COUNTDOWN', payload: payloadRef.current }, '*');
      } catch {
        // The projector window may already be closed.
      }
    };

    projectorWindow.addEventListener('load', sendInitialPayload);
    window.setTimeout(sendInitialPayload, 400);
    channelRef.current?.postMessage({ type: 'SYNC_COUNTDOWN', payload: payloadRef.current });
  }, []);

  const dismissPopupBlocked = useCallback(() => setPopupBlocked(false), []);

  return { connected, popupBlocked, openProjector, dismissPopupBlocked };
}
