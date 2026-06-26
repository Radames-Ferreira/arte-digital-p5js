let r, g, b;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(18, 18, 20);
  r = random(255);
  g = random(255);
  b = random(255);
}

function draw() {
  background(18, 18, 20, 20); 
  
  let diametro = dist(pmouseX, pmouseY, mouseX, mouseY) + 10;
  
  noStroke();
  fill(r, g, b, 150);
  circle(mouseX, mouseY, diametro);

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

function mousePressed() {
  if (!(mouseX > 25 && mouseX < 245 && mouseY > 25 && mouseY < 153)) {
    r = random(255);
    g = random(255);
    b = random(255);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}