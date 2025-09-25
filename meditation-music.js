// Generador de música de meditación sintética
class MeditationMusicGenerator {
  constructor() {
    this.audioContext = null;
    this.masterGain = null;
    this.oscillators = [];
    this.isPlaying = false;
    this.isInitialized = false;
  }

  async init() {
    try {
      // Asegurarse de que el contexto de audio esté disponible
      if (!this.audioContext) {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
      
      // Reanudar el contexto si está suspendido
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
        console.log('Audio context resumed');
      }
      
      if (!this.masterGain) {
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        this.masterGain.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      }
      
      this.isInitialized = true;
      console.log('Audio system initialized successfully');
      return true;
    } catch(error) {
      console.error('Audio context initialization failed:', error);
      return false;
    }
  }

  async playMeditation1() {
    console.log('Starting Meditation 1...');
    this.stopAll();
    if (!(await this.init())) return false;

    try {
      // Tonos binaurales para relajación profunda
      const freq1 = 220; // A3
      const freq2 = 225; // Diferencia de 5Hz para ondas theta

      this.createOscillator(freq1, 'sine', 0.15);
      this.createOscillator(freq2, 'sine', 0.15);
      
      // Agregar reverb natural
      this.addAmbientLayer(174, 'triangle', 0.05);
      
      console.log('Meditation 1 started successfully');
      return true;
    } catch(error) {
      console.error('Error in playMeditation1:', error);
      return false;
    }
  }

  async playMeditation2() {
    console.log('Starting Meditation 2...');
    this.stopAll();
    if (!(await this.init())) return false;

    try {
      // Sonidos de naturaleza sintética - versión simplificada
      this.createOscillator(200, 'sine', 0.1);
      this.createOscillator(300, 'triangle', 0.08);
      this.createOscillator(150, 'sawtooth', 0.05);
      
      console.log('Meditation 2 started successfully');
      return true;
    } catch(error) {
      console.error('Error in playMeditation2:', error);
      return false;
    }
  }

  async playMeditation3() {
    console.log('Starting Meditation 3...');
    this.stopAll();
    if (!(await this.init())) return false;

    try {
      // Cuencos tibetanos sintéticos
      this.createBellTone(528, 0.2);
      this.createBellTone(396, 0.15);
      this.createBellTone(639, 0.1);
      
      console.log('Meditation 3 started successfully');
      return true;
    } catch(error) {
      console.error('Error in playMeditation3:', error);
      return false;
    }
  }

  async playMeditation4() {
    console.log('Starting Meditation 4...');
    this.stopAll();
    if (!(await this.init())) return false;

    try {
      // Ambient espacial
      this.createOscillator(110, 'sawtooth', 0.1);
      this.createOscillator(165, 'triangle', 0.08);
      this.createOscillator(220, 'sine', 0.06);
      
      console.log('Meditation 4 started successfully');
      return true;
    } catch(error) {
      console.error('Error in playMeditation4:', error);
      return false;
    }
  }

  createOscillator(frequency, type, volume) {
    if (!this.audioContext || !this.masterGain) {
      console.error('Audio context not initialized');
      return null;
    }
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.1);
      
      oscillator.connect(gainNode);
      gainNode.connect(this.masterGain);
      
      oscillator.start(this.audioContext.currentTime);
      this.oscillators.push({osc: oscillator, gain: gainNode});
      
