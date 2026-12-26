// Chair leg cap: a soft cap that slides over the end of a chair leg, so it
// does not damage the floor. Made for TPU. The leg may lean along its width and
// be cut off level with the floor; the cap follows that angle and stands flat.
// Prints as exported, without supports. Check edge cases with
// scripts/check-models.sh. All sizes in mm. The stl-creator app overrides
// these with -D.

leg_width = 45.5; // the leg, measured straight across its wide side
leg_thickness = 21.5; // the leg, measured straight across its narrow side
corner_radius = 8; // rounding of the leg; half the thickness makes round sides
angle = 25; // how far the leg leans from straight up, in degrees
height = 25; // how far the cap reaches up the leg
sole = 3; // material between the leg and the floor
wall = 2; // material around the leg
squeeze = 0.4; // the opening is this much smaller than the leg, so the cap grips

bevel = min(0.5, wall / 4); // slanted edges at the floor and around the opening
corner_steps = 24; // points per corner

assert(corner_radius <= min(leg_width, leg_thickness) / 2, "the corners are too round for this leg");
assert(angle >= 0 && angle < 45, "the leg leans too far to print without supports");

total = sole + height;

// Outline at height z, `grow` bigger than the opening on every side. Sizes are
// square to the leg; cut off level, a leaning leg is longer than it is wide.
function outline(z, grow) =
  let (
    // never quite sharp, so every outline has the same number of points
    r = max(corner_radius - squeeze / 2 + grow, 0.1),
    x = (leg_width - squeeze) / 2 + grow - r,
    y = (leg_thickness - squeeze) / 2 + grow - r
  )
  [
    for (corner = [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]], step = [0:corner_steps])
      let (a = corner[2] + 90 * step / corner_steps)
        [(corner[0] * x + r * cos(a)) / cos(angle) + z * tan(angle), corner[1] * y + r * sin(a), z]
  ];

// Solid skin over a list of outlines, closed at the first and the last one.
module skin(outlines) {
  n = len(outlines[0]);
  last = (len(outlines) - 1) * n;
  polyhedron(
    points = [for (o = outlines) each o],
    faces = [
      [for (i = [0:n - 1]) i],
      for (k = [0:len(outlines) - 2], i = [0:n - 1])
        let (j = (i + 1) % n) [k * n + i, (k + 1) * n + i, (k + 1) * n + j, k * n + j],
      [for (i = [n - 1:-1:0]) last + i],
    ],
    convexity = 4
  );
}

// up the outside, over the rim and down the inside to the sole
skin([
  outline(0, wall - bevel),
  outline(bevel, wall),
  outline(total - bevel, wall),
  outline(total, wall - bevel),
  outline(total, bevel),
  outline(total - bevel, 0),
  outline(sole, 0),
]);
