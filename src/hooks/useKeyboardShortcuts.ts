import { useEffect } from 'react';

interface KeyboardShortcutOptions {
  isLocalFullscreen: boolean;
  onExitFullscreen: () => void;
  onToggle: () => void;
  onReset: () => void;
  onToggleBlackout: () => void;
  onEnterFullscreen: () => void;
  onAdjust: (deltaSeconds: number) => void;
}

export function useKeyboardShortcuts({
  isLocalFullscreen,
  onExitFullscreen,
  onToggle,
  onReset,
  onToggleBlackout,
  onEnterFullscreen,
  onAdjust,
}: KeyboardShortcutOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isLocalFullscreen) {
        onExitFullscreen();
        return;
      }

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase() ?? '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) return;

      if (event.code === 'Space') {
        event.preventDefault();
        onToggle();
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        onReset();
      } else if (event.key === 'b' || event.key === 'B') {
        event.preventDefault();
        onToggleBlackout();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        onEnterFullscreen();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        onAdjust(60);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        onAdjust(-60);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [
    isLocalFullscreen,
    onAdjust,
    onEnterFullscreen,
    onExitFullscreen,
    onReset,
    onToggle,
    onToggleBlackout,
  ]);
}
