import { EQ_FREQS } from "./types";

/**
 * A tiny Web Audio engine: source → 10-band EQ → pre-amp → limiter → analyser → speakers.
 * One shared AudioContext, re-attached to each new <video> element.
 */
interface Engine {
  ctx: AudioContext;
  filters: BiquadFilterNode[];
  pre: GainNode;
  analyser: AnalyserNode;
  source: MediaElementAudioSourceNode | null;
  el: HTMLMediaElement | null;
}

let engine: Engine | null = null;
const cfg = { eq: EQ_FREQS.map(() => 0), pre: 1 };

function applyCfg() {
  if (!engine) return;
  engine.filters.forEach((f, i) => (f.gain.value = cfg.eq[i] ?? 0));
  engine.pre.gain.value = cfg.pre;
}

function getEngine(): Engine {
  if (engine) return engine;
  const AC: typeof AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AC({ latencyHint: "playback" });
  const filters = EQ_FREQS.map((f, i) => {
    const b = ctx.createBiquadFilter();
    b.type = i === 0 ? "lowshelf" : i === EQ_FREQS.length - 1 ? "highshelf" : "peaking";
    b.frequency.value = f;
    b.Q.value = 1.1;
    return b;
  });
  filters.forEach((f, i) => {
    if (i < filters.length - 1) f.connect(filters[i + 1]);
  });
  const pre = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -4;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.12;
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.82;
  filters[filters.length - 1].connect(pre);
  pre.connect(limiter);
  limiter.connect(analyser);
  analyser.connect(ctx.destination);
  engine = { ctx, filters, pre, analyser, source: null, el: null };
  applyCfg();
  return engine;
}

export function attachAudio(el: HTMLMediaElement): AnalyserNode | null {
  try {
    const e = getEngine();
    if (e.el === el) return e.analyser;
    e.source?.disconnect();
    e.source = e.ctx.createMediaElementSource(el);
    e.source.connect(e.filters[0]);
    e.el = el;
    return e.analyser;
  } catch {
    return null;
  }
}

export function setEq(gains: number[]) {
  cfg.eq = gains;
  applyCfg();
}

export function setPreamp(percent: number) {
  cfg.pre = percent / 100;
  applyCfg();
}

export function resumeAudio() {
  if (engine && engine.ctx.state !== "running") engine.ctx.resume().catch(() => {});
}
