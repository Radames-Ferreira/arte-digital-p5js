let roboX, roboY;
let temaClaro = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

  roboX = width / 2;
  roboY = height / 2;
}

function draw() {

  if (temaClaro) {
    background(230);
  } else {
    background(18, 18, 28);
  }

  fill(0, 173, 181);
  textSize(52);
  textAlign(CENTER, CENTER);
  text("Laboratório Interativo", width / 2, 140);

  fill(180);
  textSize(24);
  text("Escolha uma categoria para explorar", width / 2, 200);

  desenharBotoes();

  desenharRobo();

  fill(150);
  textSize(16);
  textAlign(CENTER);
  text("Pressione T para alternar entre tema claro e escuro", width / 2, height - 30);
}

function desenharBotoes() {

  textAlign(LEFT, CENTER);
  textSize(24);

  let hoverNatureza =
    mouseX > width / 2 - 230 &&
    mouseX < width / 2 + 230 &&
    mouseY > 260 &&
    mouseY < 350;

  let hoverJogos =
    mouseX > width / 2 - 230 &&
    mouseX < width / 2 + 230 &&
    mouseY > 380 &&
    mouseY < 470;

  // Botão Natureza
  fill(hoverNatureza ? color(0, 120, 140) : color(25, 25, 40));
  stroke(0, 173, 181);
  strokeWeight(5);

  rect(
    width / 2 - (hoverNatureza ? 240 : 230),
    hoverNatureza ? 255 : 260,
    hoverNatureza ? 480 : 460,
    hoverNatureza ? 100 : 90,
    20
  );

  noStroke();
  fill(255);
  text(
    "Fenômenos da Natureza",
    width / 2 - 195,
    hoverNatureza ? 305 : 305
  );

  // Botão Jogos
  fill(hoverJogos ? color(0, 120, 140) : color(25, 25, 40));
  stroke(0, 173, 181);
  strokeWeight(5);

  rect(
    width / 2 - (hoverJogos ? 240 : 230),
    hoverJogos ? 375 : 380,
    hoverJogos ? 480 : 460,
    hoverJogos ? 100 : 90,
    20
  );

  noStroke();
  fill(255);
  text(
    "Mini-Jogos",
    width / 2 - 125,
    hoverJogos ? 425 : 425
  );
}

function desenharRobo() {

  roboX = lerp(roboX, mouseX, 0.05);
  roboY = lerp(roboY, mouseY, 0.05);

  // Cabeça
  fill(180);
  stroke(80);
  strokeWeight(2);
  circle(roboX, roboY, 50);

  // Olhos
  fill(0);
  noStroke();
  circle(roboX - 10, roboY - 5, 6);
  circle(roboX + 10, roboY - 5, 6);

  // Boca
  stroke(0);
  line(roboX - 10, roboY + 10, roboX + 10, roboY + 10);

  // Antena
  stroke(180);
  line(roboX, roboY - 25, roboX, roboY - 40);

  fill(0, 173, 181);
  circle(roboX, roboY - 45, 8);
}

function keyPressed() {
  if (key === 'T' || key === 't') {
    temaClaro = !temaClaro;
  }
}

function mouseClicked() {

  if (
    mouseX > width / 2 - 230 &&
    mouseX < width / 2 + 230 &&
    mouseY > 260 &&
    mouseY < 350
  ) {
    window.location.href = "menu_natureza.html";
  }

  if (
    mouseX > width / 2 - 230 &&
    mouseX < width / 2 + 230 &&
    mouseY > 380 &&
    mouseY < 470
  ) {
    window.location.href = "menu_jogos.html";
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}