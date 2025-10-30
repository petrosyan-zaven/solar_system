class Planet {
  constructor(options) {
    this.name = options.name;
    this.emoji = options.emoji;
    this.size = options.size;
    this.centerX = options.centerX;
    this.centerY = options.centerY;
    this.radiusX = options.radiusX;
    this.radiusY = options.radiusY;
    this.initialAngle = options.initialAngle;

    this.rotator = createRotator(
      options.centerX,
      options.centerY,
      options.radiusX,
      options.radiusY,
      options.speed,
      (x, y) => this.draw(x, y),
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
      const moonRadius = 65;
      this.moonAngle += 0.1;
      const moonX = x + moonRadius * Math.cos(this.moonAngle);
      const moonY = y + moonRadius * Math.sin(this.moonAngle);
      goTo(moonX, moonY);
      text("🌒", 17);

      const satelliteRadius = 55;
      this.satelliteAngle += 0.1;
      const satX = x + satelliteRadius * Math.cos(this.satelliteAngle);
      const satY = y + satelliteRadius * Math.sin(this.satelliteAngle);
      goTo(satX, satY);
      text("🛰️", 15);
    }
  }

  animate() {
    this.rotator();
  }
}
