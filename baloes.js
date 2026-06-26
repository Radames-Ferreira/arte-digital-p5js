let baloes = [];
let pontos = 0;

let oscEstalo, oscRuido, envEstalo, envRuido;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  oscEstalo = new p5.Oscillator('sine');
  oscEstalo.start();
  oscEstalo.amp(0);
  oscEstalo.freq(800);

  envEstalo = new p5.Env();
  envEstalo.setADSR(0.001, 0.03, 0.0, 0.01);
  envEstalo.setRange(0.6, 0);

  oscRuido = new p5.Oscillator('noise');
  oscRuido.start();
  oscRuido.amp(0);

  envRuido = new p5.Env();
  envRuido.setADSR(0.005, 0.08, 0.0, 0.05);
  envRuido.setRange(0.4, 0);
  
  for (let i = 0; i < 5; i++) {
    baloes.push({
      x: random(100, windowWidth - 100),
      y: random(height, height + 300),
      tamanho: random(60, 90),
      velocidade: random(2, 5),
      cor: color(random(100, 255), random(100, 255), random(100, 255))
    });
  }
}

function draw() {
  background(25, 25, 35);

  fill(255);
  noStroke();
  textSize(26);
  textFont('sans-serif');
  textAlign(LEFT);
  text("Baloes Estourados: " + pontos, 1000, 90);

  for (let i = 0; i < baloes.length; i++) {
    let b = baloes[i];
    
    stroke(255, 80);
    strokeWeight(2);
    line(b.x, b.y, b.x, b.y + b.tamanho);
    
    fill(b.cor);
    noStroke();
    circle(b.x, b.y, b.tamanho);
    
    b.y -= b.velocidade;

    if (b.y < -b.tamanho) {
      resetBalao(b);
    }
  }

  desenharBotoes();
}

function desenharBotoes() {

  fill(100, 40, 55);
  rect(20, 5, 160, 50, 12);
  fill(255);
  text("Inicio", 65, 37);
}

function mouseClicked() {
  if (mouseX > 25 && mouseX < 180 && mouseY > 5 && mouseY < 50) {
    window.location.href = "index.html";
    return;
  }

  if (mouseX > 25 && mouseX < 200 && mouseY > 5 && mouseY < 5) {
    window.location.href = "index.html";
    return;
  }
}

function mousePressed() {
  userStartAudio();

  for (let i = 0; i < baloes.length; i++) {
    let b = baloes[i];
    let d = dist(mouseX, mouseY, b.x, b.y);
    
    if (d < b.tamanho / 2) {
      pontos++;
      envEstalo.play(oscEstalo, 0, 0);
      envRuido.play(oscRuido, 0, 0);
      resetBalao(b);
    }
  }
}

function resetBalao(b) {
  b.y = random(height + 50, height + 300);
  b.x = random(100, width - 100);
  b.velocidade = random(2, 6);
  b.tamanho = random(60, 90);
  b.cor = color(random(100, 255), random(100, 255), random(100, 255));
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}