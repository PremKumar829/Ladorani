import { RomanticTrack } from '../types';

export class RomanticMusicEngine {
  private audioEl: HTMLAudioElement | null = null;
  private isPlaying = false;
  private volume = 0.85;
  private currentTrack: RomanticTrack | null = null;
  private onProgressCb?: (elapsed: number, duration: number) => void;

  public setOnProgress(cb: (elapsed: number, duration: number) => void) {
    this.onProgressCb = cb;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
  }

  public getFrequencyBars(count = 12): number[] {
    if (!this.isPlaying) {
      return new Array(count).fill(0.15);
    }
    const t = performance.now() / 280;
    return Array.from({ length: count }, (_, i) => {
      const wave =
        0.42 +
        0.28 * Math.sin(t * 2.1 + i * 0.7) +
        0.2 * Math.cos(t * 2.8 - i * 0.5);
      return Math.max(0.18, Math.min(0.95, wave));
    });
  }

  public async play(track: RomanticTrack, resetPosition = false) {
    this.currentTrack = track;
    this.isPlaying = true;

    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.loop = true;
      this.audioEl.preload = 'auto';

      this.audioEl.addEventListener('loadedmetadata', () => {
        if (this.audioEl && this.currentTrack) {
          const dur =
            Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0
              ? this.audioEl.duration
              : this.currentTrack.durationSec;
          this.onProgressCb?.(this.audioEl.currentTime, dur);
        }
      });

      this.audioEl.addEventListener('timeupdate', () => {
        if (this.audioEl && this.currentTrack) {
          const dur =
            Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0
              ? this.audioEl.duration
              : this.currentTrack.durationSec;
          this.onProgressCb?.(this.audioEl.currentTime, dur);
        }
      });
    }

    if (this.audioEl.src !== track.audioUrl) {
      this.audioEl.src = track.audioUrl;
    }
    if (resetPosition) {
      this.audioEl.currentTime = 0;
    }
    this.audioEl.volume = this.volume;

    try {
      await this.audioEl.play();
    } catch {
      // Playback blocked only if not triggered by gesture
    }
  }

  public pause() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  public seek(seconds: number) {
    if (!this.audioEl || !this.currentTrack) return;
    const dur =
      Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0
        ? this.audioEl.duration
        : this.currentTrack.durationSec;
    this.audioEl.currentTime = Math.max(0, Math.min(seconds, dur));
    this.onProgressCb?.(this.audioEl.currentTime, dur);
  }

  public destroy() {
    this.pause();
    if (this.audioEl) {
      this.audioEl.src = '';
      this.audioEl = null;
    }
  }
}
