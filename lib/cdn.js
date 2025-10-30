// Define canvas and context globally
let canvas, ctx;
let currentAngle = 90;
let currentX, currentY;
let col;
let canvasBackupImage;
let currentWidth;

function checkCanvas() {
  if (!canvas || !ctx) {
    console.warn("Canvas or 2D context not initialized.");

    return;
  }
}

function backupCanvasAddTumoid(x = currentX,y = currentY) {
  canvasBackupImage = ctx.getImageData(0, 0, canvas.width, canvas.height);

  const clrs = ["#df1111", "#46d4b3", "#1438df", "#45a403", "#e8f601"];

  var w = 10;
  var h = 15;
  ctx.lineWidth = 1;
  ctx.save();

  ctx.translate(x, y);
  ctx.rotate(-(currentAngle + 90) * (Math.PI / 180));
  ctx.translate(-x, -y);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(x + w / 2, y);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fillStyle = random(clrs);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.lineWidth = currentWidth;
}

function restoreCanvas() {
  ctx.putImageData(canvasBackupImage, 0, 0);
}

/**
 * Creates a working canvas. (Ստեղծում է կանվաս)
 * @param {number} width - Width of the canvas. (Կանվասի երկարությունը)
 * @param {number} height - Height of the canvas. (Կանվաս բարձրությունը)
 */
function createCanvas(width, height) {

  if (canvas) {
    console.warn("Canvas already exists. Skipping creation of new canvas.");
    return;
  }


  if (typeof width !== "number" || typeof height !== "number") {
    console.warn(
      "Invalid dimensions. Width and height must be numerical values."
    );

    if(canvas) {
      console.log("c");
      
    }
          return;

  }

  if (width <= 0 || height <= 0) {
    console.warn(
      "Invalid dimensions. Width and height must be positive numerical values."
    );

    return;
  }

  // Create a canvas element
  canvas = document.createElement("canvas");
  let co = document.createElement("div");



  // Set canvas size to the specified width and height
  canvas.width = width;
  canvas.height = height;
  currentX = canvas.width / 2;
  currentY = canvas.height / 2;

  let text = document.createTextNode("X:" + currentX + " Y:" + currentY);
  co.appendChild(text);
  document.body.appendChild(co);
  document.body.appendChild(canvas);

  // Get the 2D drawing context
  ctx = canvas.getContext("2d", { willReadFrequently: true });

  // Style the canvas using JavaScript
  canvas.style.border = "1px solid #000";
  canvas.style.position = "absolute";
  canvas.style.top = "150";
  canvas.style.left = "150";

  HTMLCanvasElement.prototype.relMouseCoords = relMouseCoords;

  canvas.addEventListener("mousemove", function (event) {
    coords = canvas.relMouseCoords(event);
    canvasX = coords.x;
    canvasY = coords.y;
    co.innerHTML = "X:" + canvasX + " Y:" + canvasY;
  });

  backupCanvasAddTumoid();
}


/**
 * Draws a straight line. (Գծում է ուղիղ գիծ)
 * @param {number} length - Length of a line. (Գծի երկարությունը)
 * @param {string} dot - if we give the second argument "dot" it will draw a dotted line (եթե տանք 2-րդ արգումենտ "dot" կգծի կետ գիծ )
 */

function drawLine(length, dot) { 
  if (checkCanvas()) {
    return;
  }

  if (typeof length !== "number" || length < 0) {
    console.warn("Invalid length. Length must be a non-negative numerical value.");
    return;
  }

  const radianAngle = (currentAngle * Math.PI) / 180;
  const newX = currentX + length * Math.cos(radianAngle);
  const newY = currentY - length * Math.sin(radianAngle);
  let outOfBounds = false;
  if (newX < 0 || newX > canvas.width || newY < 0 || newY > canvas.height) {
    outOfBounds = true;
    console.warn("Warning: The line passed the margin of the canvas.");
  }

  const boundedX = Math.max(0, Math.min(newX, canvas.width));
  const boundedY = Math.max(0, Math.min(newY, canvas.height));

  restoreCanvas();
  ctx.save();

  if (dot === "dot") {
    ctx.setLineDash([10, 4]);
  } else {
    ctx.setLineDash([]);
  }

  ctx.beginPath();
  ctx.moveTo(currentX, currentY);
  ctx.lineTo(newX, newY);
  ctx.closePath();
  ctx.stroke();

  ctx.restore();

  currentX = boundedX;
  currentY = boundedY;

  backupCanvasAddTumoid();
}

/**
 * 
 * @param {string} col  changes canvas background color(Փոխում է կտավի գույնը)
 */
function background(col) {
  if (checkCanvas()) return;

  ctx.save();

  ctx.fillStyle = col;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  canvas.style.background = col;

  ctx.restore();

  backupCanvasAddTumoid();
}


/**
 * Changes direction to left. (Փոխում է ուղղությունը դեպի ձախ)
 * @param {number} angle - Angle to turn. (Թեքվելու անկյան չափը)
 */
function left(angle) {
  if (checkCanvas()) {
    return;
  }

  if (typeof angle !== "number" || angle >= 360) {
    console.warn(
      "Invalid angle. Angle must be a numerical value and below 360."
    );

    return;
  }

  restoreCanvas();

  currentAngle = (currentAngle + angle + 360) % 360;

  backupCanvasAddTumoid();
}

/**
 * Changes direction to right. (Փոխում է ուղղությունը դեպի աջ)
 * @param {number} angle - Angle to turn. (Թեքվելու անկյան չափը)
 */
function right(angle) {
  if (checkCanvas()) {
    return;
  }

  if (typeof angle !== "number" || angle >= 360) {
    console.warn(
      "Invalid angle. Angle must be a numerical value and below 360."
    );

    return;
  }

  restoreCanvas();

  currentAngle = (currentAngle - angle) % 360;

  backupCanvasAddTumoid();
}

/**
 * Draws a rectangle. (Գծում է ուղղանկյուն)
 * @param {number} width - Width of the rectangle. (Ուղղանկյան երկարությունը)
 * @param {number} height - Height of the rectangle. (Ուղղանկյան բարձրությունը)
 * @param {string} dot - If argument is present, it will draw a dotted line․ (Արգումենտի առկայության դեպքումկգծի կետ գծերով)
 * @param {string} color - Optional fill color. (Ուղղանկյան գույնը)
 */

