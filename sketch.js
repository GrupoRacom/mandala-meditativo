let trunkColor;
let leafColors = [];
let mandalaBaseColors = [];
let particles = [];
let maxParticles = 300; // For the energy/leaves around the tree

let mic;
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
  createCanvas(600, 600); // A square canvas matches the image's aspect ratio
  angleMode(DEGREES);    // Use degrees for easier rotation calculations
  colorMode(HSB, 360, 100, 100, 100); // HSB for vibrant and intuitive color manipulation

  // Initialize audio input
  mic = new p5.AudioIn();
  mic.start();

  // Define colors inspired by the image's rich palette
  trunkColor = color(40, 50, 90); // Golden-ish brown for the trunk, high brightness
  leafColors = [
    color(100, 80, 70), // Vibrant Green
    color(0, 90, 85),   // Bright Red/Orange
    color(200, 80, 75), // Deep Teal
    color(270, 70, 80), // Purple
    color(45, 90, 90),   // Golden Yellow
    color(300, 70, 70)  // Magenta
  ];
  mandalaBaseColors = [
    color(270, 60, 50, 80), // Darker Purple
    color(200, 50, 40, 70), // Darker Teal
    color(30, 70, 60, 90),  // Gold/Orange
    color(150, 60, 50, 75)  // Deep Green
  ];

  // Initialize particles for the 'energy' or 'leaves' effect
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  background(0); // Black background to make the vibrant colors pop

  // Get microphone input for audio reactivity
  let volume = mic.getLevel();
  let volumeFactor = map(volume, 0, 1, 0.5, 2.0); // Affects size, speed, etc.

  // Update meditation text periodically
  phraseTimer++;
  if (phraseTimer % 300 === 0) {
    phraseIndex = (phraseIndex + 1) % meditationPhrases.length;
    document.getElementById("meditationText").innerText = meditationPhrases[phraseIndex];
  }

  // Translate to the center of the canvas to simplify radial drawing
  translate(width / 2, height / 2);

  // --- Mandala Outer Radiance ---
  // This section draws the outer, intricate, radially symmetric patterns of the mandala.
  // mouseX controls the color shift, mouseY controls the size and spread of the petals.
  let mandalaBaseRadius = min(width, height) * 0.45; // Max radius for the mandala elements
  let numMandalaPetals = 8; // Number of main radial segments, mirroring the image's structure
  let petalHueOffset = map(mouseX, 0, width, -40, 40); // MouseX shifts the hue of mandala elements
  let petalSizeFactor = map(mouseY, 0, height, 0.5, 1.2); // MouseY changes petal size/spread

  for (let i = 0; i < numMandalaPetals; i++) {
    push(); // Isolate transformations for each petal
    // Rotate for radial symmetry, adding a subtle animation and mouse-driven rotation
    rotate(i * (360 / numMandalaPetals) + sin(frameCount * 0.01 + i) * 5 + map(mouseX, 0, width, -15, 15));

    // Draw multiple layers of petal-like shapes for depth
    for (let j = 0; j < 3; j++) {
      let currentHue = (hue(mandalaBaseColors[j % mandalaBaseColors.length]) + petalHueOffset) % 360;
      if (currentHue < 0) currentHue += 360; // Ensure hue stays within 0-360
      let currentSaturation = saturation(mandalaBaseColors[j % mandalaBaseColors.length]);
      let currentBrightness = brightness(mandalaBaseColors[j % mandalaBaseColors.length]);
      let currentAlpha = alpha(mandalaBaseColors[j % mandalaBaseColors.length]);

      fill(currentHue, currentSaturation, currentBrightness, currentAlpha);
      noStroke();

      // Calculate radii and control points for bezier curves
      let outerRad = mandalaBaseRadius * (0.8 + j * 0.05) * petalSizeFactor;
      let innerRad = mandalaBaseRadius * (0.3 + j * 0.05) * petalSizeFactor;
      let controlPointOffset = mandalaBaseRadius * 0.1 * petalSizeFactor;

      // Draw a "petal" shape using bezier curves to give it a organic, flowing look
      beginShape();
      vertex(0, innerRad); // Tip of the inner part of the petal
      bezierVertex(controlPointOffset, innerRad + controlPointOffset * 0.5, // Control points for left curve
                   controlPointOffset * 0.8, outerRad * 0.9,
                   0, outerRad); // Tip of the outer part of the petal
      bezierVertex(-controlPointOffset * 0.8, outerRad * 0.9, // Control points for right curve
                   -controlPointOffset, innerRad + controlPointOffset * 0.5,
                   0, innerRad); // Back to the inner tip
      endShape(CLOSE);
    }
    pop(); // Restore previous transformations
  }

  // --- Central Mandala Glow/Pattern ---
  // A glowing, pulsating center for the mandala, influenced by mouse movement.
  let centralGlowRadius = min(width, height) * 0.3;
  let glowSaturation = map(mouseX, 0, width, 50, 100); // MouseX affects central glow vibrancy
  let glowBrightness = map(mouseY, 0, height, 40, 90); // MouseY affects central glow brightness

  for (let i = 0; i < 5; i++) {
    let hueValue = (200 + i * 10 + frameCount * 0.1) % 360; // Shifting teal/blue hue for the glow
    fill(hueValue, glowSaturation, glowBrightness, (5 - i) * 10);
    noStroke();
    ellipse(0, 0, centralGlowRadius + i * 15); // Draw concentric ellipses for a glowing effect
  }

  // --- Tree of Life ---
  // This section draws the fractal tree.
  // mouseX controls the branching angle (how wide branches spread).
  // mouseY controls the recursion depth (how detailed/dense the tree is).
  push(); // Isolate transformations for the tree
  // Move the origin to the base of the tree (relative to the canvas center)
  translate(0, height * 0.25); // Tree base is roughly at (width/2, height * 0.75) from top-left

  let baseLength = min(width, height) * 0.15; // Initial length of the main trunk
  let branchAngle = map(mouseX, 0, width, 5, 45); // MouseX controls the branch angle (5 to 45 degrees)
  let currentRecursionDepth = floor(map(mouseY, 0, height, 4, 8)); // MouseY controls tree depth (4 to 8 levels)

  stroke(trunkColor);
  strokeWeight(2);
  line(0, 0, 0, -baseLength); // Draw the main trunk
  translate(0, -baseLength); // Move to the end of the trunk for subsequent branching
  drawBranch(baseLength * 0.7, currentRecursionDepth, branchAngle); // Start recursive branching
  pop(); // Restore previous transformations

  // --- Leaves/Energy Particles ---
  // A particle system representing the vibrant leaves or spiritual energy radiating from the tree.
  // mouseX influences particle speed, mouseY influences their spread.
  let leafConcentrationX = 0;
  // Position particles around the tree's canopy area
  let leafConcentrationY = -baseLength * 0.7; // Roughly 70% up the initial trunk length
  let leafSpread = map(mouseY, 0, height, min(width, height) * 0.1, min(width, height) * 0.25);
  let particleSpeedFactor = map(mouseX, 0, width, 0.5, 2.0); // MouseX affects particle speed

  for (let i = 0; i < particles.length; i++) {
    particles[i].update(leafConcentrationX, leafConcentrationY, leafSpread, particleSpeedFactor);
    particles[i].display(leafColors);
  }
}

