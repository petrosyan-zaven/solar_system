class Asteroid {
  constructor(opt) {
    this.speed = opt.speed;
    this.size = opt.size;
    // this.direction = opt.direction
    this.startAngle = getRandomInt(0, 7);
    this.rotator = createRotator(
      sX,
      sY,
      opt.rX,
      opt.rY,
      this.speed,
      (x, y) => this.draw(x, y),
      opt.direction,
      this.startAngle
    );
  }

  draw(x, y) {
    goTo(x, y);
    color("#fff");
    text(".", this.size);
  }

  animate() {
    this.rotator();
  }
}