function drawRectangle(width, height, dot, color) {
  if (checkCanvas()) {
    return;
  }

  if (typeof width !== "number" || width < 0) {
    console.error("Invalid width: must be a non-negative number.");
    return;
  }

  if (typeof height === "string" || typeof height === "undefined") {
    color = height;
    height = width;
  }

  if(dot !== "dot" && typeof dot === "string") {
    color = dot
  }

  restoreCanvas();
  ctx.save();

  ctx.translate(currentX, currentY);
  ctx.rotate(-currentAngle * Math.PI / 180);

  if (dot === "dot") {
    ctx.setLineDash([4, 2]);
  } else {
    ctx.setLineDash([]);
  }

  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  ctx.closePath();
  ctx.stroke();

  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = "#000000";
  }

  ctx.restore();
  backupCanvasAddTumoid();
}


/**
 * Changes the position of the pen. (Փոխում է գրիչի դիրքը)
 * @param {number} newX - New X-coordinate. (Նոր X կոորդինատ)
 * @param {number} newY - New Y-coordinate. (Նոր Y կոորդինատ)
 */
function goTo(newX, newY) {
  if (checkCanvas()) {
    return;
  }

  if (typeof newX !== "number" || typeof newY !== "number") {
    console.error("Invalid coordinates. Coordinate must be a numerical value.");

    return;
  }

  if (canvas.width < newX || canvas.height < newY || newX < 0 || newY < 0) {
    console.error("Coordinates are out of canvas.");

    return;
  }

  restoreCanvas();

  currentX = newX;
  currentY = newY;
  ctx.moveTo(newX, newY);

  backupCanvasAddTumoid();
}


/**
 * Draws an ellipse centered at the currentX/Y.
 * @param {number} width - Radius along X-axis.
 * @param {number} height - Radius along Y-axis (optional, defaults to width).
 * @param {string} color - Optional fill color. 
 */
function drawEllipse(width, height, color) {
  if (checkCanvas()) return;

  // Allow 1 or 2 arguments for symmetric ellipse
  if (typeof height === "string" || typeof height === "undefined") {
    color = height;
    height = width;
  }

  // Validate
  if (
    typeof width !== "number" ||
    typeof height !== "number" ||
    width < 0 ||
    height < 0
  ) {
    console.warn("Width and height must be non-negative numbers.");
    return;
  }

  restoreCanvas();
  ctx.save();

  ctx.beginPath();
  ctx.ellipse(currentX, currentY, width, height, (360 - currentAngle - 90) * (Math.PI / 180), 0, 2 * Math.PI);
  ctx.closePath();
  ctx.stroke();

  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = "#000000";
  }

  ctx.restore();
  backupCanvasAddTumoid();
}

/**
 * Clears the canvas. (Մաքրում է կանվասը)
 */

function erase() {
  if (checkCanvas()) return;

  imageDrawId++; // invalidate pending image draws
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  canvasBackupImage = null;
  currentAngle = 90;
  currentX = canvas.width / 2;
  currentY = canvas.height / 2;
  currentWidth = 1;
  backupCanvasAddTumoid();
}



/**
 * Calculates a random number. (Հաշվում է պատահական թիվ)
 * @param {number} min - Minimum value for the random number. (Պատահական թվի նվազագույն արժեքը)
 * @param {number} max - Maximum value for the random number. (Պատահական թվի առավելագույն արժեքը)
 * @returns {number} - Random number between min and max. (Պատահական թիվ նվազագույն և առավելագույն արժեքների միջև)
 */
function random(min, max) {
  function isNumber(value) {
    return typeof value === "number" && !isNaN(value);
  }

  if (Array.isArray(min)) {
    return min[Math.floor(Math.random() * min.length)];
  }

  if (min !== undefined && !isNumber(min)) {
    console.warn("First argument must be a number or an array");

    return;
  }

  if (max !== undefined && !isNumber(max)) {
    console.warn("Second argument must be a number");

    return;
  }

  if (max === undefined) {
    if (min === undefined) {
      return Math.random();
    }

    max = 0;
  }

  return Math.round(Math.random() * (max - min) + min);
}

/**
 * Draws a polygon. (Գծում է բազմանկյուն)
 * @param {number} sideCount - Number of sides in the polygon. (Բազմանկյան կողմերի քանակը)
 * @param {number} length - Length of each side. (Բազմանկյան կողմի երկարությունը)
 * @param {string} color- fill color. (Բազմանկյան գույնը)
 
 */
function drawPolygon(sideCount, length, color ) {
  if (checkCanvas()) {
    return;
  }

  if (typeof sideCount !== "number" || typeof length !== "number") {
    console.warn("Invalid arguments. Arguments must be a numerical value.");
    return;
  }

  if (sideCount < 3) {
    console.warn("Invalid arguments. Sides count should be 3 or more.");
    return;
  }

  restoreCanvas();
  ctx.beginPath();
  ctx.moveTo(currentX, currentY);
  for (let i = 0; i < sideCount; i++) {
    const radianAngle = (currentAngle * Math.PI) / 180;
    const newX = currentX + length * Math.cos(radianAngle);
    const newY = currentY - length * Math.sin(radianAngle); // Note the negative sign for the Y-axis

    let outOfBounds = false;
    if (newX < 0 || newX > canvas.width || newY < 0 || newY > canvas.height) {
      outOfBounds = true;
    }

    if (outOfBounds) {
      console.warn("Warning: The line passed the margin of the canvas.");
    }

    ctx.lineTo(newX, newY);
    currentX = newX;
    currentY = newY;
    currentAngle = (currentAngle - (360 / sideCount));
  }

  ctx.closePath();

  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
    color = undefined;
  }

  ctx.stroke();

  backupCanvasAddTumoid();
}


/**
 * Draws a triangle. (Գծում է եռանկյուն)
 * @param {number} length - Length of each side. (Եռանկյան կողմի երկարությունը)
 * @param {string} color- fill color. (Եռանկյան գույնը)
 */
