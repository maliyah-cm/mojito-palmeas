//Cited code to correct p5.js errors in intial code lines
//Prompt(s): 1) This code is supposed have the images act like
//a stamp but they don't stay on screen when the mouse is clicked.
//This is what I've done so far, LEAVE COMMENTS in the code
//so I can learn, and can you use the variables I've established?

//AI tool: Claude, version Sonnet 4.6
//Portions of the code from AI: Lines 26, 36-37, 51-52, & 70-74

//calming stamps sketch
//Maliyah Miller

//variables
let font;

//stamp random - list of emoji images
let randomEmoji = ["habiscus.png", "conch.png", "sunshine.png", "island.png"];
let rEmoji = [];

//stamp variables
let sunshine;
let island;
let conch;
let habiscus;

let stamps = [];

function preload() {
  font = loadFont("MojitoMainBlack.ttf");
  //loading images in preload with each of it's variables
  habiscus = loadImage("habiscus.png");
  conch = loadImage("conch.png");
  sunshine = loadImage("sunshine.png");
  island = loadImage("island.png");

  for (let i = 0; i < randomEmoji.length; i++) {
    rEmoji[i] = loadImage(randomEmoji[i]);
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  //page background
  fill("#00CDAD");
  rect(0, 0, windowWidth, windowHeight);

  imageMode(CENTER);
  for (let i = 0; i < stamps.length; i++) {
    image(stamps[i].img, stamps[i].x, stamps[i].y);
  }

  //poem text line & styling
  fill("white");
  textFont(font);
  textSize(50);
  textWrap(CHAR);
  textAlign(CENTER, CENTER);

  //poem line of text
  text(
    "LA LARGA ESPERA DE LAS VACACIONES Y EL DESCANSO ESTÁ LLEGANDO.",
    width / 2 - 350,
    height / 2,
    830
  );
}

function mousePressed() {
  imageMode(CENTER);
  let randomIndex = floor(random(rEmoji.length));
  let randomImg = rEmoji[randomIndex];

  stamps.push({
    img: randomImg,
    x: mouseX,
    y: mouseY,
  });
}
