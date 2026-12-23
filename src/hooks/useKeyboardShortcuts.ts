import { useEffect } from 'react';
import { PRESET_MINUTES } from '../constants';

interface KeyboardShortcutOptions {
  isLocalFullscreen: boolean;
  isBlackout: boolean;
  onExitFullscreen: () => void;
  onToggle: () => void;
  onReset: () => void;
  onToggleBlackout: () => void;
  onEnterFullscreen: () => void;
  onAdjust: (deltaSeconds: number) => void;
  onSelectPreset: (minutes: number) => void;
}

export function useKeyboardShortcuts({
  isLocalFullscreen,
  isBlackout,
  onExitFullscreen,
  onToggle,
  onReset,
  onToggleBlackout,
  onEnterFullscreen,
  onAdjust,
  onSelectPreset,
}: KeyboardShortcutOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isLocalFullscreen) {
          onExitFullscreen();
          return;
        }
        if (isBlackout) {
          onToggleBlackout();
          return;
        }
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;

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
      } else if (/^[1-9]$/.test(event.key)) {
        const presetMinutes = PRESET_MINUTES[Number(event.key) - 1];
        if (presetMinutes !== undefined) {
          event.preventDefault();
          onSelectPreset(presetMinutes);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [
    isBlackout,
    isLocalFullscreen,
    onAdjust,
    onEnterFullscreen,
    onExitFullscreen,
    onReset,
    onSelectPreset,
    onToggle,
    onToggleBlackout,
  ]);
}