function drawTriangle(length, color) {
  if (checkCanvas()) {
    return;
  }
  if (length < 0 || typeof length !== "number") {
    console.warn(
      "Invalid length. Length must be a non-negative numerical value."
    );
    return;
  }
  restoreCanvas();
  const heightTriangle = (Math.sqrt(3) / 2) * length;
  const x1 = currentX;
  const y1 = currentY;
  const x2 = x1;
  const y2 = y1 - length;
  const x3 = x1 + heightTriangle;
  const y3 = y1 - length / 2;
  ctx.save();
  ctx.translate(currentX, currentY);
  ctx.rotate((-(currentAngle - 90) * Math.PI) / 180);
  ctx.translate(-currentX, -currentY);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
    color = undefined;
  }
  backupCanvasAddTumoid();
}
/**
 * Draws a circle. (Գծում է շրջան)
 * @param {...*} clr - Color of the pen. (Որոշում է գրիչի գույնը)
 * Possible values:
 * - A string representing a color name or hex code (e.g., "red", "#ff0000")
 * - Տողի տեսքով գրված գույնը կամ տասնվեցական կոդը (օրինակ՝ "red", "#ff0000")
 * - An array of three numbers representing RGB values (e.g., [255, 0, 0])
 * - Զանգված որը պետք է ունենա երեք թիվ՝ RGB արժեքները նկարագրելու համար (օրինակ՝ [255, 0, 0])
 * - Three separate numbers representing RGB values (e.g., 255, 0, 0)
 * - Երեք առանձին թվեր, որոնք նկարագրում են RGB արժեքները (օրինակ՝ 255, 0, 0)
 */
function color(...clr) {
  if (checkCanvas()) {
    return;
  }
  if (!clr[0]) {
    console.warn("An argument must be passed to the function");
  }
  if (
    Array.isArray(...clr) ||
    (typeof clr[0] === "number" &&
      typeof clr[1] === "number" &&
      typeof clr[2] === "number")
  ) {
    ctx.strokeStyle = `rgb(${clr})`;
    ctx.fillStyle = `rgb(${clr})`;
  } else if (
    typeof clr[0] == "string" &&
    clr[0].startsWith("#") &&
    clr[0].length == 7
  ) {
    ctx.strokeStyle = clr[0];
    ctx.fillStyle = clr[0];
  } else if (typeof clr[0] == "string" && !clr[0].startsWith("#")) {
    ctx.strokeStyle = clr[0];
    ctx.fillStyle = clr[0];
  }
}
/**
 * Shows a grid layout on the canvas. (Ավելացնում է վանդակային դաշտ կանվասի վրա)
 * @param {number} cellSize - Size of cells in the grid. (Դաշտի վանդակի չափը)
 */
function showGrid(cellSize) {
  if (checkCanvas()) {
    return;
  }
  restoreCanvas();

  ctx.globalCompositeOperation = "destination-over";

  // Argument validation
  if (typeof cellSize !== "number" || cellSize <= 0) {
    console.warn("Error: cellSize must be a positive numerical value.");

    return; // Exit the function early if validation fails
  }

  const width = canvas.width;
  const height = canvas.height;

  // Save the current canvas state
  ctx.save();

  // Set the stroke style for grid lines
  ctx.strokeStyle = "#ccc"; // Color of the grid lines
  ctx.lineWidth = 1; // Optional: Set line width for grid lines

  // Draw the grid lines
  ctx.beginPath();

  // Vertical lines
  for (let x = 0; x <= width; x += cellSize) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }

  // Horizontal lines
  for (let y = 0; y <= height; y += cellSize) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }

  ctx.closePath();
  ctx.stroke();

  ctx.restore();
  ctx.globalCompositeOperation = "source-over";
  backupCanvasAddTumoid();
}

function relMouseCoords(event) {
  var totalOffsetX = 0;
  var totalOffsetY = 0;
  var canvasX = 0;
  var canvasY = 0;
  var currentElement = this;

  do {
    totalOffsetX += currentElement.offsetLeft - currentElement.scrollLeft;
    totalOffsetY += currentElement.offsetTop - currentElement.scrollTop;
  } while ((currentElement = currentElement.offsetParent));

  canvasX = event.pageX - totalOffsetX;
  canvasY = event.pageY - totalOffsetY;

  return { x: canvasX, y: canvasY };
}

/**
 * Draws a star. (Գծում է աստղ)
 * @param {number} points - Number of points in the star. (Աստղի կողմերի քանակը)
 * @param {number} size - Size of the star. (Աստղի չափը)
 * @param {string} color- fill color. (Աստղի գույնը)
 */

function drawStar(points, size, color) {
  if (checkCanvas()) {
    return;
  }

  if (typeof points !== "number" || typeof size !== "number") {
    console.warn("Invalid arguments. Arguments must be a numerical value.");

    return;
  }

  if (points < 4) {
    console.warn("Invalid arguments. Points should be more than 4.");

    return;
  }

  restoreCanvas();

  const outerRadius = size;
  const innerRadius = size / 2;
  const angleStep = Math.PI / points;

  const currentAngleInRadians = (currentAngle - 90) * (Math.PI / 180);

  const initialAngle = -Math.PI / 2 + currentAngleInRadians;
  const x = currentX - Math.cos(initialAngle) * outerRadius;

  const y = currentY - Math.sin(initialAngle) * outerRadius;

  let firstOuterPointX, firstOuterPointY;

  ctx.beginPath();

  for (let i = 0; i < 2 * points + 1; i++) {
    const angle = initialAngle + i * angleStep;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const xPos = x + Math.cos(angle) * r;
    const yPos = y + Math.sin(angle) * r;
    if (i === 0) {
      ctx.moveTo(xPos, yPos);
      firstOuterPointX = xPos;
      firstOuterPointY = yPos;
    } else {
      ctx.lineTo(xPos, yPos);
    }
  }

  ctx.closePath();
  ctx.stroke();

  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
    color = undefined;
    ctx.fillStyle = "#000000";
  }

  // Draw the triangle at the first outer point of the star
  backupCanvasAddTumoid(firstOuterPointX, firstOuterPointY);
}

/**
 * Changes pen width. (Փոխում է գրիչի լայնությունը)
 * @param {number} w - Width of the pen. (Գրիչի լայնությունը)
 */
function width(w) {
  if (checkCanvas()) {
    return;
  }

  if (typeof w !== "number" || w < 0) {
    console.warn(
      "Invalid width. Width must be a non-negative numerical value."
    );

    return;
  }

  ctx.lineWidth = w;
  currentWidth = w;
}

/**
 * Rotates the pen. (Փոխում է գրիչի ուղղությունը)
 * @param {number} degree - Degree to positionate. (Ուղղության անկյունը)
 */
