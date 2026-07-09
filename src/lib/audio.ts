export class AudioManager {
  private context?: AudioContext
  constructor(private enabled: boolean) {}
  setEnabled(enabled: boolean) { this.enabled = enabled }
  private beep(freq: number, duration: number, type: OscillatorType = 'square', volume = .025) {
    if (!this.enabled) return
    this.context ??= new AudioContext()
    const osc = this.context.createOscillator(), gain = this.context.createGain()
    osc.type = type; osc.frequency.value = freq; gain.gain.value = volume
    osc.connect(gain).connect(this.context.destination); osc.start(); osc.stop(this.context.currentTime + duration)
  }
  key() { this.beep(820, .018, 'square', .012) }
  success() { this.beep(880, .1, 'sine', .035); setTimeout(() => this.beep(1320, .12, 'sine', .03), 100) }
  error() { this.beep(120, .18, 'sawtooth', .035) }
  boot() { this.beep(190, .08, 'sine'); setTimeout(() => this.beep(320, .12, 'sine'), 160) }
  breathe() { if (!this.enabled) return; this.beep(75, .42, 'sawtooth', .025); setTimeout(() => this.beep(60, .52, 'sawtooth', .018), 620) }
  explode() { if (!this.enabled) return; this.beep(75, .22, 'sawtooth', .08); setTimeout(() => this.beep(42, .5, 'sawtooth', .1), 120); setTimeout(() => this.beep(20, .7, 'square', .06), 250) }
}