// Recursive function to draw the fractal branches
function drawBranch(len, level, branchAngle) {
  if (level > 0) {
    let branchThickness = map(level, 0, 8, 0.5, 2); // Thicker branches at lower recursion levels
    strokeWeight(branchThickness);

    // Left branch
    push();
    rotate(-branchAngle); // Rotate left
    stroke(trunkColor);
    line(0, 0, 0, -len); // Draw branch segment
    translate(0, -len); // Move to the end of the new branch
    drawBranch(len * 0.7, level - 1, branchAngle); // Recursive call for next level
    pop();

    // Right branch
    push();
    rotate(branchAngle); // Rotate right
    stroke(trunkColor);
    line(0, 0, 0, -len); // Draw branch segment
    translate(0, -len); // Move to the end of the new branch
    drawBranch(len * 0.7, level - 1, branchAngle); // Recursive call for next level
    pop();
  }
}

// Particle class to represent individual leaves or energy points
class Particle {
  constructor() {
    // Initial random position and velocity
    this.pos = createVector(random(-50, 50), random(-50, 50));
    this.vel = createVector(random(-1, 1), random(-1, 1));
    this.acc = createVector(0, 0);
    this.lifespan = 255; // Transparency fades as lifespan decreases
    this.size = random(2, 5);
    this.initialPosOffset = createVector(random(-1, 1), random(-1, 1)); // For subtle movement variation
  }

  // Update particle's position, velocity, and lifespan
  update(originX, originY, spread, speedFactor) {
    // Add a slight "breathing" or "floating" effect
    let breath = sin(frameCount * 0.05 + this.initialPosOffset.x * 10) * 0.5;
    this.acc.set(random(-0.1, 0.1), random(-0.1, 0.1) + breath * 0.01);

    this.vel.add(this.acc);
    this.vel.limit(2 * speedFactor); // Speed is influenced by mouseX
    this.pos.add(this.vel);
    this.lifespan -= 2;

    // Reset particle if it dies or goes too far from the origin
    if (this.lifespan <= 0 || dist(this.pos.x, this.pos.y, originX, originY) > spread * 1.5) {
      this.reset(originX, originY, spread);
    }
  }

  // Reset particle to a new random position near the origin
  reset(originX, originY, spread) {
    this.pos = createVector(originX + random(-spread, spread), originY + random(-spread, spread));
    this.vel = createVector(random(-0.5, 0.5), random(-0.5, 0.5));
    this.lifespan = 255;
    this.size = random(2, 5);
  }

  // Display the particle
  display(colors) {
    noStroke();
    // Pick a random color from the defined leafColors array
    let col = colors[floor(random(colors.length))];

    // Adjust color vibrancy dynamically based on mouse position
    let saturationBoost = map(mouseX, 0, width, 0, 30);
    let brightnessBoost = map(mouseY, 0, height, 0, 20);
    let currentHue = hue(col);
    let currentSaturation = constrain(saturation(col) + saturationBoost, 0, 100);
    let currentBrightness = constrain(brightness(col) + brightnessBoost, 0, 100);

    // Fill with the chosen color, fading out with lifespan
    fill(currentHue, currentSaturation, currentBrightness, map(this.lifespan, 0, 255, 0, 100));
    ellipse(this.pos.x, this.pos.y, this.size);
  }
}

function keyPressed() {
  if (key === 'L' || key === 'l') {
    trunkColor = color(40, 50, 90); // cálido
    leafColors = [color(45, 90, 90), color(100, 80, 70)];
  } else if (key === 'D' || key === 'd') {
    trunkColor = color(200, 50, 40); // frío
    leafColors = [color(270, 70, 80), color(0, 90, 85)];
  } else if (key === 'S' || key === 's') {
    saveCanvas('mandala_tree', 'png');
  }
}