function rotate(degree) {
  if (checkCanvas()) {
    return;
  }

  if (typeof degree !== "number" || degree < 0) {
    console.warn(
      "Invalid degree. Degree must be a non-negative numerical value."
    );

    return;
  }

  restoreCanvas();

  currentAngle = (90 - degree) % 360;

  backupCanvasAddTumoid();
}

/**
 * Chooses shapes fill color. (Որոշում է պատկերի ներկման գույնը)
 * @param {...*} clr - Color of the shape. (Պատկերի ներկման գույնը)
 * Possible values:
 * - A string representing a color name or hex code (e.g., "red", "#ff0000")
 * - Տողի տեսքով գրված գույնը կամ տասնվեցական կոդը (օրինակ՝ "red", "#ff0000")
 * - An array of three numbers representing RGB values (e.g., [255, 0, 0])
 * - Զանգված որը պետք է ունենա երեք թիվ՝ RGB արժեքները նկարագրելու համար (օրինակ՝ [255, 0, 0])
 * - Three separate numbers representing RGB values (e.g., 255, 0, 0)
 * - Երեք առանձին թվեր, որոնք նկարագրում են RGB արժեքները (օրինակ՝ 255, 0, 0)
 */
function fillColor(...clr) {
  if (checkCanvas()) {
    return;
  }

  let cl;
  let hexRegex = /^#([0-9A-F]{3}|[0-9A-F]{6})$/i;

  if (Array.isArray(...clr) && clr.length == 1) {
    cl = clr[0];
  } else if (!Array.isArray(...clr) && clr.length == 3) {
    cl = clr;
  }

  if (
    cl != undefined &&
    typeof cl[0] === "number" &&
    cl[0] <= 255 &&
    cl[0] >= 0 &&
    typeof cl[1] === "number" &&
    cl[1] <= 255 &&
    cl[1] >= 0 &&
    typeof cl[2] === "number" &&
    cl[2] <= 255 &&
    cl[2] >= 0
  ) {
    col = `rgb(${cl})`;
  } else if (typeof clr[0] == "string" && hexRegex.test(clr[0])) {
    col = clr[0];
  } else if (clr.length == 1 && typeof clr[0] == "string") {
    col = clr[0];
  } else {
    console.warn("Invalid color format.");

    return;
  }

  ctx.restore();
}

/**
 * Writes text on the canvas. (Գրում է տեքստ կանվասի վրա)
 * @param {string} str - Text to write. (Տեքստը)
 * @param {number} fontSize - Font size of the text. (Տեքստի չափը)
 * @param {string} fontFamily - Font family of the text. (Տեքստի տառատեսակը)
 */
function text(str, fontSize = 36, fontFamily = "Arial") {
  if (checkCanvas()) {
    return;
  }

  if (typeof str !== "string" || str.length === 0) {
    console.warn("Invalid text. Text must be non empty string.");

    return;
  }

  restoreCanvas();

  ctx.font = `${fontSize}px ${fontFamily}`;
  ctx.textBaseline = "bottom";
  ctx.fillText(str, currentX, currentY);
  currentX += ctx.measureText(str).width;

  backupCanvasAddTumoid();
}

/**
 * Moves the pen without drawing. (Տեղափոխում է գրիչը առանց գրելու)
 * @param {number} length - Length of the movement. (Տեղափոխման երկարությունը)
 */
function move(length) {
  if (checkCanvas()) {
    return;
  }

  if (typeof length !== "number" || length < 0) {
    console.warn(
      "Invalid length. Length must be a non-negative numerical value."
    );

    return;
  }

  const radianAngle = (currentAngle * Math.PI) / 180;
  let newX = currentX + length * Math.cos(radianAngle);
  let newY = currentY - length * Math.sin(radianAngle);

  if (newX < 0 || newX > canvas.width || newY < 0 || newY > canvas.height) {
    console.warn(
      "Out of canvas, increase the canvas size, or change the length."
    );

    return;
  }

  restoreCanvas();

  currentX = newX;
  currentY = newY;

  backupCanvasAddTumoid();
}

/**
 * Creates an animation. (Ստեղծում է անիմացիա)
 * @param {function} func - Function to animate. (Անիմացիան կատարելու ֆունկցիա)
 * @param {number} interval - Interval of the animation. (Անիմացիայի ինտերվալը)
 */
function animate(func, interval) {
  if (checkCanvas()) {
    return;
  }

  let id = setInterval(func, interval);

  return id; // Return the interval ID for possible later cancellation
}


/////////////////////////////////////////////////////////////////////////

/**
 *  * Draws a straight dotted line. (Գծում է կետ գիծ)
 * @param {number} length Line length (գծի երկարությունը)
 * @param {number} dotLength dot length (ընդհատումների հեռաորությունը )
 */

