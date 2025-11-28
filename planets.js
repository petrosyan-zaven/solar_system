/**
 * Represents a planet in the solar system.
 * Handles drawing and animating the planet, including its orbit and optional moon/satellite.
 */
class Planet {
  /**
   * Creates a new Planet instance.
   * @param {Object} options - Configuration options for the planet.
   * @param {string} options.name - Name of the planet.
   * @param {string} options.emoji - Emoji representation of the planet.
   * @param {number} options.size - Size of the planet.
   * @param {number} options.radiusX - Horizontal radius of the orbit.
   * @param {number} options.radiusY - Vertical radius of the orbit.
   * @param {number} options.speed - Orbital speed.
   * @param {string} options.direction - Direction of orbit ("left" or "right").
   * @param {number} options.initialAngle - Starting angle on the orbit.
   * @param {boolean} [options.hasMoon] - Whether the planet has a moon.
   */
  constructor(options) {
    this.name = options.name;
    this.emoji = options.emoji;
    this.size = options.size;
    this.centerX = mainParams.sunX - this.size / 2;// Adjusted to center the planet on its orbit
    this.centerY = mainParams.sunY + this.size / 2;// Adjusted to center the planet on its orbit
    this.radiusX = options.radiusX;
    this.radiusY = options.radiusY;
    this.initialAngle = options.initialAngle;

    this.rotator = createRotator(
      this.centerX,
      this.centerY,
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

  /**
   * Draws the planet and its satellites at the specified coordinates.
   * @param {number} x - The x-coordinate.
   * @param {number} y - The y-coordinate.
   */
  draw(x, y) {
    goTo(x, y);
    text(this.emoji, this.size);

    if (this.hasMoon) {
      const moonRadius = mainParams.maxOrbitX * 0.055;
      this.moonAngle += 0.05;
      const moonX = x + moonRadius * Math.cos(this.moonAngle);
      const moonY = y + moonRadius * Math.sin(this.moonAngle);
      goTo(moonX, moonY);
      text("🌒", 15);

      const satelliteRadius = mainParams.maxOrbitX * 0.052;
      this.satelliteAngle += 0.05;
      const satX = x + satelliteRadius * Math.cos(this.satelliteAngle);
      const satY = y + satelliteRadius * Math.sin(this.satelliteAngle);
      goTo(satX, satY);
      text("🛰️", 13);
    }
  }

  /**
   * Animates the planet by updating its position along the orbit.
   */
  animate() {
    this.rotator();
  }
}
