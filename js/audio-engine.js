/**
 * STARK_OS / SPIDER_HUD Audio Engine (Web Audio API Synthesizer)
 * Incluye sintetizador de efectos Sci-Fi y el icónico sonido "THWIP" del lanzatelarañas.
 */
class HudAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    
    // Recuperar preferencia de audio
    const saved = localStorage.getItem("LAYA_OS_AUDIO");
    if (saved !== null) {
      this.enabled = saved === "true";
    }
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem("LAYA_OS_AUDIO", this.enabled);
    if (this.enabled) {
      this.init();
      this.playThwip();
    }
    return this.enabled;
  }

  // Efecto icónico: "THWIP!" de Spider-Man (Disparo de telaraña sintético)
  playThwip() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      
      // 1. Generador de ruido blanco para el siseo del hilo de seda
      const bufferSize = this.ctx.sampleRate * 0.12;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      // Filtro pasa-banda con barrido rápido de frecuencia (simula el disparo de alta presión)
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(3200, now);
      filter.frequency.exponentialRampToValueAtTime(400, now + 0.1);
      filter.Q.setValueAtTime(4.0, now);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.18, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);

      whiteNoise.start(now);
      whiteNoise.stop(now + 0.12);

      // 2. Tono oscilador descendente de impacto de hilo ("thwip snap")
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(950, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.09);

      oscGain.gain.setValueAtTime(0.12, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch (e) {}
  }

  playBeep(freq = 600, duration = 0.05, type = "sine", volume = 0.08) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }

  playClick() {
    this.playThwip();
  }

  playTabSwitch() {
    if (!this.enabled) return;
    this.playBeep(850, 0.04, "triangle", 0.05);
    setTimeout(() => {
      this.playBeep(1400, 0.05, "sine", 0.05);
    }, 45);
  }

  playOpenModal() {
    if (!this.enabled) return;
    this.playThwip();
    setTimeout(() => {
      this.playBeep(1200, 0.08, "sine", 0.06);
    }, 60);
  }

  playCloseModal() {
    if (!this.enabled) return;
    this.playBeep(900, 0.04, "sine", 0.05);
    setTimeout(() => {
      this.playBeep(450, 0.06, "sine", 0.05);
    }, 40);
  }

  playScanPulse() {
    if (!this.enabled) return;
    this.playThwip();
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(300, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1600, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch (e) {}
  }

  playTransmissionSuccess() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playBeep(freq, 0.09, "sine", 0.06);
      }, idx * 70);
    });
  }

  playHover() {
    this.playBeep(2200, 0.015, "triangle", 0.015);
  }
}

window.hudAudio = new HudAudioEngine();
