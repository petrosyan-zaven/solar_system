/**
 * Main script file for the Solar System animation.
 * Handles canvas initialization, entity creation (stars, asteroids, planets),
 * and the main animation loop.
 */
let isShowOrbit = false;
const asteroidArr = [];
const starsArr = [];
let starsCount = 120;
let asteroidsCount = 30;
let isAnimate = false;


// Define the maximum orbit dimensions relative to the canvas size

const mainParams = {
  canvasW: innerWidth,
  canvasH: innerHeight,
  maxOrbitX: innerWidth * 0.4,
  maxOrbitY: innerHeight * 0.43,
  sunX: innerWidth / 2,
  sunY: innerHeight / 2,
}

const planetsParams = {
  mercuryRadiusX: mainParams.maxOrbitX * 0.28,
  mercuryRadiusY: mainParams.maxOrbitY * 0.3,
  venusRadiusX: mainParams.maxOrbitX * 0.37,
  venusRadiusY: mainParams.maxOrbitY * 0.39,
  earthRadiusX: mainParams.maxOrbitX * 0.62,
  earthRadiusY: mainParams.maxOrbitY * 0.61,
  marsRadiusX: mainParams.maxOrbitX * 0.82,
  marsRadiusY: mainParams.maxOrbitY * 0.82,
  jupiterRadiusX: mainParams.maxOrbitX,
  jupiterRadiusY: mainParams.maxOrbitY,
}


createCanvas(mainParams.canvasW, mainParams.canvasH);
background("rgb(9, 9, 57)");

// Define regions for star distribution to ensure they cover the screen
const regions = [
  { minW: 0, maxW: mainParams.maxOrbitX, minH: 0, maxH: mainParams.maxOrbitY },
  { minW: mainParams.maxOrbitX, maxW: mainParams.canvasW, minH: 0, maxH: mainParams.maxOrbitY },
  { minW: 0, maxW: mainParams.maxOrbitX, minH: mainParams.maxOrbitY, maxH: mainParams.canvasH },
  { minW: mainParams.maxOrbitX, maxW: mainParams.canvasW, minH: mainParams.maxOrbitY, maxH: mainParams.canvasH },
];


// Initialize stars and distribute them across the defined regions
for (let i = 0; i < starsCount; i++) {
  const region = regions[i % 4];
  const sX = getRandomInt(region.minW, region.maxW);
  const sY = getRandomInt(region.minH, region.maxH);
  const size = getRandomInt(7, 25);

  starsArr.push(new Star(sX, sY, size));
}


// Initialize asteroids with random properties
for (let i = 0; i < asteroidsCount; i++) {
  const rX = getRandomInt(planetsParams.marsRadiusX, planetsParams.jupiterRadiusX);//is the range where the asteroids should be located
  const rY = getRandomInt(planetsParams.marsRadiusY, planetsParams.jupiterRadiusY);
  const speed = Math.random() * 0.04;
  const size = getRandomInt(10, 40);
  const direction = Math.random() > 0.5 ? "left" : "right";

  asteroidArr.push(new Asteroid({ speed, size, direction, rX, rY }));
}


// Configuration for all planets in the solar system
const planetsArr = [
  new Planet({
    name: "Mercury",
    emoji: "🔴",
    size: 15,
    radiusX: planetsParams.mercuryRadiusX,
    radiusY: planetsParams.mercuryRadiusY,
    speed: 0.06,
    direction: "right",
    initialAngle: 2,
  }),

  new Planet({
    name: "Venus",
    emoji: "🌑",
    size: 35,
    radiusX: planetsParams.venusRadiusX,
    radiusY: planetsParams.venusRadiusY,
    speed: 0.04,
    direction: "right",
    initialAngle: 0.2,
  }),

  new Planet({
    name: "Earth",
    emoji: "🌎",
    size: 40,
    radiusX: planetsParams.earthRadiusX,
    radiusY: planetsParams.earthRadiusY,
    speed: 0.03,
    direction: "left",
    hasMoon: true,
    initialAngle: 0,
  }),

  new Planet({
    name: "Mars",
    emoji: "🔘",
    size: 20,
    radiusX: planetsParams.marsRadiusX,
    radiusY: planetsParams.marsRadiusY,
    speed: 0.02,
    direction: "right",
    initialAngle: 0.2,
  }),

  new Planet({
    name: "Jupiter",
    emoji: "🪐",
    size: 70,
    radiusX: planetsParams.jupiterRadiusX,
    radiusY: planetsParams.jupiterRadiusY,
    speed: 0.009,
    direction: "right",
    initialAngle: 0.6,
  }),
];

// Main animation loop
setInterval(() => {
  erase();

  goTo(mainParams.sunX - 50, mainParams.sunY + 50);
  text("☀️", 100);

  if (isShowOrbit) {
    goTo(mainParams.sunX, mainParams.sunY);
    width(0.2);
    color("gray");
    planetsArr.forEach((planet) => {
      drawEllipse(planet.radiusX, planet.radiusY);
    });

    asteroidArr.forEach((ast) => ast.animate());
  }

  if (isAnimate) {
    planetsArr.forEach((planet) => planet.animate());
  }
  else {

    planetsArr.forEach((planet) => {
      const x = planet.centerX + planet.radiusX * Math.cos(planet.initialAngle);
      const y = planet.centerY + planet.radiusY * Math.sin(planet.initialAngle);
      planet.draw(x, y);
    })
    starsArr.forEach((star) => star.draw())
  }

}, 16);