function drawDottedLine(length, dotLength) {
  if (checkCanvas()) {
    return;
  }

  if (
    typeof length !== "number" ||
    typeof dotLength !== "number" ||
    length < 0 ||
    dotLength <= 0
  ) {
    console.warn(
      "Invalid input. Length and dotLength must be non-negative and dotLength must be a positive number."
    );
    return;
  }

  const radianAngle = (currentAngle * Math.PI) / 180;
  const newX = currentX + length * Math.cos(radianAngle);
  const newY = currentY - length * Math.sin(radianAngle); 

  let outOfBounds = false;
  if (newX < 0 || newX > canvas.width || newY < 0 || newY > canvas.height) {
    outOfBounds = true;
  }

  if (outOfBounds) {
    console.warn("Warning: The line passed the margin of the canvas.");
  }

  const boundedX = Math.max(0, Math.min(newX, canvas.width));
  const boundedY = Math.max(0, Math.min(newY, canvas.height));

  restoreCanvas();

  ctx.beginPath();
  ctx.setLineDash([dotLength, dotLength]);
  ctx.moveTo(currentX, currentY);
  ctx.lineTo(newX, newY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.closePath();

  currentX = boundedX;
  currentY = boundedY;

  ctx.restore();
  backupCanvasAddTumoid();
}

/**
 *  Draws a dotted line "round" with the given distance, color and transparency. (Գծում է կետ գիծ "կլոր" տրված հեռաորությամբ գույնով և թափանցելիությամբ)
 * @param {number} length գծի երկարությունը
 * @param {number} dotSize կետի չափը
 * @param {number} gap  կետերի հեռաորությունը
 * @param {string} color գույնը
 * @param {number} opacity թափանցելիությունը
 */

function drawPixelDottedLineR(length, dotRadius = 0.5, gap = 2, opacity = 1) {
  if (checkCanvas()) return;

  if (
    typeof length !== "number" || typeof dotRadius !== "number" ||
    typeof gap !== "number" || typeof opacity !== "number" ||
    length < 0 || dotRadius <= 0  || gap <= 0|| opacity <= 0
  ) {
    console.warn( "Invalid input. Length and dotRadius must be non-negative and gap must be a positive number and opacity must be a positive number.")
  }

  const angleInRadians = (currentAngle * Math.PI) / 180;
  const dots = Math.floor(length / (dotRadius * 2 + gap));

  restoreCanvas();
  ctx.save();
  ctx.fillStyle = col;
  ctx.globalAlpha = opacity;

  for (let stepIndex = 0; stepIndex < dots; stepIndex++) {
    const distanceAlongLine = stepIndex * (dotRadius * 2 + gap);
    const dotX = currentX + distanceAlongLine * Math.cos(angleInRadians);
    const dotY = currentY - distanceAlongLine * Math.sin(angleInRadians);

    ctx.beginPath();
    ctx.arc(dotX, dotY, dotRadius, 0, 2 * Math.PI);
    ctx.fill();
  }

  ctx.restore();

  currentX += length * Math.cos(angleInRadians);
  currentY -= length * Math.sin(angleInRadians);

  backupCanvasAddTumoid();
}



/**
 *   Draws a dotted line "square" with the given distance, color and transparency. (Գծում է կետ գիծ "քառակուսի" տրված հեռաորությամբ գույնով և թափանցելիությամբ)
 * @param {number} length երկարություն
 * @param {number} dotSize կետի չափ
 * @param {number} gap կետերի հեռաորություն
 * @param {string} color գույնը
 * @param {number} opacity թափանցելիությունը
 */

function drawPixelDottedLine(length, dotSize = 1, gap = 2, opacity = 1) {
  if (checkCanvas()) return;

  if (
    typeof length !== "number" || typeof dotSize !== "number" ||
    typeof gap !== "number" || typeof opacity !== "number" ||
    length < 0 || dotSize <= 0  || gap <= 0|| opacity <= 0
  ) {
    console.warn( "Invalid input. Length and dotSize must be non-negative and gap must be a positive number and opacity must be a positive number.")
  }

  const angleInRadians = (currentAngle * Math.PI) / 180;
  const dots = Math.floor(length / (dotSize + gap));

  restoreCanvas();
  ctx.save();
  ctx.fillStyle = col;
  ctx.globalAlpha = opacity;

  for (let stepIndex = 0; stepIndex < dots; stepIndex++) {
    const distanceAlongLine = stepIndex * (dotSize + gap);
    const dotX = currentX + distanceAlongLine * Math.cos(angleInRadians);
    const dotY = currentY - distanceAlongLine * Math.sin(angleInRadians);
    ctx.fillRect(dotX, dotY, dotSize, dotSize);
  }

  ctx.restore();

  currentX += length * Math.cos(angleInRadians);
  currentY -= length * Math.sin(angleInRadians);

  backupCanvasAddTumoid();
}



/**
 *    Draws noisy line  with the given distance, color and transparency. (Գծում է կետ գիծ "աղմկոտ" տրված հեռաորությամբ գույնով և թափանցելիությամբ)
 * @param {number} length երկարություն
 * @param {number} density խտություն
 * @param {number} spread տարածվել լայնությամբ
 * @param {number} size "աղմուկի" չափը
 */

function drawNoisyLine(length, density = 100, spread = 1, size = .5) {
  if (checkCanvas()) return;

  if (
    typeof length !== "number" || typeof density !== "number" ||
    typeof spread !== "number" || typeof size !== "number" ||
    length < 0 || density <= 0  || spread <= 0|| size <= 0
  ) {
    console.warn( "Invalid input. Length and density must be non-negative and spread must be a positive number and size must be a positive number.")
  }


  const radianAngle = (currentAngle * Math.PI) / 180;
  const step = length / density;

  restoreCanvas();
  ctx.save();
  ctx.fillStyle = col;

  for (let i = 0; i < density; i++) {
    const distanceAlongLine = i * step;
    const x = currentX + distanceAlongLine * Math.cos(radianAngle) + (Math.random() - 0.5) * spread;
    const y = currentY - distanceAlongLine * Math.sin(radianAngle) + (Math.random() - 0.5) * spread;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 2 * Math.PI);
    ctx.fill();
  }

  ctx.restore();

  currentX += length * Math.cos(radianAngle);
  currentY -= length * Math.sin(radianAngle);

  backupCanvasAddTumoid();
}


/**
 * 
 * @param {number} length երկարություն
 * @param {number} roughness լայնություն
 * @param {number} density պատահական գծերի քանակը
 * @param {number} opacity գծի թափանցելիությունը
 */

function drawCrayonLine(length, roughness = 1, density = 10, opacity = 1) {
  if (checkCanvas()) {
    return;
  }

  if (
    typeof length !== "number" || length <= 0 ||
    typeof roughness !== "number" || roughness < 0 ||
    typeof density !== "number" || density <= 0
  ) {
    console.warn("Invalid input. Length must be positive, roughness non-negative, and density positive.");
    return;
  }

  const radianAngle = (currentAngle * Math.PI) / 180;
  const newX = currentX + length * Math.cos(radianAngle);
  const newY = currentY - length * Math.sin(radianAngle); 

  restoreCanvas();

  for (let i = 0; i < density; i++) {
    const offsetX1 = (Math.random() - 0.5) * roughness;
    const offsetY1 = (Math.random() - 0.5) * roughness;
    const offsetX2 = (Math.random() - 0.5) * roughness;
    const offsetY2 = (Math.random() - 0.5) * roughness;

    ctx.beginPath();
    ctx.moveTo(currentX + offsetX1, currentY + offsetY1);
    ctx.strokeStyle = col;
    ctx.globalAlpha = opacity;
    ctx.lineTo(newX + offsetX2, newY + offsetY2);
    ctx.stroke();
    ctx.closePath();
  }

  currentX = Math.max(0, Math.min(newX, canvas.width));
  currentY = Math.max(0, Math.min(newY, canvas.height));

  ctx.restore();
  backupCanvasAddTumoid();
}

/**
 * 
 * @param {number} radius 
 * @param {number} dotLength 
 */

