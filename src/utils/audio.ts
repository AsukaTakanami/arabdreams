class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private tone(freq: number, duration: number, type: OscillatorType, volume: number, delay = 0): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playSelect(): void {
    this.tone(540, 0.06, 'triangle', 0.04);
  }

  public playActionSuccess(): void {
    this.tone(440, 0.09, 'sine', 0.05, 0);
    this.tone(660, 0.14, 'sine', 0.05, 0.07);
  }

  public playCovert(): void {
    this.tone(220, 0.08, 'sawtooth', 0.035, 0);
    this.tone(185, 0.14, 'triangle', 0.04, 0.07);
  }

  public playTurnAdvance(): void {
    this.tone(330, 0.07, 'square', 0.025, 0);
    this.tone(392, 0.07, 'square', 0.025, 0.07);
    this.tone(523, 0.12, 'triangle', 0.04, 0.14);
  }

  public playDefconWarning(): void {
    this.tone(310, 0.16, 'sawtooth', 0.05, 0);
    this.tone(260, 0.22, 'sawtooth', 0.05, 0.18);
  }

  public playVictory(): void {
    this.tone(392, 0.12, 'triangle', 0.06, 0);
    this.tone(493.88, 0.12, 'triangle', 0.06, 0.11);
    this.tone(587.33, 0.14, 'triangle', 0.06, 0.22);
    this.tone(783.99, 0.35, 'sine', 0.07, 0.34);
  }

  public playDefeat(): void {
    this.tone(293.66, 0.18, 'sawtooth', 0.045, 0);
    this.tone(261.63, 0.18, 'sawtooth', 0.045, 0.19);
    this.tone(220, 0.38, 'sawtooth', 0.05, 0.38);
  }
}

export const soundEngine = new SoundEngine();
