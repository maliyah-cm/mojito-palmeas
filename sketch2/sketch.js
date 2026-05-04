//Cited Code to help create this p5.js sketch:

//Prompt(s): 1) How would I write this code to
//let me wrap my text so that "tranquilidad" is
//below "LUGAR DE ALEGRÍA"? Based on my figma
//sketch it should look like this.

//2) I want to integrate this wave effect from the example I just gave
//you to my own code, without having to drastically change the work
//I've already done. Can you show me, WITH COMMENTS in the code,
//how I would go about doing this in the most effiecient way possible?

//3) How do i make a wavy mirage effect to text in p5.js?

//AI tool: Claude, version Sonnet 4.6 & Google Gemini
//Portions of the code from AI: Lines 21, 31, & 46-52

//Wavy text visual interaction page
//Maliyah Miller

//variable(s)
let font;
let mask;

//always load images and fonts and music into preload so it's ready to go before js runs the code//

function preload() {
  font = loadFont("MojitoMainBlack.ttf");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  mask = createGraphics(windowWidth, windowHeight);

  //offscreen graphics buffer for the wave effect to take place later
  //in draw.
  mask.background("#FF4960");
  mask.fill("#FFED28");
  mask.textFont(font);
  mask.textSize(160);
  mask.textWrap(CHAR);
  mask.textAlign(CENTER, CENTER);
  mask.text(
    "LUGAR DE ALEGRÍA, TRANQUILIDAD.",
    width / 2 - 650,
    height / 2,
    1360
  );
}

function draw() {
  // background('#FF4960');
  let waveScale = 0.04;
  let waveLevel = 12;

  for (let y = 0; y < mask.height; y++) {
    let xOffset = sin(y * waveScale + frameCount * -0.2) * waveLevel;

    image(mask.get(0, y, mask.width, 1), xOffset, y);
  }
}