function drawDottedEllipse(radiusX, radiusY, dotLength) {
  if (checkCanvas()) return;

  if (
    typeof radiusX !== "number" || radiusX <= 0 ||
    typeof radiusY !== "number" || radiusY <= 0 ||
    typeof dotLength !== "number" || dotLength <= 0
  ) {
    console.warn("Invalid input. All parameters must be positive numbers.");
    return;
  }

  restoreCanvas();
  ctx.save();

  ctx.setLineDash([dotLength, dotLength]);

  ctx.beginPath();
  ctx.translate(currentX, currentY);
  ctx.scale(radiusX/radiusY, 1);
  ctx.arc(0, 0, radiusY, 0, 2 * Math.PI);
  ctx.stroke();
  
  ctx.setLineDash([]);
  ctx.restore();
  
  backupCanvasAddTumoid();
}


/**
 ** Draws a polygon with given coordinates. (Գծում է բազմանկյուն տրված կորդինատներով)
 * @param  {...any} coords - coords of polygon angles
 */


function drawSpecPolygon(...coords) {
  if (!canvas || !ctx) {
    console.warn("Canvas or context not initialized.");
    return;
  }

  const closePath = coords[coords.length - 1] === "close";
  
  const filteredCoords = closePath ? coords.slice(0, -1) : coords;

  if (closePath) {
    if (filteredCoords.length < 6 || filteredCoords.length % 2 !== 0) {
      console.warn("Need at least 3 points (6 numbers) to draw a closed polygon.");
      return;
    }
  } else {
    if (filteredCoords.length < 4 || filteredCoords.length % 2 !== 0) {
      console.warn("Need at least 2 points (4 numbers) to draw an open shape.");
      return;
    }
  }

  const numericCoords = filteredCoords.map(c => Number(c) || 0);

  restoreCanvas();
  ctx.save();

  ctx.beginPath();
  ctx.moveTo(numericCoords[0], numericCoords[1]);

  for (let i = 2; i < numericCoords.length; i += 2) {
    ctx.lineTo(numericCoords[i], numericCoords[i + 1]);
  }

  if (closePath) {
    ctx.closePath();
  }

  ctx.stroke();

  if (col) {
    ctx.fillStyle = col;
    ctx.fill();
    col = undefined;
    ctx.fillStyle = "#000000";
  }

  ctx.restore();
  backupCanvasAddTumoid();
}

/**
 * Draws a line with given coordinates. (Գծում է գիծ տրված կորդինատներով)
 * @param  {...any} coords - coords of line
 */

function drawPolyline(...coords) {
  if (checkCanvas()) {
    return;
  }

  if (coords.length < 4 || coords.length % 2 !== 0) {
    console.warn("Need at least 3 points (4 numbers) to draw.");
    return;
  }

  coords = coords.map(c => Number(c) || 0);

  restoreCanvas();
  ctx.save();

  ctx.beginPath();
  ctx.moveTo(coords[0], coords[1]);

  for (let i = 2; i < coords.length; i += 2) {
    ctx.lineTo(coords[i], coords[i + 1]);
  }

  ctx.stroke();

  if (col) {
    ctx.fillStyle = col;
    ctx.fill();
    col = undefined;
    ctx.fillStyle = "#000000";
  }

  ctx.restore();
  backupCanvasAddTumoid();
}


/**
 * Draws a crescent moon shape.
 * @param {number} radius - Radius of the moon's main circle.
 * @param {string} [color] - Optional fill color for the moon.
 * @param {string} bgColor - background color
 */


function drawMoon(radius, color = "gold", bgColor = "#ffffff") {
  if (checkCanvas()) return;

  if (
    typeof radius !== "number" || radius <= 0 ||
    typeof color !== "string" || typeof bgColor !== "string"
  ) {
    console.warn("Invalid arguments: radius must be positive and colors must be strings.");
    return;
  }

  restoreCanvas();
  ctx.save();

  ctx.translate(currentX, currentY);
  ctx.rotate(-currentAngle - 40 * Math.PI / 180);

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(radius / 2, 0, radius, 0, 2 * Math.PI);
  ctx.fillStyle = bgColor;
  ctx.fill();

  ctx.restore();

  backupCanvasAddTumoid();
}


/**
 * Draws a cloud shape.
 * @param {number} width - Width of the cloud.
 * @param {number} [height=width/2] - Height of the cloud.
 * @param {string} [color] - Optional fill color for the cloud.
 */
function drawCloud(width, height, color) {
  if (checkCanvas()) {
    return;
  }

  if (typeof width !== "number" || width <= 0) {
    console.warn("Invalid width: must be a positive number.");
    return;
  }

  if (height !== undefined) {
    if (typeof height !== "number" || height <= 0) {
      console.warnr("Invalid height: must be a positive number.");
      return;
    }
  } else {
    height = width / 2;
  }

  restoreCanvas();
  ctx.save();

  ctx.translate(currentX, currentY);
  ctx.rotate(-currentAngle + 116 * Math.PI / 180);

  let radius = height / 2;

  ctx.beginPath();
  ctx.arc(width * 0.2, 0, radius, Math.PI * 0.5, Math.PI * 1.5); 
  ctx.arc(width * 0.4, -radius, radius, Math.PI, 2 * Math.PI);
  ctx.arc(width * 0.6, -radius * 0.8, radius * 0.9, Math.PI, 2 * Math.PI);
  ctx.arc(width * 0.8, -radius, radius, Math.PI, 2 * Math.PI);
  ctx.arc(width, 0, radius, Math.PI * 1.5, Math.PI * 0.5);
  ctx.closePath();

  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.stroke();
  }

  ctx.restore();

  backupCanvasAddTumoid();
}


/**
 * Draws a sun with optional rays.
 * @param {number} radius - Radius of the sun's core.
 * @param {string} [color] - Optional fill color for the sun (default: 'yellow').
 * @param {number} [rays=0] - Number of rays to draw around the sun.
 */