      console.log(`Oscillator created: ${frequency}Hz, ${type}, volume: ${volume}`);
      return oscillator;
    } catch(error) {
      console.error('Error creating oscillator:', error);
      return null;
    }
  }

  createBellTone(frequency, volume) {
    const oscillator = this.createOscillator(frequency, 'sine', volume);
    const gainNode = this.oscillators[this.oscillators.length - 1].gain;
    
    // Envelope para simular campana
    gainNode.gain.exponentialRampToValueAtTime(volume * 0.01, this.audioContext.currentTime + 8);
    
    // Repetir cada 10 segundos
    setTimeout(() => {
      if (this.isPlaying) {
        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(volume * 0.01, this.audioContext.currentTime + 8);
      }
    }, 10000);
  }

  createNoiseOscillator(type, volume) {
    // Simulación de ruido rosa para sonidos naturales
    const bufferSize = 4096;
    const buffer = this.audioContext.createBuffer(2, bufferSize, this.audioContext.sampleRate);
    
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      let b0, b1, b2, b3, b4, b5, b6;
      b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
      
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        channelData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    }
    
    const source = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();
    
    source.buffer = buffer;
    source.loop = true;
    gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
    
    source.connect(gainNode);
    gainNode.connect(this.masterGain);
    source.start();
    
    this.oscillators.push({osc: source, gain: gainNode});
  }

  createChirpingEffect() {
    // Simular pájaros ocasionales
    const chirpInterval = setInterval(() => {
      if (!this.isPlaying) {
        clearInterval(chirpInterval);
        return;
      }
      
      if (Math.random() < 0.3) { // 30% chance cada segundo
        const freq = 800 + Math.random() * 400; // Frecuencia de pájaro
        const osc = this.createOscillator(freq, 'sine', 0.02);
        const gainNode = this.oscillators[this.oscillators.length - 1].gain;
        
        // Chirp rápido
        osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.audioContext.currentTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.3);
        
        setTimeout(() => {
          osc.stop();
        }, 300);
      }
    }, 1000);
  }

  addAmbientLayer(baseFreq, type, volume) {
    const osc = this.createOscillator(baseFreq, type, volume);
    const gainNode = this.oscillators[this.oscillators.length - 1].gain;
    
    // Modulación muy lenta
    const lfo = this.audioContext.createOscillator();
    const lfoGain = this.audioContext.createGain();
    
    lfo.frequency.setValueAtTime(0.05, this.audioContext.currentTime); // 0.05 Hz
    lfoGain.gain.setValueAtTime(volume * 0.3, this.audioContext.currentTime);
    
    lfo.connect(lfoGain);
    lfoGain.connect(gainNode.gain);
    lfo.start();
    
    this.oscillators.push({osc: lfo, gain: lfoGain});
  }

  addSlowModulation() {
    this.oscillators.forEach((item, index) => {
      if (index % 2 === 0) { // Solo algunos osciladores
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();
        
        lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.1, this.audioContext.currentTime);
        lfoGain.gain.setValueAtTime(10, this.audioContext.currentTime);
        
        lfo.connect(lfoGain);
        lfoGain.connect(item.osc.frequency);
        lfo.start();
        
        this.oscillators.push({osc: lfo, gain: lfoGain});
      }
    });
  }

  setVolume(volume) {
    console.log(`Setting volume to: ${volume}`);
    if (this.masterGain && this.audioContext) {
      try {
        this.masterGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
      } catch(error) {
        console.error('Error setting volume:', error);
      }
    }
  }

  stopAll() {
    console.log('Stopping all audio...');
    this.isPlaying = false;
    this.oscillators.forEach((item, index) => {
      try {
        if (item.osc && item.osc.stop) {
          item.osc.stop(this.audioContext ? this.audioContext.currentTime : 0);
        }
      } catch(e) {
        console.log(`Oscillator ${index} already stopped`);
      }
    });
    this.oscillators = [];
  }

  start() {
    console.log('Starting music generator...');
    this.isPlaying = true;
  }

  // Test simple para verificar que el audio funciona
  async testAudio() {
    console.log('Testing audio system...');
    if (!(await this.init())) {
      console.error('Audio initialization failed in test');
      return false;
    }
    
    try {
      const testOsc = this.createOscillator(440, 'sine', 0.1);
      if (testOsc) {
        setTimeout(() => {
          if (testOsc && testOsc.stop) {
            testOsc.stop();
          }
        }, 1000);
        console.log('Audio test successful - you should hear a 1-second tone');
        return true;
      }
      return false;
    } catch(error) {
      console.error('Audio test failed:', error);
      return false;
    }
  }
}

// Instancia global
window.meditationGenerator = new MeditationMusicGenerator();