// Angled marker holder in two parts: a block with rows of square cells that
// slope down into it, and a wall plate that hangs on the honeycomb storage
// wall. Two tapered rails on the back of the block slide down into grooves
// in the plate; the block also stands on its own on a table.
// Seen from the side, the block has an upright front and back. The cells
// open in the front, stacked above each other, and run down toward the back
// at `angle`. The bottom has a flat foot at the back and then follows the
// lowest row. The outer side walls and the top wall have a lattice window
// at every cell.
// Both parts are modelled standing, as they are used: bottom down, front
// toward -y, back toward +y. The plate has a flat front, so it prints lying
// on that face with the clips up. All sizes in mm. The app overrides these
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
back_min = 35; // the back is at least this tall (room for the rails and one row of clips)
foot_min = 0.4; // flat part of the bottom, at the back: at least this share of the depth

// Diamond lattice in the outer walls, one window per cell, to save filament:
// in both side walls and in the top wall over the top row. A frame of
// `frame` around ribs of `rib`, `lattice` apart, at 45° to the cells. The
// dividers stay solid.
frame = 2.4;
rib = 1.2;
lattice = 6;

// Tapered dovetail rails on the back of the block, grooves in the plate:
// narrow at the bottom, wide at the top, so the block wedges itself tight as
// it slides down. The grooves are open at the top of the plate.
dt_neck_bottom = 6; // width at the back of the block, at the bottom
dt_neck = 12; // width at the back of the block, at the top
dt_depth = 4; // how far a rail sticks out
dt_angle = 20; // flank angle from straight out
dt_play = 0.3; // gap all round in the groove
dt_stop = 6; // closed bottom of the groove
dt_margin = 12; // rail centre to the side of the block, at least

// Wall plate, exactly as tall as the back of the block. The honeycomb wall
// has holes at the same height every 41 mm side to side, and every 23.6 mm up
// and down. Four clips sit as far apart as the plate allows; a plate too low
// for two rows gets one row, with a clip in every hole across.
plate_t = 8; // room for the grooves in front and the clips behind
plate_corner_r = 6;
clip_pitch_x = 41;
clip_pitch_z = 23.6;
clip_margin_x = 3.5; // clip outline to the side of the plate
clip_margin_z = 6; // clip outline to the top or bottom of the plate
part_gap = 10; // between the two parts on the print bed

$fa = 2;
$fs = 0.4;

eps = 0.01;

cols = min(max(round(columns), 1), 12);
rws = min(max(round(rows), 1), 12);
a = min(max(angle, 25), 60);
cell = marker_size + play;
pitch = cell + divider;

// Solid back wall behind the cells, that carries the rails.
back = 3;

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
// The top runs parallel to the cells, `rim` above the top row, and the back
// is at least back_min tall.
top_front = row_z(0) + (cell / 2 + rim) / cos(a);
top_back = max(top_front - block_d * tan(a), back_min);

// The bottom: flat at the back, then up toward the front, parallel to the
// lowest row and `rim` under it. The flat foot is at least foot_min of the
// depth, so the block stands steady and sticks to the bed.
lower_front = row_z(rws - 1) - (cell / 2 + rim) / cos(a);
foot = max(block_d - lower_front / tan(a), foot_min * block_d);
bottom_front = (block_d - foot) * tan(a);

back_h = top_back;

rail_len = back_h - dt_stop;
rail_x = max(grid_w / 2 - dt_margin - dt_neck / 2, 0);

min_plate_w = clip_width + clip_pitch_x + 2 * clip_margin_x;
plate_w = max(grid_w, min_plate_w);
plate_h = back_h;
clips_x = clip_pitch_x * floor((plate_w - 2 * clip_margin_x - clip_width) / clip_pitch_x);
clips_z = clip_pitch_z * floor((plate_h - 2 * clip_margin_z - clip_height) / clip_pitch_z);
clip_xs = clips_z > 0 ? [-clips_x / 2, clips_x / 2] : [-clips_x / 2:clip_pitch_x:clips_x / 2 + eps];
clip_zs = clips_z > 0 ? [-clips_z / 2, clips_z / 2] : [0];

if (part == "holder") {
  holder();
} else if (part == "wall") {
  wall_plate();
} else if (part == "both") {
  translate([-(plate_w + part_gap) / 2, 0, 0]) holder();
  translate([(grid_w + part_gap) / 2, 0, 0]) wall_plate();
}

