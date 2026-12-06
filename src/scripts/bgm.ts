// stillim BGM — Web Audio로 직접 합성하는 딥하우스 루프. 음원 파일 없음.
// 122 BPM, A 단조. Am9 → Fmaj9 → Dm9 → Em7 진행, 32마디 구성이 반복된다.
//   0–3   인트로: 킥, 셰이커, 닫힌 하이햇, 닫힌 필터의 코드
//   4–15  본론: 클랩, 열린 하이햇, 베이스, 코드 필터가 열린다
//   16–19 브레이크: 킥이 빠지고 패드가 차오른다. 19마디에 라이저
//   20–31 절정: 전부 + 플럭 멜로디

const BPM = 122;
const STEP = 60 / BPM / 4; // 16분음표
const LOOKAHEAD = 0.12;
const TICK_MS = 25;

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

const CHORDS = [
  [57, 60, 64, 67, 71], // Am9
  [53, 57, 60, 64, 67], // Fmaj9
  [50, 53, 57, 60, 64], // Dm9
  [52, 55, 59, 62, 69], // Em7(11)
];
const ROOTS = [33, 29, 38, 40];
const PENTA = [69, 72, 74, 76, 79, 81, 84]; // A 단조 펜타토닉

// 마디마다 같은 결과가 나오는 난수 (반복해도 곡이 같게)
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export class Bgm {
  ctx: AudioContext;
  master: GainNode;
  analyser: AnalyserNode; // 첫 화면 비주얼라이저가 읽는다
  duck: GainNode; // 킥이 칠 때 코드·패드를 눌러 주는 사이드체인
  chordFilter: BiquadFilterNode;
  reverb: ConvolverNode;
  delay: DelayNode;
  noise: AudioBuffer;
  step = 0;
  next = 0;
  timer = 0;
  playing = false;

  constructor() {
    const ctx = (this.ctx = new AudioContext());
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;
    comp.attack.value = 0.01;
    comp.release.value = 0.2;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.analyser.smoothingTimeConstant = 0.72;
    this.master.connect(comp).connect(ctx.destination);
    comp.connect(this.analyser);

    // 리버브: 노이즈를 지수 감쇠시킨 임펄스
    this.reverb = ctx.createConvolver();
    const len = ctx.sampleRate * 2.8;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    this.reverb.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.32;
    this.reverb.connect(wet).connect(this.master);

    // 점 8분 딜레이
    this.delay = ctx.createDelay(2);
    this.delay.delayTime.value = STEP * 3;
    const fb = ctx.createGain();
    fb.gain.value = 0.34;
    const dlp = ctx.createBiquadFilter();
    dlp.type = 'lowpass';
    dlp.frequency.value = 2400;
    const dwet = ctx.createGain();
    dwet.gain.value = 0.28;
    this.delay.connect(dlp).connect(fb).connect(this.delay);
    dlp.connect(dwet).connect(this.master);

    this.duck = ctx.createGain();
    this.chordFilter = ctx.createBiquadFilter();
    this.chordFilter.type = 'lowpass';
    this.chordFilter.Q.value = 2;
    this.chordFilter.frequency.value = 700;
    this.chordFilter.connect(this.duck);
    this.duck.connect(this.master);
    this.duck.connect(this.reverb);
    this.duck.connect(this.delay);

    this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const n = this.noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  }

  // ── 악기 ─────────────────────────────

  kick(t: number) {
    const { ctx } = this;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.11);
    g.gain.setValueAtTime(1.1, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.45);
    // 사이드체인
    this.duck.gain.cancelScheduledValues(t);
    this.duck.gain.setValueAtTime(0.32, t);
    this.duck.gain.linearRampToValueAtTime(1, t + STEP * 3);
  }

  hit(t: number, { type = 'highpass', freq = 8000, q = 1, dur = 0.04, gain = 0.2, out = this.master as AudioNode } = {}) {
    const { ctx } = this;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type as BiquadFilterType;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(out);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + 0.02);
  }

  clap(t: number) {
    for (let i = 0; i < 3; i++) this.hit(t + i * 0.011, { type: 'bandpass', freq: 1500, q: 1.2, dur: 0.03, gain: 0.32 });
    this.hit(t + 0.033, { type: 'bandpass', freq: 1300, q: 0.9, dur: 0.22, gain: 0.26, out: this.reverb });
    this.hit(t + 0.033, { type: 'bandpass', freq: 1300, q: 0.9, dur: 0.16, gain: 0.22 });
  }

  bass(t: number, midi: number, len: number) {
    const { ctx } = this;
    const f = mtof(midi);
    const sub = ctx.createOscillator();
    sub.frequency.value = f;
    const sq = ctx.createOscillator();
    sq.type = 'square';
    sq.frequency.value = f;
    const sqg = ctx.createGain();
    sqg.gain.value = 0.18;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 6;
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.exponentialRampToValueAtTime(180, t + len);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.008);
    g.gain.setValueAtTime(0.55, t + len * 0.7);
    g.gain.linearRampToValueAtTime(0, t + len);
    sub.connect(g);
    sq.connect(sqg).connect(lp).connect(g);
    g.connect(this.master);
    for (const o of [sub, sq]) { o.start(t); o.stop(t + len + 0.02); }
  }

  // 로즈 피아노 느낌: 사인 두 겹 + 살짝 어긋난 배음
  keys(t: number, notes: number[], len: number, vel = 0.09) {
    const { ctx } = this;
    for (const m of notes) {
      const f = mtof(m);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vel, t + 0.006);
      g.gain.exponentialRampToValueAtTime(vel * 0.35, t + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0005, t + len);
      for (const [mul, amp, det] of [[1, 1, -4], [1, 0.8, 4], [2, 0.22, 0], [3.01, 0.05, 0]]) {
        const o = ctx.createOscillator();
        o.frequency.value = f * mul;
        o.detune.value = det;
        const og = ctx.createGain();
        og.gain.value = amp;
        o.connect(og).connect(g);
        o.start(t);
        o.stop(t + len + 0.05);
      }
      g.connect(this.chordFilter);
    }
  }

  pad(t: number, notes: number[], len: number) {
    const { ctx } = this;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(500, t);
    lp.frequency.linearRampToValueAtTime(1800, t + len * 0.8);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.1, t + len * 0.4);
    g.gain.linearRampToValueAtTime(0, t + len + 0.6);
    lp.connect(g).connect(this.duck);
    for (const m of notes) {
      for (const det of [-9, 0, 9]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = mtof(m - 12);
        o.detune.value = det;
        o.connect(lp);
        o.start(t);
        o.stop(t + len + 0.7);
      }
    }
  }

  pluck(t: number, midi: number, vel = 0.07) {
    const { ctx } = this;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = mtof(midi);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(4200, t);
    lp.frequency.exponentialRampToValueAtTime(600, t + 0.25);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vel, t);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.35);
    o.connect(lp).connect(g);
    g.connect(this.master);
    g.connect(this.delay);
    g.connect(this.reverb);
    o.start(t);
    o.stop(t + 0.4);
  }

  riser(t: number, len: number) {
    const { ctx } = this;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 3;
    f.frequency.setValueAtTime(400, t);
    f.frequency.exponentialRampToValueAtTime(7000, t + len);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + len);
    g.gain.linearRampToValueAtTime(0, t + len + 0.05);
    s.connect(f).connect(g).connect(this.master);
    g.connect(this.reverb);
    s.start(t);
    s.stop(t + len + 0.1);
  }

  // ── 편곡 ─────────────────────────────

  schedule(step: number, t: number) {
    const bar = Math.floor(step / 16) % 32;
    const s = step % 16;
    const chord = Math.floor(step / 16) % 4;
    const intro = bar < 4;
    const breakdown = bar >= 16 && bar < 20;
    const peak = bar >= 20;
    const r = rand(step);

    // 드럼
    if (!breakdown && s % 4 === 0) this.kick(t);
    if (!intro && !breakdown && (s === 4 || s === 12)) this.clap(t);
    if (!breakdown && s % 4 === 2) this.hit(t, { freq: 7000, dur: intro ? 0.05 : 0.2, gain: intro ? 0.05 : 0.09 });
    if (s % 2 === 1 || (!breakdown && r > 0.55)) this.hit(t, { freq: 9500, dur: 0.025, gain: 0.025 + r * 0.025 });
    if (!breakdown) this.hit(t, { type: 'bandpass', freq: 6000, q: 2, dur: 0.03, gain: s % 4 === 2 ? 0.05 : 0.025 });

    // 베이스: 엇박 8분음표, 가끔 옥타브와 경과음
    if (!intro && !breakdown) {
      const root = ROOTS[chord];
      if (s === 2 || s === 6 || s === 10) this.bass(t, root, STEP * 1.6);
      if (s === 14) this.bass(t, r > 0.5 ? root + 12 : root, STEP * 1.4);
      if (s === 7 && r > 0.6) this.bass(t, root + 7, STEP * 0.8);
    }

    // 코드 스탭
    const notes = CHORDS[chord];
    if (!breakdown && [0, 3, 7, 10].includes(s)) this.keys(t, notes, s === 10 ? 0.9 : 0.35, s === 0 ? 0.08 : 0.065);
    if (breakdown && s === 0) {
      this.keys(t, notes, 2.4, 0.1);
      this.pad(t, notes, STEP * 16);
    }
    if (bar === 19 && s === 0) this.riser(t, STEP * 16);

    // 절정: 펜타토닉 플럭
    if (peak && s % 2 === 0) {
      const rs = rand(Math.floor(step / 32) * 7 + s);
      if (rs > 0.45) this.pluck(t, PENTA[Math.floor(rs * 13) % PENTA.length]);
    }

    // 코드 필터: 인트로는 닫혀 있다가 열리고, 브레이크에서 천천히 다시 열린다
    if (s === 0) {
      const target = intro ? 600 + bar * 250 : breakdown ? 900 + (bar - 16) * 500 : peak ? 3200 : 2200;
      this.chordFilter.frequency.setTargetAtTime(target, t, 0.6);
    }
  }

  tick = () => {
    const end = this.ctx.currentTime + LOOKAHEAD;
    while (this.next < end) {
      this.schedule(this.step, this.next);
      this.step++;
      this.next += STEP;
    }
  };

  async play() {
    if (this.playing) return;
    this.playing = true;
    await this.ctx.resume();
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0.6, t + 1.5);
    this.next = t + 0.08;
    this.timer = window.setInterval(this.tick, TICK_MS);
    this.tick();
  }

  async pause() {
    if (!this.playing) return;
    this.playing = false;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0, t + 0.6);
    clearInterval(this.timer);
    // 다음에 다시 켜면 한 마디의 처음부터
    this.step = Math.ceil(this.step / 16) * 16;
    setTimeout(() => { if (!this.playing) this.ctx.suspend(); }, 700);
  }
}
