let trunkColor;
let leafColors = [];
let mandalaBaseColors = [];
let particles = [];
let maxParticles = 300;

let mic;
let audioStarted = false;
let musicAnalyzer = null;
let meditationPhrases = [
  "Respira profundo",
  "Observa el centro",
  "Siente el crecimiento",
  "Deja ir lo que no necesitas",
  "Conéctate con tu raíz",
  "Estas completamente Sano",
  "Eres Luz y Paz",
  "Fluye con la luz",
  "Encuentra tu equilibrio",
  "Abraza el momento presente"
];
let phraseIndex = 0;
let phraseTimer = 0;

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  colorMode(HSB, 360, 100, 100, 100);

  // Initialize audio input with error handling
  try {
    mic = new p5.AudioIn();
    // Don't start mic automatically to avoid permission issues
  } catch(error) {
    console.log("Audio input not available:", error);
  }

  // Define colors
  trunkColor = color(40, 50, 90);
  leafColors = [
    color(100, 80, 70), // Vibrant Green
    color(0, 90, 85),   // Bright Red/Orange
    color(200, 80, 75), // Deep Teal
    color(270, 70, 80), // Purple
    color(45, 90, 90),  // Golden Yellow
    color(300, 70, 70)  // Magenta
  ];
  mandalaBaseColors = [
    color(270, 60, 50, 80), // Darker Purple
    color(200, 50, 40, 70), // Darker Teal
    color(30, 70, 60, 90),  // Gold/Orange
    color(150, 60, 50, 75)  // Deep Green
  ];

  // Initialize particles
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  // Set initial meditation text
  document.getElementById("meditationText").innerText = meditationPhrases[0];
}

function draw() {
  background(0);

  // Get microphone input with error handling
  let micVolume = 0;
  try {
    if (audioStarted && mic) {
      micVolume = mic.getLevel();
    }
  } catch(error) {
    // Silent fallback
  }

  // Get music analysis if available
  let musicLevel = 0;
  try {
    if (musicAnalyzer && typeof window.getMusicLevel === 'function') {
      musicLevel = window.getMusicLevel();
    } else if (typeof window.currentYouTubeAudioLevel !== 'undefined') {
      musicLevel = window.currentYouTubeAudioLevel;
    }
  } catch(error) {
    // Silent fallback
  }

  // Combine audio sources for visual effects
  let totalVolume = Math.max(micVolume, musicLevel * 0.5);
  let volumeFactor = map(totalVolume, 0, 1, 0.5, 2.0);
  
  // Music creates more subtle, flowing effects
  let musicInfluence = map(musicLevel, 0, 1, 0, 0.3);

  // Update meditation text periodically
  phraseTimer++;
  if (phraseTimer % 300 === 0) {
    phraseIndex = (phraseIndex + 1) % meditationPhrases.length;
    document.getElementById("meditationText").innerText = meditationPhrases[phraseIndex];
  }

  // Translate to center
  translate(width / 2, height / 2);

  // --- Mandala Outer Radiance ---
  let mandalaBaseRadius = min(width, height) * 0.45;
  let numMandalaPetals = 8;
  let petalHueOffset = map(mouseX, 0, width, -40, 40) + musicInfluence * 60;
  let petalSizeFactor = map(mouseY, 0, height, 0.5, 1.2) * (1 + totalVolume * 0.3);

  for (let i = 0; i < numMandalaPetals; i++) {
    push();
    // Add gentle music-driven rotation
    let musicRotation = sin(frameCount * 0.005 + i) * musicInfluence * 20;
    rotate(i * (360 / numMandalaPetals) + sin(frameCount * 0.01 + i) * 5 + map(mouseX, 0, width, -15, 15) + musicRotation);

    // Draw petal layers
    for (let j = 0; j < 3; j++) {
      let currentHue = (hue(mandalaBaseColors[j % mandalaBaseColors.length]) + petalHueOffset) % 360;
      if (currentHue < 0) currentHue += 360;
      let currentSaturation = saturation(mandalaBaseColors[j % mandalaBaseColors.length]);
      let currentBrightness = brightness(mandalaBaseColors[j % mandalaBaseColors.length]);
      let currentAlpha = alpha(mandalaBaseColors[j % mandalaBaseColors.length]);

      fill(currentHue, currentSaturation, currentBrightness, currentAlpha);
      noStroke();

      // Calculate radii
      let outerRad = mandalaBaseRadius * (0.8 + j * 0.05) * petalSizeFactor;
      let innerRad = mandalaBaseRadius * (0.3 + j * 0.05) * petalSizeFactor;
      let controlPointOffset = mandalaBaseRadius * 0.1 * petalSizeFactor;

      // Draw petal shape
      beginShape();
      vertex(0, innerRad);
      bezierVertex(controlPointOffset, innerRad + controlPointOffset * 0.5,
                   controlPointOffset * 0.8, outerRad * 0.9,
                   0, outerRad);
      bezierVertex(-controlPointOffset * 0.8, outerRad * 0.9,
                   -controlPointOffset, innerRad + controlPointOffset * 0.5,
                   0, innerRad);
      endShape(CLOSE);
    }
    pop();
  }

  // --- Central Mandala Glow ---
  let centralGlowRadius = min(width, height) * 0.3;
  let glowSaturation = map(mouseX, 0, width, 50, 100) + musicInfluence * 20;
  let glowBrightness = map(mouseY, 0, height, 40, 90) + musicInfluence * 15;

  for (let i = 0; i < 5; i++) {
    let hueValue = (200 + i * 10 + frameCount * 0.1 + musicInfluence * 30) % 360;
    fill(hueValue, glowSaturation, glowBrightness, (5 - i) * 10);
    noStroke();
    ellipse(0, 0, (centralGlowRadius + i * 15) * (1 + totalVolume * 0.2));
  }

  // --- Tree of Life ---
  push();
  translate(0, height * 0.25);

  let baseLength = min(width, height) * 0.15;
  let branchAngle = map(mouseX, 0, width, 5, 45);
  let currentRecursionDepth = floor(map(mouseY, 0, height, 4, 8));

  stroke(trunkColor);
  strokeWeight(2 + totalVolume * 2);
  line(0, 0, 0, -baseLength);
  translate(0, -baseLength);
  drawBranch(baseLength * 0.7, currentRecursionDepth, branchAngle, volumeFactor);
  pop();

  // --- Particles ---
  let leafConcentrationX = 0;
  let leafConcentrationY = -baseLength * 0.7;
  let leafSpread = map(mouseY, 0, height, min(width, height) * 0.1, min(width, height) * 0.25);
  let particleSpeedFactor = map(mouseX, 0, width, 0.5, 2.0) * volumeFactor;

  for (let i = 0; i < particles.length; i++) {
    particles[i].update(leafConcentrationX, leafConcentrationY, leafSpread, particleSpeedFactor);
    particles[i].display(leafColors, totalVolume);
  }
}

