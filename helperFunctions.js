// Event listener for the "Show/Hide Orbit" button
const showOrbitBtn = document.getElementById("showOrbitBtn");
showOrbitBtn.addEventListener("click", () => {
  isShowOrbit = !isShowOrbit;
  showOrbitBtn.innerText = isShowOrbit ? "Hide orbit" : "Show orbit";
});

// Event listener for the "Show/Hide Stars" button
const showStarsBtn = document.getElementById("showStarsBtn");
showStarsBtn.addEventListener("click", () => {
  isAnimate = !isAnimate;
  showStarsBtn.innerText = isAnimate ? "Show stars" : "Hide stars";
});

const labelBtn = document.getElementById("labelForBtn");
labelBtn.addEventListener("click", () => {
  isAnimate = !isAnimate;
  labelBtn.innerText = isAnimate ? "Show stars and stop animate planets" : "hide starts and animate planets"});
 
/**
 * Generates a random integer between min and max (inclusive).
 * @param {number} min - The minimum value.
 * @param {number} max - The maximum value.
 * @returns {number} A random integer between min and max.
 */
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}