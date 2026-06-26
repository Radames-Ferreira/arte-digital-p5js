let gotas = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  for (let i = 0; i < 100; i++) {
    gotas.push({
      x: random(width),
      y: random(-height, 0),
      velocidade: random(4, 10),
      tamanho: random(10, 20)
    });
  }
}

function draw() {
  background(10, 15, 30, 60);

  let vento = map(mouseX, 0, width, -5, 5);

  stroke(138, 43, 226, 150);
  strokeWeight(2);

  for (let i = 0; i < gotas.length; i++) {
    let g = gotas[i];
    line(g.x, g.y, g.x + vento, g.y + g.tamanho);
    
    g.y += g.velocidade;
    g.x += vento;
    
    if (g.y > height || g.x > width + 50 || g.x < -50) {
      g.y = random(-50, 0);
      g.x = random(width);
    }
  }

  noStroke();
  fill(255, 180);
  textSize(15);
  textAlign(CENTER, BOTTOM);
  text("Mova o mouse para controlar o vento", width/2, height - 20);

  desenharBotoes();
}

function desenharBotoes() {
  textAlign(LEFT, CENTER);
  textSize(17);

  fill(25, 25, 40);
  stroke(0, 173, 181);
  strokeWeight(4);
  rect(25, 5, 220, 58, 15);
  
  noStroke();
  fill(255);
  text("Voltar ao Inicio", 70, 35);
}

function mouseClicked() {
  if (mouseX > 25 && mouseX < 220 && mouseY > 5 && mouseY < 68) {
    window.location.href = "index.html";
    return;
  }

  if (mouseX > 25 && mouseX < 250 && mouseY > 5 && mouseY < 55) {
    window.location.href = "index.html";
    return;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}