// Recursive function to draw fractal branches
function drawBranch(len, level, branchAngle, volumeFactor = 1) {
  if (level > 0) {
    let branchThickness = map(level, 0, 8, 0.5, 2) * volumeFactor;
    strokeWeight(branchThickness);

    // Left branch
    push();
    rotate(-branchAngle);
    stroke(trunkColor);
    line(0, 0, 0, -len);
    translate(0, -len);
    drawBranch(len * 0.7, level - 1, branchAngle, volumeFactor);
    pop();

    // Right branch
    push();
    rotate(branchAngle);
    stroke(trunkColor);
    line(0, 0, 0, -len);
    translate(0, -len);
    drawBranch(len * 0.7, level - 1, branchAngle, volumeFactor);
    pop();
  }
}

// Particle class
class Particle {
  constructor() {
    this.pos = createVector(random(-50, 50), random(-50, 50));
    this.vel = createVector(random(-1, 1), random(-1, 1));
    this.acc = createVector(0, 0);
    this.lifespan = 255;
    this.size = random(2, 5);
    this.initialPosOffset = createVector(random(-1, 1), random(-1, 1));
  }

  update(originX, originY, spread, speedFactor) {
    let breath = sin(frameCount * 0.05 + this.initialPosOffset.x * 10) * 0.5;
    this.acc.set(random(-0.1, 0.1), random(-0.1, 0.1) + breath * 0.01);

    this.vel.add(this.acc);
    this.vel.limit(2 * speedFactor);
    this.pos.add(this.vel);
    this.lifespan -= 2;

    if (this.lifespan <= 0 || dist(this.pos.x, this.pos.y, originX, originY) > spread * 1.5) {
      this.reset(originX, originY, spread);
    }
  }

  reset(originX, originY, spread) {
    this.pos = createVector(originX + random(-spread, spread), originY + random(-spread, spread));
    this.vel = createVector(random(-0.5, 0.5), random(-0.5, 0.5));
    this.lifespan = 255;
    this.size = random(2, 5);
  }

  display(colors, volume = 0) {
    noStroke();
    let col = colors[floor(random(colors.length))];

    let saturationBoost = map(mouseX, 0, width, 0, 30) + volume * 20;
    let brightnessBoost = map(mouseY, 0, height, 0, 20) + volume * 15;
    let currentHue = hue(col);
    let currentSaturation = constrain(saturation(col) + saturationBoost, 0, 100);
    let currentBrightness = constrain(brightness(col) + brightnessBoost, 0, 100);

    fill(currentHue, currentSaturation, currentBrightness, map(this.lifespan, 0, 255, 0, 100));
    ellipse(this.pos.x, this.pos.y, this.size * (1 + volume * 0.5));
  }
}

function keyPressed() {
  if (key === 'L' || key === 'l') {
    trunkColor = color(40, 50, 90);
    leafColors = [color(45, 90, 90), color(100, 80, 70)];
  } else if (key === 'D' || key === 'd') {
    trunkColor = color(200, 50, 40);
    leafColors = [color(270, 70, 80), color(0, 90, 85)];
  } else if (key === 'S' || key === 's') {
    saveCanvas('mandala_tree', 'png');
  } else if (key === 'A' || key === 'a') {
    // Toggle audio
    startAudio();
  }
}

function mousePressed() {
  // Start audio context on user interaction
  startAudio();
}

function startAudio() {
  if (!audioStarted && mic) {
    try {
      mic.start();
      audioStarted = true;
      console.log("Audio started");
    } catch(error) {
      console.log("Could not start audio:", error);
    }
  }
}

// Global function for HTML button
function saveImage() {
  saveCanvas('mandala_tree', 'png');
}

// Function to connect music analysis
function connectMusicAnalysis(audioElement) {
  try {
    if (!musicAnalyzer) {
      let audioContext = new (window.AudioContext || window.webkitAudioContext)();
      musicAnalyzer = audioContext.createAnalyser();
      musicAnalyzer.fftSize = 256;
      
      let source = audioContext.createMediaElementSource(audioElement);
      source.connect(musicAnalyzer);
      musicAnalyzer.connect(audioContext.destination);
      
      // Make analysis available globally
      window.getMusicLevel = function() {
        let bufferLength = musicAnalyzer.frequencyBinCount;
        let dataArray = new Uint8Array(bufferLength);
        musicAnalyzer.getByteFrequencyData(dataArray);
        
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        return (sum / bufferLength) / 255;
      };
    }
  } catch(error) {
    console.log('Music analysis not supported:', error);
  }
}