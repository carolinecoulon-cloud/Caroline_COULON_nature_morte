




let img;
let img2;
let img3;
let img4;
let nbrPixel = 20;

async function setup() {
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES); //(angles calculés en degrés)
  imageMode(CENTER);

  // images
  img = await loadImage("images/fraise_esq.PNG");
  img2 = await loadImage("images/orange_esq.PNG");
  img3 = await loadImage("images/banane_esq.PNG");
  img4 = await loadImage("images/kiwi_esq.PNG");
  // redimensionnement des images
  img.resize(300, 0);
  img2.resize(200, 0);
  img4.resize(400, 0);
  background(255);
  frameRate(30);
}

function draw() {
  // points aléatoires qui viennent effacer l'image
  for (let i = 0; i <= nbrPixel; i++) {
    blendMode(ADD);
    strokeWeight(random(30));
    stroke(255, random(100));
    point(random(width), random(height));
  }

  blendMode(BLEND);
}

// aléatoire fruits en cliquant
function mousePressed() {
  let aleatoire = random(1);
  if (aleatoire < 0.4) {
    dessin();
  } else if (aleatoire < 0.8) {
    dessin2();
  } else if (aleatoire < 0.9) {
    dessin3();
  } else {
    dessin4();
  }
}

// dessin de la fraise
function dessin() {
  push();
  blendMode(BLEND);
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img, 50, 70);
  pop();
}

// dessin de l'orange
function dessin2() {
  push();
  blendMode(BLEND);
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img2, 50, 70);
  pop();
}

// dessin de la banane
function dessin3() {
  push();
  filter(POSTERIZE, 10);
  blendMode(BLEND);
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img3, 50, 70);
  pop();
}

// dessin du kiwi
function dessin4() {
  push();
  filter(POSTERIZE, 10);
  blendMode(BLEND);
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img4, 50, 70);
  pop();
}

