let sharedContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  const AudioContextClass =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioContextClass) return null;

  if (!sharedContext || sharedContext.state === 'closed') {
    sharedContext = new AudioContextClass();
  }

  if (sharedContext.state === 'suspended') {
    void sharedContext.resume().catch(() => {});
  }

  return sharedContext;
}

export function playEventChime(): void {
  try {
    const context = getAudioContext();
    if (!context) return;

    const now = context.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const startAt = now + index * 0.18;

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, startAt);

      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.28, startAt + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.4);

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + 1.5);
    });
  } catch {
    // Audio can be blocked before the first user interaction; ignore in that case.
  }
}
