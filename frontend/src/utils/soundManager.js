import * as Tone from 'tone';

class SoundManager {
  constructor() {
    this.synth = new Tone.Synth().toDestination();
    this.noiseSynth = new Tone.NoiseSynth().toDestination();
    this.polySynth = new Tone.PolySynth(Tone.Synth).toDestination();
    this.initialized = false;
  }

  async init() {
    if (!this.initialized) {
      await Tone.start();
      this.initialized = true;
    }
  }

  playResourceCollect() {
    this.synth.triggerAttackRelease('G5', '32n');
  }

  playDefenderPlacement() {
    this.synth.triggerAttackRelease('C4', '16n');
  }

  playInvalidAction() {
    this.synth.triggerAttackRelease('F#2', '16n');
  }

  playShoot() {
    this.noiseSynth.triggerAttackRelease('8n');
  }

  playHit() {
    this.noiseSynth.triggerAttackRelease('32n');
  }

  playDamage() {
    this.synth.triggerAttackRelease('C3', '64n');
  }

  playEat() {
    this.noiseSynth.triggerAttackRelease('16n');
  }

  playGameOver() {
    const now = Tone.now();
    this.polySynth.triggerAttackRelease('C4', '8n', now);
    this.polySynth.triggerAttackRelease('A3', '8n', now + 0.1);
    this.polySynth.triggerAttackRelease('F3', '8n', now + 0.2);
  }

  playLevelComplete() {
    const now = Tone.now();
    this.polySynth.triggerAttackRelease('C4', '8n', now);
    this.polySynth.triggerAttackRelease('E4', '8n', now + 0.1);
    this.polySynth.triggerAttackRelease('G4', '8n', now + 0.2);
    this.polySynth.triggerAttackRelease('C5', '8n', now + 0.3);
  }
}

export const soundManager = new SoundManager();
