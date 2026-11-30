/**
 * Procedural Web Audio synthesizer inspired by the Swarm Rebuild / CursorSwarm Chrome extension.
 * Produces ultra-soft ASMR mechanical clicks, drag ticks, and pentatonic glass chimes.
 * Completely client-side with zero external audio assets.
 */

const PENTATONIC_HZ = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66, // D6
  1318.51, // E6
];

export class SwarmAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private chimeIndex = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public unlock(): boolean {
    if (typeof window === "undefined") return false;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.085;
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === "suspended") {
        void this.ctx.resume().catch(() => {});
      }

      this.enabled = true;
      return true;
    } catch {
      this.enabled = false;
      return false;
    }
  }

  public setEnabled(next: boolean): boolean {
    if (next) {
      return this.unlock();
    }
    this.enabled = false;
    return false;
  }

  private getReadyNodes(): { ctx: AudioContext; out: GainNode } | null {
    if (!this.enabled || !this.ctx || !this.masterGain) return null;
    if (this.ctx.state !== "running") return null;
    return { ctx: this.ctx, out: this.masterGain };
  }

  /** Crisp soft mouse-down click when a cursor starts dragging a box */
  public playClick(): void {
    const nodes = this.getReadyNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1150, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.028);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  /** Subtle mechanical key tick during headline/text typing */
  public playKeyTick(): void {
    const nodes = this.getReadyNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const jitter = 0.92 + Math.random() * 0.16;

    osc.type = "sine";
    osc.frequency.setValueAtTime(1650 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(620 * jitter, now + 0.018);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.024);
  }

  /** Delicate pentatonic glass chime when a DOM element snaps & locks into place */
  public playLockChime(): void {
    const nodes = this.getReadyNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    const freq = PENTATONIC_HZ[this.chimeIndex % PENTATONIC_HZ.length];
    this.chimeIndex += 1;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = 0.12;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.45, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(out);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.45);
    harmonic.stop(now + 0.45);
  }

  /** Warm ascending triad when the full page finishes rebuilding */
  public playCompleteChord(): void {
    const nodes = this.getReadyNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const base = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5];

    chord.forEach((freq, idx) => {
      const start = base + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.28, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.72);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.76);
    });
  }

  public dispose(): void {
    this.enabled = false;
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
