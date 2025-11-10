const canvasW = innerWidth;
const canvasH = innerHeight;
const sX = canvasW / 2;
const sY = canvasH / 2;
let isShowOrbit = false;
const asteroidArr = [];
const starsArr = [];

let isAnimate = false;

createCanvas(canvasW, canvasH);
background("rgb(9, 9, 57)");



const regions = [

  { minW: 0, maxW: sX - 300, minH: 0, maxH: sY - 200 },
  { minW: sX + 300, maxW: canvasW, minH: 0, maxH: sY - 200 },
  { minW: 0, maxW: sX - 300, minH: sY + 200, maxH: canvasH },
  { minW: sX + 300, maxW: canvasW, minH: sY + 200, maxH: canvasH },
];

for (let i = 0; i < 120; i++) {
  const region = regions[i % 4];
  const sX = getRandomInt(region.minW, region.maxW);
  const sY = getRandomInt(region.minH, region.maxH);
  const size = getRandomInt(7, 15);

  starsArr.push(new Star(sX, sY, size));
}


for (let i = 0; i < 30; i++) {
  const rX = getRandomInt(470, 560);
  const rY = getRandomInt(340, 400);
  const speed = Math.random() * 0.03 + 0.01;
  const size = getRandomInt(10, 40);
  const direction = Math.random() > 0.5 ? "left" : "right";

  asteroidArr.push(new Asteroid({ speed, size, direction, rX, rY }));
}

const planetsArr = [
  new Planet({
    name: "Mercury",
    emoji: "🔴",
    size: 15,
    centerX: sX - 7.5,
    centerY: sY + 7.5,
    radiusX: 170,
    radiusY: 130,
    speed: 0.06,
    direction: "right",
    initialAngle: 0.5,
  }),

  new Planet({
    name: "Venus",
    emoji: "🌑",
    size: 35,
    centerX: sX - 17.5,
    centerY: sY + 17.5,
    radiusX: 220,
    radiusY: 170,
    speed: 0.04,
    direction: "right",
    initialAngle: 0.2,
  }),

  new Planet({
    name: "Earth",
    emoji: "🌎",
    size: 40,
    centerX: sX - 20,
    centerY: sY + 20,
    radiusX: 340,
    radiusY: 240,
    speed: 0.03,
    direction: "left",
    hasMoon: true,
    initialAngle: 0,
  }),

  new Planet({
    name: "Mars",
    emoji: "🔘",
    size: 20,
    centerX: sX - 10,
    centerY: sY + 10,
    radiusX: 460,
    radiusY: 330,
    speed: 0.02,
    direction: "right",
    initialAngle: 0.2,
  }),

  new Planet({
    name: "Jupiter",
    emoji: "🪐",
    size: 80,
    centerX: sX - 40,
    centerY: sY + 40,
    radiusX: 550,
    radiusY: 390,
    speed: 0.009,
    direction: "right",
    initialAngle: 0.6,
  }),
];

setInterval(() => {
  erase();

  goTo(sX - 50, sY + 50);
  text("☀️", 90);

  if (isShowOrbit) {
    goTo(sX, sY);
    width(0.2);
    color("gray");
    drawEllipse(170, 130);
    drawEllipse(220, 170);
    drawEllipse(340, 240);
    drawEllipse(460, 330);
    drawEllipse(550, 390);

    asteroidArr.forEach((ast) => ast.animate());
  }

  if (isAnimate) {   
    planetsArr.forEach((planet) => planet.animate());
  }
   else {
    console.log(planetsArr);
    
     planetsArr.forEach((planet) => {
     const x = planet.centerX + planet.radiusX * Math.cos(planet.initialAngle);
     const y = planet.centerY + planet.radiusY * Math.sin(planet.initialAngle);
     planet.draw(x, y);
    })
    starsArr.forEach((star) => star.draw() )
  }

}, 16);

