// Angled marker holder in two parts: a block with rows of square cells that
// slope down into it, and a wall plate that hangs on the honeycomb storage
// wall. The block slides down over two tapered rails on the plate, or stands
// on its own on a table.
// Seen from the side, the block has an upright front and back and a flat
// bottom. The cells open in the front, stacked above each other, and run
// down toward the back at `angle`; the top runs parallel to them.
// Both parts are modelled standing, as they are used: bottom on the bed,
// front toward -y, back toward +y. All sizes in mm. The app overrides these
// with -D.

include <../honeycomb-tray/clip.scad>

part = "both"; // "both", "holder" or "wall"
columns = 3; // markers side by side
rows = 4; // rows of markers, stacked in the front
angle = 30; // slope of the markers, in degrees above level
marker_size = 16; // thickness of a round marker, or the side of a square one
divider = 1.6; // dividers between the cells
cell_depth = 45; // how deep a marker goes in, along its middle

play = 1; // a cell is this much wider than the marker
rim = 2.4; // outer walls around the cells, and the top
floor_t = 2.4; // closed end of the cells
base = 3; // under the lowest cell
back_min = 35; // the back is at least this tall (room for the rails)

// Tapered dovetail between the block and the wall plate: wide at the bottom,
// narrow at the top, so the block wedges itself tight as it slides down.
dt_neck = 12; // width at the plate, at the bottom
dt_neck_top = 6; // width at the plate, at the top
dt_depth = 4; // how far a rail sticks out
dt_angle = 20; // flank angle from straight out
dt_play = 0.3; // gap all round in the groove
dt_stop = 6; // closed top of the groove
dt_margin = 12; // rail centre to the side of the block, at least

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
a = min(max(angle, 15), 80);
cell = marker_size + play;
pitch = cell + divider;

// Room behind the cells for the grooves.
back = dt_depth + dt_play + 2;

grid_w = cols * pitch - divider + 2 * rim;

// Side view: y toward the back, z up. A cell runs from the front down
// toward the back at `a` above level.
// The deepest point of a cell is the upper corner of its closed end; it stays
// `back` in front of the back.
block_d = (cell_depth + floor_t) * cos(a) + cell / 2 * sin(a) + back;
// Where the middle of each row meets the front: the lowest row keeps `base`
// under the lower corner of its closed end, the others stack above it.
row_z0 = base + (cell_depth + floor_t) * sin(a) + cell / 2 * cos(a);
function row_z(j) = row_z0 + (rws - 1 - j) * pitch / cos(a);
// The top runs parallel to the cells, `rim` above the top row.
top_front = row_z(0) + (cell / 2 + rim) / cos(a);
top_back = top_front - block_d * tan(a);

back_h = max(top_back, back_min);
block_h = max(top_front, back_h);

rail_len = back_h - dt_stop;
rail_x = max(grid_w / 2 - dt_margin - dt_neck / 2, 0);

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

// The block: the side profile across the full width, minus the cells and
// the grooves.
module holder() {
  difference() {
    translate([-grid_w / 2, 0, 0]) rotate([90, 0, 90])
      linear_extrude(grid_w)
        profile();
    cells();
    rails(dt_play, rail_len + 1, 0);
  }
}

// Side profile: upright front and back, flat bottom, the top parallel to the
// cells, and at least back_min tall at the back.
module profile() {
  hull() {
    polygon([[0, 0], [-block_d, 0], [-block_d, top_front], [0, top_back]]);
    polygon([[0, 0], [0, back_h], [-eps, back_h]]);
  }
}

// Square cells: from in front of the block (so the front cuts the opening)
// down along the slope to the closed end, `cell_depth` along the middle.
module cells() {
  for (i = [0:cols - 1], j = [0:rws - 1])
    translate([(i - (cols - 1) / 2) * pitch, -block_d, row_z(j)])
      rotate([-a, 0, 0])
        translate([-cell / 2, -cell, -cell / 2]) cube([cell, cell_depth + cell, cell]);
}

// Wall plate with four clips on the back and the rails on the front.
module wall_plate() {
  rotate([90, 0, 0]) translate([0, 0, -eps])
    linear_extrude(plate_t + eps)
      hull() {
        translate([-plate_w / 2, 0]) square([plate_w, plate_h - plate_corner_r]);
        for (sx = [-1, 1]) translate([sx * (plate_w / 2 - plate_corner_r), plate_h - plate_corner_r]) circle(plate_corner_r);
      }
  translate([0, -plate_t + eps, 0]) rails(0, rail_len, eps);
  for (sx = [-1, 1], sz = [-1, 1])
    translate([sx * clips_x / 2, 0, plate_h / 2 + sz * clips_z / 2]) wall_clip();
}

// Two tapered dovetails from y = 0 toward -y, `h` tall; `grow` makes the
// groove that fits around a rail, `into` lets a rail reach into the plate.
// On a narrow block the two rails merge into one.
module rails(grow, h, into) {
  for (sx = rail_x > 0 ? [-1, 1] : [0])
    translate([sx * rail_x, 0, -grow]) dovetail(grow, h + grow, into);
}

module dovetail(grow, h, into) {
  hull() {
    linear_extrude(eps) dovetail_section(dt_neck, grow, into);
    translate([0, 0, h - eps]) linear_extrude(eps) dovetail_section(dt_neck_top, grow, into);
  }
}

module dovetail_section(neck, grow, into) {
  tip = neck + 2 * dt_depth * tan(dt_angle);
  polygon([
    [-neck / 2 - grow, into + eps],
    [neck / 2 + grow, into + eps],
    [tip / 2 + grow, -dt_depth - grow],
    [-tip / 2 - grow, -dt_depth - grow],
  ]);
}
