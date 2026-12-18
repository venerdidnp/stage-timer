import { useEffect } from 'react';

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
}

interface WakeLockNavigator {
  wakeLock?: {
    request: (type: 'screen') => Promise<WakeLockSentinelLike>;
  };
}

export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    let sentinel: WakeLockSentinelLike | null = null;

    const requestLock = async () => {
      if (cancelled || document.visibilityState !== 'visible') return;

      const wakeLock = (navigator as unknown as WakeLockNavigator).wakeLock;
      if (!wakeLock) return;

      try {
        const lock = await wakeLock.request('screen');
        if (cancelled) {
          void lock.release().catch(() => {});
          return;
        }
        sentinel = lock;
      } catch {
        // Wake Lock can be rejected by browser policy or battery saver.
      }
    };

    void requestLock();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && (!sentinel || sentinel.released)) {
        void requestLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (sentinel && !sentinel.released) {
        void sentinel.release().catch(() => {});
      }
      sentinel = null;
    };
  }, [active]);
}
