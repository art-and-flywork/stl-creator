// Onigiri rice mold: base with lip, outer ring, and press with handle.
// One printable plate. Check edge cases with scripts/check-models.sh.
// All sizes in mm. The stl-creator app overrides these with -D.

diameter = 90; // rice cavity width (inner opening of the ring)
height = 35; // ring / rice thickness
corners = 3; // 3 = classic triangle, up to 5
corner_radius = 12; // how soft the corners are (mm)
handle_length = 38; // tip-to-tip length of the press handle (mm)
handle_height = 15; // how tall the handle stands above the press plate (mm)
handle_width = 5; // thickness of the round grip rim (mm)

wall = 3.5;
clearance = 0.4; // press sits loose inside the ring
base_t = 2.5;
lip_h = 4;
plate_margin = 6; // base plate beyond the ring
handle_web = 3; // thin panel inside the rim (at most half the rim)
gap = 10; // space between parts on the plate

// Arcs get more segments as they grow: at most 2° or 0.4 mm per segment,
// so big corners stay smooth and small ones stay light.
$fa = 2;
$fs = 0.4;

assert(corners >= 3 && corners <= 5, "corners must be 3, 4 or 5");

// Cap below the inradius so offset(delta=-r) does not erase the polygon.
max_corner_r = diameter / 2 * cos(180 / corners) * 0.9;
corner_r = min(max(corner_radius, 0.5), max_corner_r);

// Smallest width of the press (flat-to-flat). Safer than diameter: a triangle's
// plate is much narrower than its circumdiameter, and corner rounding pulls
// the tips in further.
press_min_w = (diameter - 2 * clearance) * cos(180 / corners);
handle_max = press_min_w - 5;
grip_d = min(max(handle_width, 3), 14);
web_t = min(handle_web, grip_d / 2);
handle_l = min(max(handle_length, grip_d + 4), max(handle_max, grip_d + 4));
handle_h = max(handle_height, grip_d + 2);

// Rounded regular n-gon whose overall width is about `d`.
module profile(d) {
  offset(r = corner_r)
    offset(delta = -corner_r)
      circle(d = d, $fn = corners);
}

// Cross-section of the grip rim: round, with a 45° point toward the inside
// of the handle, so the top bar prints without supports. `u` points outward.
module rim_profile(r) {
  hull() {
    circle(r = r);
    translate([-r * sqrt(2), 0]) square(0.01, center = true);
  }
}

// Arched handle: a round rim (two posts and a top bar with rounded bends)
// around a thin panel, like a dumbbell in cross-section.
module handle() {
  r = grip_d / 2;
  xc = handle_l / 2 - r; // post centre lines
  zt = handle_h - r; // top bar centre line
  bend = max(min(8, xc, zt), 0.01);
  post_h = zt - bend;
  bar = 2 * (xc - bend);

  // posts
  for (side = [0, 1]) mirror([side, 0, 0])
    translate([xc, 0, 0]) linear_extrude(post_h) rim_profile(r);
  // top bar
  if (bar > 0.01)
    translate([0, 0, zt]) rotate([0, -90, 0])
      linear_extrude(bar, center = true) rim_profile(r);
  // bends (clipped so the profile never crosses the bend's axis)
  for (side = [0, 1]) mirror([side, 0, 0])
    translate([xc - bend, 0, post_h]) rotate([90, 0, 0])
      rotate_extrude(angle = 90)
        intersection() {
          translate([bend, 0]) rim_profile(r);
          translate([0, -r]) square([bend + r + 1, 2 * r]);
        }
  // panel
  rotate([90, 0, 0])
    linear_extrude(web_t, center = true)
      hull() {
        translate([-xc, 0]) square([2 * xc, max(post_h, 0.01)]);
        for (side = [-1, 1]) translate([side * (xc - bend), post_h]) circle(r = bend);
      }
}

module ring() {
  linear_extrude(height)
    difference() {
      offset(r = wall) profile(diameter);
      profile(diameter);
    }
}

module base() {
  // Flat plate wider than the ring, plus a lip the ring sits over.
  linear_extrude(base_t)
    offset(r = wall + plate_margin) profile(diameter);
  translate([0, 0, base_t])
    linear_extrude(lip_h)
      offset(r = -0.15) profile(diameter);
}

module press() {
  inner = diameter - 2 * clearance;
  linear_extrude(base_t)
    profile(inner);
  translate([0, 0, base_t])
    handle();
}

// Footprint width of one part (ring / base plate is the widest).
part_w = diameter + 2 * wall + 2 * plate_margin;
step = part_w + gap;

translate([-step, 0, 0]) base();
ring();
translate([step, 0, 0]) press();