// The block: the side profile across the full width, minus the cells and
// the windows, plus the rails on the back.
module holder() {
  difference() {
    translate([-grid_w / 2, 0, 0]) rotate([90, 0, 90])
      linear_extrude(grid_w)
        profile();
    cells();
    windows();
  }
  rails(0, 0.5);
}

// Side profile: upright front and back, a flat foot at the back that runs
// up toward the front, and a top that rises to the front.
module profile() {
  polygon([[0, 0], [-foot, 0], [-block_d, bottom_front], [-block_d, top_front], [0, top_back]]);
}

// One cell seen from the side: from in front of the block down to its
// closed end.
module cell_side(j) {
  translate([-block_d, row_z(j)]) rotate(-a) translate([-cell, -cell / 2]) square([cell_depth + cell, cell]);
}

// The lattice window in the side wall of a cell, seen from the side: the
// part of the cell inside the block, inset by the frame, minus the ribs.
module window(j) {
  difference() {
    offset(delta = -frame)
      intersection() {
        cell_side(j);
        translate([-block_d, 0]) square([block_d, top_front]);
      }
    translate([-block_d, row_z(j)]) rotate(-a)
      ribs();
  }
}

module ribs() {
  for (r = [45, -45], k = [-20:20])
    rotate(r) translate([-200, k * lattice - rib / 2]) square([400, rib]);
}

// The lattice window in the top wall over a cell of the top row, flat in
// the cell's own frame: across (x) and along the cell (y, 0 at the front).
module top_window() {
  difference() {
    translate([-cell / 2 + frame, frame]) square([cell - 2 * frame, cell_depth - 2 * frame]);
    ribs();
  }
}

// The windows cut through both outer side walls into the outer cells, and
// through the top wall into the top row.
module windows() {
  for (sx = [-1, 1]) mirror([sx < 0 ? 1 : 0, 0, 0])
    translate([grid_w / 2 - rim - 0.2, 0, 0]) rotate([90, 0, 90])
      linear_extrude(rim + 1.2) for (j = [0:rws - 1]) window(j);
  for (i = [0:cols - 1])
    translate([(i - (cols - 1) / 2) * pitch, -block_d, row_z(0)]) rotate([-a, 0, 0])
      translate([0, 0, cell / 2 - 0.2]) linear_extrude(rim + 1.2) top_window();
}

// Square cells: from in front of the block (so the front cuts the opening)
// down along the slope to the closed end, `cell_depth` along the middle.
module cells() {
  for (i = [0:cols - 1], j = [0:rws - 1])
    translate([(i - (cols - 1) / 2) * pitch, -block_d, row_z(j)])
      rotate([-a, 0, 0])
        translate([-cell / 2, -cell, -cell / 2]) cube([cell, cell_depth + cell, cell]);
}

// Wall plate with the clips on the back and the grooves in the front.
module wall_plate() {
  difference() {
    rotate([90, 0, 0]) translate([0, 0, -eps])
      linear_extrude(plate_t + eps)
        hull() {
          translate([-plate_w / 2, 0]) square([plate_w, plate_h - plate_corner_r]);
          for (sx = [-1, 1]) translate([sx * (plate_w / 2 - plate_corner_r), plate_h - plate_corner_r]) circle(plate_corner_r);
        }
    translate([0, -plate_t, 0]) grooves();
  }
  for (x = clip_xs, z = clip_zs)
    translate([x, 0, plate_h / 2 + z]) wall_clip();
}

// Two tapered dovetails from y = 0 toward +y, from dt_stop up to the top of
// the back. `grow` makes them a groove; `into` lets them reach back past
// y = 0. On a narrow block the two merge into one.
module rails(grow, into) {
  for (sx = rail_x > 0 ? [-1, 1] : [0])
    translate([sx * rail_x, 0, dt_stop - grow])
      hull() {
        linear_extrude(eps) dovetail_section(dt_neck_bottom, grow, into);
        translate([0, 0, rail_len + grow - eps]) linear_extrude(eps) dovetail_section(dt_neck, grow, into);
      }
}

// The grooves: the rails with play, then on through the top of the plate.
module grooves() {
  rails(dt_play, 1);
  for (sx = rail_x > 0 ? [-1, 1] : [0])
    translate([sx * rail_x, 0, back_h - eps])
      linear_extrude(1) dovetail_section(dt_neck, dt_play, 1);
}

module dovetail_section(neck, grow, into) {
  tip = neck + 2 * dt_depth * tan(dt_angle);
  polygon([
    [-neck / 2 - grow, -into],
    [neck / 2 + grow, -into],
    [tip / 2 + grow, dt_depth + grow],
    [-tip / 2 - grow, dt_depth + grow],
  ]);
}