function drawSun(radius, rays = 12, color = 'yellow') {
  if (checkCanvas()) {
    return;
  }

  if (typeof radius !== "number" || radius <= 0) {
    console.warn("Invalid radius: must be a positive number.");
    return;
  }

    if (typeof arguments[1] === "string" ) {
    color = rays  
    rays = 32
  }

  restoreCanvas();
  ctx.save();

  ctx.translate(currentX, currentY);
  ctx.rotate(-currentAngle * Math.PI / 180);

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();

  if (rays > 0) {
    const rayLength = radius * 1.5;
    const angleStep = (2 * Math.PI) / rays;

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    for (let i = 0; i < rays; i++) {
      const angle = i * angleStep;
      const startX = Math.cos(angle) * radius;
      const startY = Math.sin(angle) * radius;
      const endX = Math.cos(angle) * rayLength;
      const endY = Math.sin(angle) * rayLength;

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }
  }

  ctx.restore();
  backupCanvasAddTumoid();
}

/**
 * 
 *
 * @param {number} radius 
 * @param {number} thickness //layer thickness 
 * @returns 
 */

function drawRainbow(radius = 100, thickness = 7) {
  if (checkCanvas()) return;

  const colors = [
    "#FF0000", // Red
    "#FF7F00", // Orange
    "#FFFF00", // Yellow
    "#00FF00", // Green
    "#0000FF", // Blue
    "#4B0082", // Indigo
    "#8B00FF", // Violet
  ];

  restoreCanvas();
  ctx.save();
  ctx.translate(currentX, currentY);
  ctx.rotate((360 - currentAngle - 90) * (Math.PI));

  colors.forEach((color, index) => {
    ctx.beginPath();
    ctx.arc(0, 0, radius - index * thickness, Math.PI, 2 * Math.PI, false);
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.stroke();
  });

  ctx.restore();
  backupCanvasAddTumoid();
}




/**
 * Adds an image to the canvas at the current position and angle.
 * @param {number} width - Width of the image to draw.
 * @param {number} heigth - Height of the image to draw.
 * @param {string} imgUrl - URL or path to the image.
 */

// let drawnImages = [];
// let imageDrawId = 0;
// let allowDraw = true;

// function addImg(width, height, imgUrl) {
//   if (checkCanvas()) return;

//   if (typeof width !== 'number' || width <= 0 || typeof height !== 'number' || height <= 0) {
//     console.error('Invalid width or height.');
//     return;
//   }

//   const img = new Image();
//   img.crossOrigin = "anonymous";
//   img.src = imgUrl;
// const currentId = ++imageDrawId;
//   img.onload = () => {
   
//   if (currentId !== imageDrawId) return;

//     ctx.save();
//     ctx.translate(currentX, currentY);
//     ctx.rotate(currentAngle * Math.PI);
//     ctx.drawImage(img, -width / 2, -height / 2, width, height);
//     ctx.restore();

//     drawnImages.push({ img, x: currentX, y: currentY, w: width, h: height, angle: currentAngle });
//   };

//   img.onerror = () => {
//     console.error('Failed to load image:', imgUrl);
//   };
// }


let drawnImages = [];
let imageDrawId = 0;
let allowDraw = true;

