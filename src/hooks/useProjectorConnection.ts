import { useCallback, useEffect, useRef, useState } from 'react';
import { CHANNEL_NAME, PROJECTOR_HASH } from '../constants';
import { isSyncMessage } from '../lib/sync';
import type { DisplayPayload } from '../types';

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
  const lastHeartbeatAtRef = useRef(0);

  useEffect(() => {
    payloadRef.current = payload;
  }, [payload]);

  useEffect(() => {
    let channel: BroadcastChannel | null = null;

    const handleSyncMessage = (rawMessage: unknown, replyViaWindow: boolean) => {
      if (!isSyncMessage(rawMessage)) return;
      const message = rawMessage;

      if (message.type === 'REQUEST_SYNC') {
        lastHeartbeatAtRef.current = Date.now();
        setConnected(true);
        channel?.postMessage({ type: 'SYNC_COUNTDOWN', payload: payloadRef.current });

        if (replyViaWindow) {
          const projectorWindow = projectorWindowRef.current;
          if (projectorWindow && !projectorWindow.closed) {
            projectorWindow.postMessage({ type: 'SYNC_COUNTDOWN', payload: payloadRef.current }, '*');
          }
        }
        return;
      }

      if (message.type === 'PROJECTOR_HEARTBEAT') {
        lastHeartbeatAtRef.current = Date.now();
        setConnected(true);
        return;
      }

      if (message.type === 'PROJECTOR_CLOSED') {
        lastHeartbeatAtRef.current = 0;
        const projectorWindow = projectorWindowRef.current;
        if (!projectorWindow || projectorWindow.closed) {
          projectorWindowRef.current = null;
          setConnected(false);
        }
      }
    };

    try {
      if ('BroadcastChannel' in window) {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.onmessage = (event: MessageEvent<unknown>) => {
          handleSyncMessage(event.data, false);
        };
        channelRef.current = channel;
      }
    } catch {
      channelRef.current = null;
    }

    const handleWindowMessage = (event: MessageEvent<unknown>) => {
      handleSyncMessage(event.data, true);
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
      if (projectorWindow?.closed) {
        projectorWindowRef.current = null;
      }

      const hasOpenPopup = Boolean(projectorWindowRef.current && !projectorWindowRef.current.closed);
      const hasRecentHeartbeat = Date.now() - lastHeartbeatAtRef.current < 4500;
      setConnected(hasOpenPopup || hasRecentHeartbeat);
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
