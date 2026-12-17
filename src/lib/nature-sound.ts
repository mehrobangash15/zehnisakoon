// Nature sounds: short real recordings (public domain / CC0, credits in
// docs/SOUND-CREDITS.md) made into smooth loops. They are cached by the
// service worker, so they also work offline. Played through the Web Audio API
// so the loop is gapless and starts/stops with a gentle fade.

export type SoundKind = 'rain' | 'river' | 'wind' | 'birds';

export const SOUND_FILES: Record<SoundKind, string> = {
  rain: '/sounds/rain.mp3',
  river: '/sounds/river.mp3',
  wind: '/sounds/wind.mp3',
  birds: '/sounds/birds.mp3',
};

const FADE = 1.5; // seconds

export class NatureSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private src: AudioBufferSourceNode | null = null;
  private buffers = new Map<SoundKind, AudioBuffer>();
  private volume = 0.6;
  private token = 0;

  private async load(kind: SoundKind) {
    const ctx = this.ctx!;
    const cached = this.buffers.get(kind);
    if (cached) return cached;
    const res = await fetch(SOUND_FILES[kind]);
    if (!res.ok) throw new Error('sound not available');
    const buf = await ctx.decodeAudioData(await res.arrayBuffer());
    this.buffers.set(kind, buf);
    return buf;
  }

  /** Starts a sound (stopping any other). Resolves false if it could not load. */
  async start(kind: SoundKind, volume = this.volume): Promise<boolean> {
    this.stop();
    this.volume = volume;
    const my = ++this.token;
    const ctx = (this.ctx ||= new AudioContext());
    ctx.resume().catch(() => {});
    let buf: AudioBuffer;
    try { buf = await this.load(kind); } catch { return false; }
    if (my !== this.token) return true; // stopped or switched while loading
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(this.volume, ctx.currentTime + FADE);
    master.connect(ctx.destination);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(master);
    src.start();
    this.master = master;
    this.src = src;
    return true;
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.1);
  }

  stop() {
    this.token++;
    const ctx = this.ctx, master = this.master, src = this.src;
    this.master = null; this.src = null;
    if (!ctx || !master || !src) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + 0.6);
    try { src.stop(now + 0.65); } catch { /* already stopped */ }
    setTimeout(() => master.disconnect(), 800);
  }

  close() { this.stop(); this.ctx?.close().catch(() => {}); this.ctx = null; }
}