function addImg(width, height, imgUrl, options = {}) {
  if (checkCanvas()) return;

  if (typeof width !== 'number' || width <= 0 || typeof height !== 'number' || height <= 0) {
    console.error('Invalid width or height.');
    return;
  }

  const { bgColor = null } = options;
  const currentId = ++imageDrawId;

  const isSvg = imgUrl.trim().endsWith('.svg') || imgUrl.trim().startsWith('<svg');

  if (isSvg) {
    if (imgUrl.trim().startsWith('<svg')) {
      handleSvg(imgUrl);
    } else {
      fetch(imgUrl)
        .then(res => res.text())
        .then(svgText => handleSvg(svgText))
        .catch(err => console.error('Failed to load SVG:', err));
    }
  } else {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imgUrl;

    img.onload = () => {
      if (currentId !== imageDrawId) return;

      ctx.save();
      ctx.translate(currentX, currentY);
      ctx.rotate(currentAngle);
      ctx.drawImage(img, -width / 2, -height / 2, width, height);
      ctx.restore();

      drawnImages.push({ img, x: currentX, y: currentY, w: width, h: height, angle: currentAngle });
    };

    img.onerror = () => {
      console.error('Failed to load image:', imgUrl);
    };
  }

  function handleSvg(svgText) {
    let modifiedSvg = svgText;

    if (bgColor) {
      if (/<rect[^>]*fill=/.test(modifiedSvg)) {
        modifiedSvg = modifiedSvg.replace(/<rect([^>]*)fill="[^"]*"/, `<rect$1fill="${bgColor}"`);
      } else {
        modifiedSvg = modifiedSvg.replace(
          /<svg([^>]*)>/,
          `<svg$1><rect width="100%" height="100%" fill="${bgColor}"/>`
        );
      }
    }

    const blob = new Blob([modifiedSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;

    img.onload = () => {
      if (currentId !== imageDrawId) return;
      ctx.save();
      ctx.translate(currentX, currentY);
      ctx.rotate(currentAngle);
      ctx.drawImage(img, -width / 2, -height / 2, width, height);
      ctx.restore();
      URL.revokeObjectURL(url);

      drawnImages.push({ img, x: currentX, y: currentY, w: width, h: height, angle: currentAngle });
    };

    img.onerror = () => {
      console.error('Failed to draw SVG image');
    };
  }
}


/**
 * 
 * @param {number} startX  -Start X curd  (X սկզբնական կորդինատը)
 * @param {number} startY  -Start Y curd  (Y սկզբնական կորդինատը)
 * @param {number} endX   -End X curd    (X ավարտի կորդինատը)
 * @param {number} endY  -End Y curd   (Y ավարտի կորդինատը)
 * @param {number} radius  - Depth of curve  ( կորագծի խորությունը)
 * @param {string} color -Line color ( գույնը)
 */


function drawCurvedLineC(startX, startY, endX, endY, radius = 100, color) {
  if (checkCanvas()) return;

  if (typeof radius === "string") {
    color = radius;
    radius = 100;
  }

  if (endX < startX) [startX, startY, endX, endY] = [endX, endY, startX, startY];

  ctx.beginPath();
  ctx.moveTo(startX, startY);

  let controlX, controlY;

  if (startX === endX) {
    controlX = startX + radius;
    controlY = (startY + endY) / 2;
  } else if (startY === endY) {
    controlX = (startX + endX) / 2;
    controlY = startY - radius;
  } else {
    controlX = (startX + endX) / 2;
    controlY = Math.min(startY, endY) - r;
  }

  ctx.quadraticCurveTo(controlX, controlY, endX, endY);
  ctx.lineWidth = width;
  ctx.stroke();
    if (color) {
    ctx.fillStyle = color;
    ctx.fill();
    color = undefined;
    ctx.fillStyle = "#000000";
  }
}


/**
 * Draws a straight line. (Գծում է ուղիղ գիծ)
 * @param {number} length - Length of a line. (Գծի երկարությունը)
 * @param {number} radius - Radius of the curve․ (Կորագծի շառավիղը)
 * @param {string} dot - If we give the third argument "dot" it will draw a dotted line (եթե տանք 3-րդ արգումենտ "dot" կգծի կետ գիծ )
 * @param {color} color - line color ( գույնը)
 */

function drawCurvedLine(length, radius = 100, dot, color) {
  if (checkCanvas()) return;

  if (typeof length !== "number" || length < 0) {
    console.warn("Invalid length. Length must be a non-negative numerical value.");
    return;
  }

  if (typeof radius === "string" && typeof dot === "undefined") {
    color = radius;
    radius = 100;
  }

  if (dot !== "dot" && typeof dot === "string") {
    color = dot;
  }

  restoreCanvas();
  ctx.save();

  ctx.translate(currentX, currentY);
  ctx.rotate(-currentAngle * Math.PI / 180);

  if (dot === "dot") {
    ctx.setLineDash([10, 4]);
  } else {
    ctx.setLineDash([]);
  }

  const startX = 0;
  const startY = 0;
  const endX = length;
  const endY = 0;
  const controlX = (startX + endX) / 2;
  const controlY = startY - radius;

  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.quadraticCurveTo(controlX, controlY, endX, endY);
  ctx.stroke();

  ctx.lineWidth = width;
  ctx.stroke();
    if (color) {
      ctx.fillStyle = color;
      ctx.fill();
      color = undefined;
      ctx.fillStyle = color;
  }

  ctx.restore();

  const radianAngle = (currentAngle * Math.PI) / 180;
  const newX = currentX + length * Math.cos(radianAngle);
  const newY = currentY - length * Math.sin(radianAngle);

  currentX = Math.max(0, Math.min(newX, canvas.width));
  currentY = Math.max(0, Math.min(newY, canvas.height));

  backupCanvasAddTumoid();
}


/**
 * 
 * @param {number} startX start coord X
 * @param {number} startY start coord Y
 * @param {number} endX end coord X
 * @param {number} endY end coord Y
 * @param {number} curveX the coordinate of the curve direction X
 * @param {number} curveY the coordinate of the curve direction y
 * @param {number} speed speed,  duration
 * @param {function} item moved object
 */


function createMover(startX, startY, endX, endY, curveX, curveY, speed = 100, item) {

  if (checkCanvas()) return;

  if (
    typeof startX !== "number" || typeof startY !== "number" ||
    typeof endX !== "number" || typeof endY !== "number" ||
    typeof curveX !== "number" || typeof curveY !== "number" ||
    typeof speed !== "number"
  ) {
    console.warn("Invalid arguments: all coordinates and speed must be numbers.");
    return;
  }

  let progress = 0;

  return function moveStep() {
    if (progress > 1) progress = 0;

    const x = (1 - progress) * (1 - progress) * startX + 2 * (1 - progress) * progress * curveX + progress * progress * endX;
    const y = (1 - progress) * (1 - progress) * startY + 2 * (1 - progress) * progress * curveY + progress * progress * endY;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    item(x, y, progress);

    progress += 1 / speed;
  };
}

/**
 * @param {number} centerX center coords X
 * @param {number} centerY center coords Y
 * @param {number} radius the distance to rotate
 * @param {number} speed rotating speed
 * @param {function} item rotating object
 * @param {number} initialAngle enables the rotation of multiple objects simultaneously
 */


// function createRotator(centerX, centerY, radius, speed = 0.03, item, direction = "left", initialAngle = 0) {
//   if (checkCanvas()) return;

//   if (
//     typeof centerX !== "number" ||
//     typeof centerY !== "number" ||
//     typeof radius !== "number" ||
//     typeof speed !== "number"
//   ) {
//     console.warn("Invalid arguments: centerX, centerY, radius, and speed must be numbers.");
//     return;
//   }

//   if (typeof speed === "function" && typeof item === "undefined") {
//     item = speed;
//     speed = 0.03;
//     direction = "left";
//   }

//   let angle = initialAngle;
//   const rotationDirection = direction === "right" ? 1 : -1;

//   return function rotateItemAround() {
//     angle += speed * rotationDirection;

//     const x = centerX + radius * Math.cos(angle);
//     const y = centerY + radius * Math.sin(angle);

//     item(x, y, angle);
//   };
// }

function createRotator(centerX, centerY, radiusX, radiusY, speed = 0.03, item, direction = "left", initialAngle = 0) {
  if (checkCanvas()) return;

  if (
    typeof centerX !== "number" ||
    typeof centerY !== "number" ||
    typeof radiusX !== "number" ||
    typeof speed !== "number"
  ) {
    console.warn("Invalid arguments: centerX, centerY, radius, and speed must be numbers.");
    return;
  }

  // Support optional argument forms
  if (typeof speed === "function" && typeof item === "undefined") {
    item = speed;
    speed = 0.03;
    direction = "left";
  }

  let angle = initialAngle;
  const rotationDirection = direction === "right" ? 1 : -1;

  return function rotateItemAround() {
    angle += speed * rotationDirection;
    const x = centerX + radiusX * Math.cos(angle);
    const y = centerY + radiusY * Math.sin(angle);
    item(x, y, angle);
  };
}



/**
 * 
 * @param {number} x 
 * @param {number} y 
 * @param {number} width 
 * @param {number} height 
 * @param {string} bgColor 
 * @returns 
 */

function clearItem(x, y, width, height, bgColor = "#ffffff") {
  if (!canvas || !ctx) {
    console.warn("Canvas or 2D context not initialized.");
    return;
  }

  const padding = 2;
  ctx.fillStyle = bgColor;

  ctx.fillRect(
    x - width / 2  ,
    y - height  / 2 ,
    width + padding ,
    height + padding 
  );

  canvasBackupImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
}

/**
 * 
 * @returns returns a random color (վերադարցնում է պատահական գույն)
 */


function getRandomColor() {

  if(!checkCanvas || !ctx) {
    console.warn("Canvas or 2D context not initialized.");
    return
  }

  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}















































