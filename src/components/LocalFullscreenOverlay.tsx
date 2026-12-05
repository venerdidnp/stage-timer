import type { RefObject } from 'react';
import type { DisplayPayload } from '../types';
import { CloseIcon } from './icons';
import { ProjectorStage } from './stage/ProjectorStage';

interface LocalFullscreenOverlayProps {
  visible: boolean;
  payload: DisplayPayload;
  containerRef: RefObject<HTMLDivElement | null>;
  onExit: () => void;
}

export function LocalFullscreenOverlay({
  visible,
  payload,
  containerRef,
  onExit,
}: LocalFullscreenOverlayProps) {
  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[9999] bg-black items-center justify-center ${
        visible ? 'flex' : 'hidden'
      }`}
    >
      {visible ? <ProjectorStage payload={payload} fill /> : null}
      <button
        type="button"
        onClick={onExit}
        className="fixed top-4 right-4 z-[10000] px-4 py-2 rounded-xl bg-black/55 hover:bg-black/80 text-white text-xs font-bold backdrop-blur-md border border-white/20 transition-opacity duration-300 flex items-center gap-2"
      >
        <CloseIcon className="w-4 h-4" />
        <span>Keluar Layar Penuh (ESC)</span>
      </button>
    </div>
  );
}
