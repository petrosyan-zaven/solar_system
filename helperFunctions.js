const showOrbitBtn = document.getElementById("showOrbitBtn");
showOrbitBtn.addEventListener("click", () => {
  isShowOrbit = !isShowOrbit;
  showOrbitBtn.innerText = isShowOrbit ? "Hide orbit" : "Show orbit";
});

const showStarsBtn = document.getElementById("showStarsBtn");
showStarsBtn.addEventListener("click", () => {
  isAnimate = !isAnimate;
  showStarsBtn.innerText = isShowOrbit ? "Hide stars":  "Show starts" ;
});