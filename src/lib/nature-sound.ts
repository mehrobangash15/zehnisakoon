// Nature sounds generated live in the browser with the Web Audio API.
// No audio files: nothing to license, nothing to download, works offline.

export type SoundKind = 'rain' | 'river' | 'wind' | 'birds';

function noiseBuffer(ctx: AudioContext, color: 'white' | 'pink' | 'brown') {
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (color === 'white') d[i] = w * 0.5;
    else if (color === 'pink') {
      b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11;
    } else {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    }
  }
  return buf;
}

export class NatureSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private timers: ReturnType<typeof setTimeout>[] = [];

  start(kind: SoundKind, volume = 0.6) {
    this.stop();
    const ctx = (this.ctx ||= new AudioContext());
    ctx.resume();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 1.5);
    master.connect(ctx.destination);
    this.master = master;

    const loop = (color: 'white' | 'pink' | 'brown') => {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer(ctx, color);
      src.loop = true;
      src.start();
      this.nodes.push(src);
      return src;
    };
    const lfo = (rate: number, depth: number, target: AudioParam) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = rate; g.gain.value = depth;
      o.connect(g).connect(target); o.start();
      this.nodes.push(o, g);
    };

    if (kind === 'rain') {
      const src = loop('pink');
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 500;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
      src.connect(hp).connect(lp).connect(master);
      this.nodes.push(hp, lp);
    } else if (kind === 'river') {
      const src = loop('brown');
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
      const g = ctx.createGain(); g.gain.value = 0.8;
      src.connect(lp).connect(g).connect(master);
      lfo(0.13, 0.15, g.gain);
      lfo(0.07, 200, lp.frequency);
      this.nodes.push(lp, g);
    } else if (kind === 'wind') {
      const src = loop('white');
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = 0.8;
      const g = ctx.createGain(); g.gain.value = 0.5;
      src.connect(bp).connect(g).connect(master);
      lfo(0.09, 300, bp.frequency);
      lfo(0.05, 0.3, g.gain);
      this.nodes.push(bp, g);
    } else if (kind === 'birds') {
      // a soft breeze underneath, plus occasional chirps
      const src = loop('brown');
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400;
      const g = ctx.createGain(); g.gain.value = 0.25;
      src.connect(lp).connect(g).connect(master);
      this.nodes.push(lp, g);
      const chirpSeries = () => {
        const base = 2200 + Math.random() * 1800;
        const n = 2 + Math.floor(Math.random() * 4);
        for (let i = 0; i < n; i++) {
          const t = ctx.currentTime + i * (0.12 + Math.random() * 0.08);
          const o = ctx.createOscillator(); const e = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(base, t);
          o.frequency.exponentialRampToValueAtTime(base * (1.3 + Math.random() * 0.4), t + 0.08);
          e.gain.setValueAtTime(0, t);
          e.gain.linearRampToValueAtTime(0.12, t + 0.015);
          e.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
          o.connect(e).connect(master);
          o.start(t); o.stop(t + 0.12);
        }
        this.timers.push(setTimeout(chirpSeries, 1500 + Math.random() * 4500));
      };
      chirpSeries();
    }
  }

  setVolume(v: number) {
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.2);
  }

  stop() {
    this.timers.forEach(clearTimeout); this.timers = [];
    this.nodes.forEach((n) => { try { (n as AudioScheduledSourceNode).stop?.(); } catch { /* already stopped */ } n.disconnect(); });
    this.nodes = [];
    this.master?.disconnect(); this.master = null;
  }

  close() { this.stop(); this.ctx?.close().catch(() => {}); this.ctx = null; }
}
