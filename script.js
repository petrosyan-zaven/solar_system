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
  const rX = getRandomInt(450, 500);
  const rY = getRandomInt(270, 320);
  const speed = Math.random() * 0.03 + 0.01;
  const size = getRandomInt(10, 40);
  const direction = Math.random() > 0.5 ? "left" : "right";

  asteroidArr.push(new Asteroid({ speed, size, direction, rX, rY }));
}

const planetsArr = [
  new Planet({
    name: "Mercury",
    emoji: "🔴",
    size: 30,
    centerX: sX - 20,
    centerY: sY + 20,
    radiusX: 140,
    radiusY: 100,
    speed: 0.03,
    direction: "right",
    initialAngle: 0.5,
  }),

  new Planet({
    name: "Venus",
    emoji: "🌑",
    centerX: sX - 20,
    centerY: sY + 20,
    radiusX: 180,
    radiusY: 130,
    speed: 0.03,
    direction: "right",
  }),

  new Planet({
    name: "Earth",
    emoji: "🌎",
    centerX: sX - 20,
    centerY: sY + 20,
    radiusX: 300,
    radiusY: 200,
    speed: 0.03,
    direction: "left",
    hasMoon: true,
  }),

  new Planet({
    name: "Mars",
    emoji: "🔘",
    centerX: sX - 20,
    centerY: sY + 20,
    radiusX: 400,
    radiusY: 270,
    speed: 0.03,
    direction: "right",
    initialAngle: 0.2,
  }),

  new Planet({
    name: "Jupiter",
    emoji: "🪐",
    centerX: sX - 20,
    centerY: sY + 20,
    radiusX: 480,
    radiusY: 320,
    speed: 0.03,
    direction: "right",
  }),
];

setInterval(() => {
  erase();

  goTo(sX - 50, sY + 50);
  text("☀️", 70);

  if (isShowOrbit) {
    goTo(sX, sY);
    width(0.2);
    color("gray");
    drawEllipse(140, 100);
    drawEllipse(180, 130);
    drawEllipse(300, 200);
    drawEllipse(400, 270);
    drawEllipse(480, 320);

    asteroidArr.forEach((ast) => ast.animate());
  }

  if (isAnimate) {   
    planetsArr.forEach((planet) => planet.animate());
  } else {
     console.log(planetsArr);
     planetsArr.forEach((planet) => {
     const x = planet.centerX + planet.radiusX * Math.cos(planet.initialAngle);
     const y = planet.centerY + planet.radiusY * Math.sin(planet.initialAngle);
     planet.draw(x, y);
    })
    starsArr.forEach((star) => star.draw() )
  }

}, 16);

