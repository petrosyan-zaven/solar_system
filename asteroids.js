/**
 * Represents an asteroid in the solar system.
 * Handles drawing and animating the asteroid along its orbit.
 */
class Asteroid {
  /**
   * Creates a new Asteroid instance.
   * @param {Object} opt - Configuration options for the asteroid.
   * @param {number} opt.speed - Orbital speed.
   * @param {number} opt.size - Size of the asteroid.
   * @param {number} opt.rX - Horizontal radius of the orbit.
   * @param {number} opt.rY - Vertical radius of the orbit.
   * @param {string} opt.direction - Direction of orbit ("left" or "right").
   */
  constructor(opt) {
    this.speed = opt.speed;
    this.size = opt.size;
    // this.direction = opt.direction
    this.startAngle = getRandomInt(0, 7);
    this.rotator = createRotator(
      mainParams.sunX,
      mainParams.sunY,
      opt.rX,
      opt.rY,
      this.speed,
      (x, y) => this.draw(x, y),
      opt.direction,
      this.startAngle
    );
  }

  /**
   * Draws the asteroid at the specified coordinates.
   * @param {number} x - The x-coordinate.
   * @param {number} y - The y-coordinate.
   */
  draw(x, y) {
    goTo(x, y);
    color("#fff");
    text(".", this.size);
  }

  animate() {
    this.rotator();
  }
}
