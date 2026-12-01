export interface MemorySlide {
  id: string;
  title: string;
  caption: string;
  shayari: string;
  imageUrl: string;
}

export interface RomanticTrack {
  id: string;
  title: string;
  artist: string;
  durationSec: number;
  audioUrl: string;
}

export interface LetterContent {
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export interface LoveReason {
  id: string;
  number: string;
  frontTitle: string;
  backMessage: string;
}

export interface OpenWhenNote {
  id: string;
  prompt: string;
  message: string;
}

export interface LoveCoupon {
  id: string;
  title: string;
  detail: string;
}
