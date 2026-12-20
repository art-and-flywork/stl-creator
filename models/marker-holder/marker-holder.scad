// Angled marker holder in two parts: a block with tilted holes for markers,
// and a wall plate that hangs on the honeycomb storage wall. The block slides
// down over dovetail rails on the plate, or stands on its own on a table.
// Both parts are modelled standing, as they print: bottom on the bed, front
// toward -y, back toward +y. All sizes in mm. The app overrides these with -D.

include <../honeycomb-tray/clip.scad>

part = "both"; // "both", "holder" or "wall"
columns = 4; // markers side by side
rows = 3; // markers front to back
tilt = 30; // how far the markers lean forward, in degrees from upright
marker_d = 16; // thickness of a marker
spacing = 3; // material between two holes
hole_depth = 45; // how deep a marker goes in

play = 1; // a hole is this much wider than the marker
rim = 3; // solid border around the holes, on the top face
floor_t = 3; // under the holes
chamfer = 1; // bevel on the top edge of each hole

// Dovetail between the block and the wall plate.
dt_neck = 8; // width at the plate
dt_depth = 4; // how far a rail sticks out
dt_angle = 25; // flank angle from straight out
dt_play = 0.3; // gap all round in the slot
dt_stop = 8; // closed top of the slot: the block rests on the rails here
dt_spacing = 60; // rails are at most this far apart
dt_margin = 14; // rail centre to the side of the block

// Wall plate with the honeycomb wall's clip grid: holes 41 mm apart side to
// side, 47.2 mm up and down. Four clips sit as far apart as the plate allows.
plate_t = 4;
plate_corner_r = 6;
clip_pitch_x = 41;
clip_pitch_z = 47.2;
clip_margin_x = 3.5; // clip outline to the side of the plate
clip_margin_z = 6; // clip outline to the top or bottom of the plate
part_gap = 10; // between the two parts on the print bed

$fa = 2;
$fs = 0.4;

eps = 0.01;

cols = min(max(round(columns), 1), 12);
rws = min(max(round(rows), 1), 12);
a = min(max(tilt, 0), 45);
hole_d = marker_d + play;
pitch = hole_d + spacing;

// The grid of holes, in its own tilted frame: across (x), down the slope
// (u, from back to front) and along the markers (v).
grid_w = cols * pitch - spacing + 2 * rim;
grid_u = rws * pitch - spacing + 2 * rim;
grid_v = hole_depth + floor_t;

// Room behind the holes for the dovetail slots, and under them for a base.
dt_tip = dt_neck + 2 * dt_depth * tan(dt_angle);
back = dt_depth + dt_play + 3;
base = floor_t;

// Side profile of the block (y toward the front is negative): flat bottom,
// upright back, a short flat top at the back, the slope with the holes, and
// an upright front.
top_back = [-(back + grid_v * sin(a)), base + grid_u * sin(a) + grid_v * cos(a)];
top_front = [-(back + grid_u * cos(a) + grid_v * sin(a)), base + grid_v * cos(a)];
block_d = -top_front.x;
block_h = top_back.y;

rail_len = block_h - dt_stop;
rails = grid_w - 2 * dt_margin < dt_tip ? 1 : ceil((grid_w - 2 * dt_margin) / dt_spacing) + 1;
rail_step = rails > 1 ? (grid_w - 2 * dt_margin) / (rails - 1) : 0;

min_plate_w = clip_width + clip_pitch_x + 2 * clip_margin_x;
min_plate_h = clip_height + clip_pitch_z + 2 * clip_margin_z;
plate_w = max(grid_w, min_plate_w);
plate_h = max(block_h, min_plate_h);
clips_x = clip_pitch_x * floor((plate_w - 2 * clip_margin_x - clip_width) / clip_pitch_x);
clips_z = clip_pitch_z * floor((plate_h - 2 * clip_margin_z - clip_height) / clip_pitch_z);

if (part == "holder") {
  holder();
} else if (part == "wall") {
  wall_plate();
} else if (part == "both") {
  translate([-(plate_w + part_gap) / 2, 0, 0]) holder();
  translate([(grid_w + part_gap) / 2, 0, 0]) wall_plate();
}

// The block: the side profile across the full width, minus the marker holes
// and the dovetail slots.
module holder() {
  difference() {
    translate([-grid_w / 2, 0, 0]) rotate([90, 0, 90])
      linear_extrude(grid_w)
        polygon([[0, 0], [top_front.x, 0], top_front, top_back, [0, top_back.y]]);
    tilted() holes();
    rail_positions() translate([0, eps, -eps]) dovetail(dt_play, rail_len + eps);
  }
}

// From the tilted frame to the block: the back edge of the grid's bottom sits
// at the back wall, the markers lean forward by `a`.
module tilted() {
  translate([0, -back, base + grid_u * sin(a)]) rotate([a, 0, 0]) children();
}

module holes() {
  for (i = [0:cols - 1], j = [0:rws - 1]) {
    x = (i - (cols - 1) / 2) * pitch;
    u = rim + hole_d / 2 + j * pitch;
    translate([x, -u, floor_t]) {
      cylinder(d = hole_d, h = grid_v);
      translate([0, 0, hole_depth - chamfer]) cylinder(d1 = hole_d, d2 = hole_d + 2 * chamfer + 2 * eps, h = chamfer + eps);
    }
  }
}

// Wall plate with four clips on the back and the rails on the front.
module wall_plate() {
  rotate([90, 0, 0]) translate([0, 0, -eps])
    linear_extrude(plate_t + eps)
      hull() {
        translate([-plate_w / 2, 0]) square([plate_w, plate_h - plate_corner_r]);
        for (sx = [-1, 1]) translate([sx * (plate_w / 2 - plate_corner_r), plate_h - plate_corner_r]) circle(plate_corner_r);
      }
  rail_positions() translate([0, -plate_t + eps, 0]) dovetail(0, rail_len);
  for (sx = [-1, 1], sz = [-1, 1])
    translate([sx * clips_x / 2, 0, plate_h / 2 + sz * clips_z / 2]) wall_clip();
}

module rail_positions() {
  for (k = [0:rails - 1])
    translate([rails > 1 ? -(grid_w / 2 - dt_margin) + k * rail_step : 0, 0, 0]) children();
}

// One dovetail, from y = 0 toward -y, `h` tall; `grow` makes the slot that
// fits around a rail.
module dovetail(grow, h) {
  linear_extrude(h)
    polygon([
      [-dt_neck / 2 - grow, eps],
      [dt_neck / 2 + grow, eps],
      [dt_tip / 2 + grow, -dt_depth - grow],
      [-dt_tip / 2 - grow, -dt_depth - grow],
    ]);
}
