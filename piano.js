let totalTeclas = 5;
let larguraTecla;

let osc, envelope;
let frequencias = [261.63, 293.66, 329.63, 349.23, 392.00];
let ultimaTeclaTocada = -1;

function setup() {
  createCanvas(windowWidth, windowHeight);
  larguraTecla = windowWidth / totalTeclas;

  osc = new p5.Oscillator('triangle'); 
  osc.start();
  osc.amp(0);

  envelope = new p5.Env();
  envelope.setADSR(0.05, 0.1, 0.5, 0.4);
  envelope.setRange(0.6, 0);
}

function draw() {
  background(18, 18, 20);

  let cores = [
    [0, 173, 181],
    [63, 81, 181],
    [103, 58, 183],
    [156, 39, 176],
    [233, 30, 99]
  ];

  let teclaAtualHover = -1;

  for (let i = 0; i < totalTeclas; i++) {
    let xPos = i * larguraTecla;
    if (mouseX > xPos && mouseX < xPos + larguraTecla) {
      teclaAtualHover = i;
    }
  }

  for (let i = 0; i < totalTeclas; i++) {
    let xPos = i * larguraTecla;

    if (teclaAtualHover === i) {
      if (mouseIsPressed) {
        fill(cores[i][0], cores[i][1], cores[i][2], 255);
        rect(xPos, 40, larguraTecla, height - 40);
        
        if (ultimaTeclaTocada !== i) {
          userStartAudio(); 
          osc.freq(frequencias[i]);
          envelope.play(osc, 0, 0.1);
          ultimaTeclaTocada = i;
        }
      } else {
        fill(cores[i][0], cores[i][1], cores[i][2], 180);
        rect(xPos, 0, larguraTecla, height);
      }
    } else {
      fill(cores[i][0], cores[i][1], cores[i][2], 50);
      rect(xPos, 0, larguraTecla, height);
    }

    stroke(255, 40);
    strokeWeight(2);
    line(xPos, 0, xPos, height);
  }

  desenharBotoes();

  if (!mouseIsPressed) {
    ultimaTeclaTocada = -1;
  }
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
  text("Voltar ao Inicio", 65, 35);
}

function mouseClicked() {
  if (mouseX > 25 && mouseX < 245 && mouseY > 5 && mouseY < 63) {
    window.location.href = "index.html";
    return;
  }

  if (mouseX > 25 && mouseX < 245 && mouseY > 5 && mouseY < 5) {
    window.location.href = "index.html";
    return;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  larguraTecla = windowWidth / totalTeclas;
}