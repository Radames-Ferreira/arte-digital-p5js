function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {

  // Fundo interativo
  let r = map(mouseX, 0, width, 10, 40);
  let g = map(mouseY, 0, height, 20, 120);
  let b = map(mouseX + mouseY, 0, width + height, 40, 180);

  background(r, g, b);

  fill(0, 173, 181);
  textSize(48);
  textAlign(CENTER, CENTER);
  text("Fenomenos da Natureza", width / 2, 120);

  fill(180);
  textSize(22);
  text("Escolha um experimento", width / 2, 170);

  desenharBotoes();

  // Mensagem de interação
  fill(200);
  textSize(16);
  textAlign(CENTER);
  text(
    "Mova o mouse para alterar o ambiente da tela",
    width / 2,
    height - 30
  );
}

function desenharBotoes() {

  textAlign(LEFT, CENTER);
  textSize(22);

  // Botão Partículas
  fill(25, 25, 40);
  stroke(0, 173, 181);
  strokeWeight(4);
  rect(width / 2 - 220, 230, 440, 80, 20);

  noStroke();
  fill(255);
  text("Rastro de Particulas", width / 2 - 140, 270);

  // Botão Chuva
  fill(25, 25, 40);
  stroke(0, 173, 181);
  strokeWeight(4);
  rect(width / 2 - 220, 330, 440, 80, 20);

  noStroke();
  fill(255);
  text("Controle da Chuva", width / 2 - 155, 370);

  
 
}

function mouseClicked() {

  if (
    mouseX > width / 2 - 220 &&
    mouseX < width / 2 + 220 &&
    mouseY > 230 &&
    mouseY < 310
  ) {
    window.location.href = "particulas.html";
  }

  if (
    mouseX > width / 2 - 220 &&
    mouseX < width / 2 + 220 &&
    mouseY > 330 &&
    mouseY < 410
  ) {
    window.location.href = "chuva.html";
  }

  if (
    mouseX > 30 &&
    mouseX < 210 &&
    mouseY > 30 &&
    mouseY < 85
  ) {
    window.location.href = "index.html";
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}