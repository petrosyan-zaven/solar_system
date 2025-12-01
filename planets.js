
class Planet {

  constructor(options) {
    this.name = options.name;
    this.emoji = options.emoji;
    this.size = options.size;
    this.centerX = mainParams.sunX - this.size / 2;// Adjusted to center the planet on its orbit
    this.centerY = mainParams.sunY + this.size / 2;// Adjusted to center the planet on its orbit
    this.radiusX = options.radiusX;
    this.radiusY = options.radiusY;
    this.initialAngle = options.initialAngle;

    this.currentAngle = options.initialAngle;

    this.rotator = createRotator(
      this.centerX,
      this.centerY,
      options.radiusX,
      options.radiusY,
      options.speed,
      (x, y, angle) => {
        this.draw(x, y);
        this.currentAngle = angle;
      },
      options.direction,
      options.initialAngle
    );
    this.hasMoon = options.hasMoon || false;
    this.moonAngle = 0;
    this.satelliteAngle = 160;
  }


  draw(x, y) {
    goTo(x, y);
    text(this.emoji, this.size);

    if (this.hasMoon) {
      this.moonAngle += 0.05
      const moonX = x + (planetsParams.moonRadiusX + this.size / 2) * Math.cos(this.moonAngle);
      const moonY = y + (planetsParams.moonRadiusY + this.size / 2) * Math.sin(this.moonAngle);

      goTo(moonX, moonY);
      text("🌒", 15);

    this.satelliteAngle += 0.05;
    const satX = x + (planetsParams.moonRadiusX + this.size / 2 + 5) * Math.cos(this.satelliteAngle);
    const satY = y + (planetsParams.moonRadiusY + this.size / 2 + 5) * Math.sin(this.satelliteAngle);

      goTo(satX, satY);
      text("🛰️", 13);
    }
  }

  animate() {
    this.rotator();
  }
}
