class Star {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
  }
  draw() {
    color("gray");
    goTo(this.x, this.y)
    text("  ⋆  ", this.size)
  }
}