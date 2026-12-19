// Web Audio API synthesizer for celestial launcher ambience & JRPG menu SFX.
// Zero external audio files required; respects browser autoplay restrictions cleanly.

class LauncherAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;

  private bgmTimer: number | null = null;
  private stepIndex = 0;
  private bgmRunning = false;
  private desiredBgmPlaying = false;
  private sfxEnabled = true;

  // Gentle D-minor / F-major celestial piano progression (frequencies in Hz)
  private readonly melodyPattern: (number | null)[] = [
    587.33, // D5
    659.25, // E5
    698.46, // F5
    880.0,  // A5
    783.99, // G5
    698.46, // F5
    659.25, // E5
    523.25, // C5
    440.0,  // A4
    523.25, // C5
    587.33, // D5
    698.46, // F5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    440.0,  // A4
  ];

  private readonly bassPadPattern: number[] = [
    146.83, // D3
    130.81, // C3
    116.54, // Bb2
    130.81, // C3
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = 0.0001;
      this.bgmGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.55;
      this.sfxGain.connect(this.masterGain);

      // Subtle atmospheric shimmer echo for the piano & pad
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.36;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.32;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 1800;

      this.delayNode.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(this.delayNode);
      wetFilter.connect(this.bgmGain);
    }

    return this.ctx;
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    if (this.desiredBgmPlaying && !this.bgmRunning) {
      this.startBgmLoop();
    }
    return ctx.state === 'running';
  }

  public isRunning(): boolean {
    return this.ctx?.state === 'running' && this.bgmRunning;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public setLauncherBgm(shouldPlay: boolean): void {
    this.desiredBgmPlaying = shouldPlay;
    if (shouldPlay) {
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'running') {
        this.startBgmLoop();
      }
    } else {
      this.stopBgmLoop();
    }
  }

  private startBgmLoop(): void {
    if (!this.ctx || !this.bgmGain || this.bgmRunning) return;
    this.bgmRunning = true;
    const now = this.ctx.currentTime;
    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setValueAtTime(Math.max(0.0001, this.bgmGain.gain.value), now);
    this.bgmGain.gain.exponentialRampToValueAtTime(0.24, now + 1.1);

    const tickMs = 680;
    const scheduleStep = () => {
      if (!this.bgmRunning || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime + 0.03;
      const noteFreq = this.melodyPattern[this.stepIndex % this.melodyPattern.length];
      if (noteFreq) {
        this.triggerPianoNote(noteFreq, t, 1.35, 0.16);
      }
      if (this.stepIndex % 4 === 0) {
        const bassIndex = Math.floor(this.stepIndex / 4) % this.bassPadPattern.length;
        const bassFreq = this.bassPadPattern[bassIndex];
        this.triggerPadChord(bassFreq, t, 2.75, 0.095);
      }
      this.stepIndex += 1;
    };

    scheduleStep();
    this.bgmTimer = window.setInterval(scheduleStep, tickMs);
  }

  private stopBgmLoop(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.bgmRunning = false;
    if (this.ctx && this.bgmGain) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(Math.max(0.0001, this.bgmGain.gain.value), now);
      this.bgmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  private triggerPianoNote(freq: number, startTime: number, duration: number, peak: number): void {
    if (!this.ctx || !this.bgmGain || !this.delayNode) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, startTime);
    filter.frequency.exponentialRampToValueAtTime(620, startTime + duration);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.18;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(this.bgmGain);
    env.connect(this.delayNode);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  private triggerPadChord(rootFreq: number, startTime: number, duration: number, peak: number): void {
    if (!this.ctx || !this.bgmGain) return;
    const ratios = [1, 1.5, 2]; // Root, Fifth, Octave
    ratios.forEach((ratio, idx) => {
      if (!this.ctx || !this.bgmGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(rootFreq * ratio, startTime);

      filter.type = 'lowpass';
      filter.frequency.value = 640;

      const notePeak = peak / (idx + 1.2);
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(notePeak, startTime + 0.65);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.bgmGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    });
  }

  public playSelect(): void {
    if (!this.sfxEnabled) return;
    void this.unlock().then((ok) => {
      if (!ok || !this.ctx || !this.sfxGain) return;
      const t = this.ctx.currentTime;
      this.playTone(987.77, t, 0.075, 0.14, 'sine'); // B5
      this.playTone(1318.51, t + 0.035, 0.09, 0.1, 'triangle'); // E6
    });
  }

  public playConfirm(): void {
    if (!this.sfxEnabled) return;
    void this.unlock().then((ok) => {
      if (!ok || !this.ctx || !this.sfxGain) return;
      const t = this.ctx.currentTime;
      this.playTone(587.33, t, 0.09, 0.15, 'triangle'); // D5
      this.playTone(880.0, t + 0.055, 0.12, 0.16, 'sine'); // A5
      this.playTone(1174.66, t + 0.11, 0.2, 0.13, 'sine'); // D6
    });
  }

  public playBack(): void {
    if (!this.sfxEnabled) return;
    void this.unlock().then((ok) => {
      if (!ok || !this.ctx || !this.sfxGain) return;
      const t = this.ctx.currentTime;
      this.playTone(659.25, t, 0.08, 0.12, 'sine'); // E5
      this.playTone(440.0, t + 0.05, 0.12, 0.11, 'triangle'); // A4
    });
  }

  public playToggle(): void {
    if (!this.sfxEnabled) return;
    void this.unlock().then((ok) => {
      if (!ok || !this.ctx || !this.sfxGain) return;
      const t = this.ctx.currentTime;
      this.playTone(740.0, t, 0.055, 0.11, 'sine');
    });
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    peak: number,
    type: OscillatorType
  ): void {
    if (!this.ctx || !this.sfxGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}

export const launcherAudio = new LauncherAudioEngine();
