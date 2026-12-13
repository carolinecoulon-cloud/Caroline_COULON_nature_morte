let img; 
let img2;
let img3;
let img4;
let nbrPixel = 20;

async function setup() {
    
//création du Canvas
createCanvas(windowWidth,windowHeight);


//charger l'image
 angleMode(DEGREES); 
imageMode(CENTER);
  img = await loadImage("images/fraise_rig.PNG"); 
  img2 = await loadImage("images/orange_rig.PNG"); 
img3 = await loadImage("images/banane_rig.PNG"); 
img4 = await loadImage("images/kiwi_rig.PNG");

  
 background(255); 
frameRate(100);

 // redimensionnement des images
  img2.resize(200,0)
   img.resize(200,0)
    img4.resize(200,0)
    img3.resize(200,0)



}

function draw(){
  // calcul aléatoire d'une position :
  let x = random(width);
  let y = random(height);
  let dimension = 30;
  
  // fragmentation
  frag = get(x, y, dimension, dimension);

  //Dessiner le fragment
  image(frag, x, y);

 
 
  let ecran = get();
  //réduire aléatoirement la taille de la copie :
  ecran.resize(width - random(200), 0); 
  image(ecran, width / 2, height / 2, width, height);
}


tint(130, 255,250,200); 
blendMode(BLEND); 
filter(POSTERIZE, 7); 




function mousePressed() {
let aleatoire = random(1);
  if (aleatoire < 0.2) {
    dessin();
  } else if (aleatoire >= 0.2 && aleatoire < 0.4) {
    dessin2();
  } else if (aleatoire >= 0.4 && aleatoire < 0.7) {
    dessin3();
  } else {
    dessin4();
  }
  
}



function dessin() {

  push();
  filter(POSTERIZE, 10);
  blendMode(BLEND); 
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img, 50, 70);
  pop();
}

function dessin2() {

  push();
  blendMode(BLEND); 
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img2, 50, 70);
  pop();
}

function dessin3() {

  push();
  filter(POSTERIZE, 10);
  blendMode(BLEND); 
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img3, 50, 70);
  pop();
}


function dessin4() {

  push();
  filter(POSTERIZE, 10);
  blendMode(BLEND);
  translate(mouseX, mouseY);
  rotate(random(360));
  image(img4, 50, 70);
  pop();
}