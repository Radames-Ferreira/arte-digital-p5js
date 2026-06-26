let bolhas = [];
let peixes = [];

function setup() {
  createCanvas(windowWidth, windowHeight);

  // bolhas
  for (let i = 0; i < 40; i++) {
    bolhas.push({
      x: random(width),
      y: random(height),
      r: random(4, 12),
      speed: random(0.5, 2)
    });
  }

  // peixes
  for (let i = 0; i < 8; i++) {
    peixes.push({
      x: random(width),
      y: random(height),
      vx: random(-1, 1),
      vy: random(-0.5, 0.5)
    });
  }
}

function draw() {

  // fundo oceano animado
  let blue = map(sin(frameCount * 0.01), -1, 1, 20, 50);
  background(0, 0, blue + 30);

  // ondas
  noFill();
  stroke(0, 173, 181, 40);

  for (let i = 0; i < height; i += 25) {
    beginShape();
    for (let x = 0; x < width; x += 25) {
      let y = i + sin(x * 0.02 + frameCount * 0.05) * 12;
      vertex(x, y);
    }
    endShape();
  }

  // bolhas
  noStroke();
  for (let b of bolhas) {
    fill(180, 220, 255, 160);
    circle(b.x, b.y, b.r);

    b.y -= b.speed;

    if (b.y < -10) {
      b.y = height + 10;
      b.x = random(width);
    }
  }

  // peixes
  for (let f of peixes) {

    f.x += f.vx;
    f.y += f.vy;

    // atrito (evita movimento infinito instável)
    f.vx *= 0.98;
    f.vy *= 0.98;

    // leve movimento natural (nadando)
    f.vx += random(-0.02, 0.02);
    f.vy += random(-0.02, 0.02);

    // desenho do peixe
    noStroke();
    fill(255, 200, 100);

    ellipse(f.x, f.y, 30, 15);
    triangle(f.x - 15, f.y, f.x - 25, f.y - 8, f.x - 25, f.y + 8);

    // tela infinita
    if (f.x < 0) f.x = width;
    if (f.x > width) f.x = 0;
    if (f.y < 0) f.y = height;
    if (f.y > height) f.y = 0;
  }

  // correnteza do mouse
  fill(0, 173, 181, 25);
  circle(mouseX, mouseY, 140);

  // textos
  fill(0, 173, 181);
  textSize(48);
  textAlign(CENTER, CENTER);
  text("Mini-Jogos", width / 2, 120);

  fill(180);
  textSize(22);
  text("Escolha um jogo", width / 2, 170);

  desenharBotoes();

  fill(200);
  textSize(16);
  textAlign(CENTER);
  text("Clique para espantar os peixes 🐟", width / 2, height - 30);
}

function desenharBotoes() {

  textAlign(LEFT, CENTER);
  textSize(22);

  // Piano Visual
  fill(25, 25, 40);
  stroke(0, 173, 181);
  strokeWeight(4);
  rect(width / 2 - 220, 230, 440, 80, 20);

  noStroke();
  fill(255);
  text("Piano Visual", width / 2 - 130, 270);

  // Estourar Balões
  fill(25, 25, 40);
  stroke(0, 173, 181);
  strokeWeight(4);
  rect(width / 2 - 220, 330, 440, 80, 20);

  noStroke();
  fill(255);
  text("Estourar Baloes", width / 2 - 145, 370);
}

// interação: peixes fogem ao clique
function mouseClicked() {

  for (let f of peixes) {

    let d = dist(mouseX, mouseY, f.x, f.y);

    if (d < 150) {
      let ang = atan2(f.y - mouseY, f.x - mouseX);

      // impulso único (fuga real)
      f.vx += cos(ang) * 6;
      f.vy += sin(ang) * 6;
    }
  }

  // navegação
  if (
    mouseX > width / 2 - 220 &&
    mouseX < width / 2 + 220 &&
    mouseY > 230 &&
    mouseY < 310
  ) {
    window.location.href = "piano.html";
  }

  if (
    mouseX > width / 2 - 220 &&
    mouseX < width / 2 + 220 &&
    mouseY > 330 &&
    mouseY < 410
  ) {
    window.location.href = "baloes.html";
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}