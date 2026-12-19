// Tray for the honeycomb storage wall: a box with a perforated front that
// hangs on the wall with four clips on its back plate.
// Modelled standing, as it prints: bottom on the bed, front toward -y, the
// back plate against the wall at y = 0, clips toward +y.
// All sizes in mm. The stl-creator app overrides these with -D.

include <clip.scad>

width = 112; // outside width
height = 175; // overall height, back plate included
depth = 41; // front to back, back plate included (clips not counted)
bottom_hole = 70; // opening in the bottom; 0 = solid bottom
front_drop = 0; // how much lower the front is than the sides at the back
dividers = 0; // inner walls side to side, 0 to 4
label_text = ""; // cut into the top of the back plate, above the tray
label_width = 0; // width of the text (mm); 0 = as wide as fits (the app measures it)
font = ""; // e.g. "Roboto:style=Bold"; empty uses OpenSCAD's default font

wall = 3; // front, sides and back plate
floor_t = 5; // bottom
back_rise = 30; // the back plate stands this much above the front and sides
back_corner_r = 21; // round top corners of the back plate
divider_t = 2; // inner walls
min_front = 25; // the front never gets lower than this
text_depth = 1; // how deep the label is cut into the back plate
label_margin = 4; // free space around the label

// Clip grid of the honeycomb wall: holes are 41 mm apart side to side and
// 47.2 mm apart up and down. The four clips sit as far apart as fits.
clip_pitch_x = 41;
clip_pitch_z = 47.2;
clip_margin_x = 3.5; // clip outline to the side of the back plate
clip_margin_z = 6; // clip outline to the top or bottom of the back plate

// Perforation of the front: hexagonal holes, points left and right.
hole_r = 3.5; // centre to point
hole_web = 1.6; // material between two holes
hole_margin = 3; // solid border inside the walls

$fa = 2;
$fs = 0.4;

min_width = clip_width + clip_pitch_x + 2 * clip_margin_x;
min_height = clip_height + clip_pitch_z + 2 * clip_margin_z;
min_depth = 2 * wall + 10;

w = max(width, min_width);
h = max(height, min_height);
d = max(depth, min_depth);
wall_h = h - back_rise; // front and side walls
inner_w = w - 2 * wall;
front_h = max(wall_h - max(front_drop, 0), min(min_front, wall_h));
divs = min(max(round(dividers), 0), 4);
gap = min(max(bottom_hole, 0), inner_w);
corner_r = min(back_corner_r, back_rise - 1, w / 2 - 1);
// Label area: the part of the back plate above the tray, between the round
// corners.
label_box = [max(w - 2 * corner_r, 10), max(back_rise - 2 * label_margin, 4)];

clips_x = clip_pitch_x * floor((w - 2 * clip_margin_x - clip_width) / clip_pitch_x);
clips_z = clip_pitch_z * floor((h - 2 * clip_margin_z - clip_height) / clip_pitch_z);

eps = 0.01;

tray();

module tray() {
  difference() {
    union() {
      back_plate();
      intersection() {
        union() {
          box();
          dividers();
        }
        side_profile();
      }
      for (sx = [-1, 1], sz = [-1, 1])
        translate([sx * clips_x / 2, 0, h / 2 + sz * clips_z / 2]) wall_clip();
    }
    if (gap > 0) bottom_opening();
    if (label_text != "") label();
  }
}

module back_plate() {
  rotate([90, 0, 0])
    linear_extrude(wall)
      hull() {
        translate([-w / 2, 0]) square([w, h - corner_r]);
        for (sx = [-1, 1]) translate([sx * (w / 2 - corner_r), h - corner_r]) circle(corner_r);
      }
}

// Sides, front and bottom, open at the top, without the back plate.
module box() {
  difference() {
    translate([-w / 2, -d, 0]) cube([w, d - wall + eps, wall_h]);
    // inside
    translate([-w / 2 + wall, -d + wall, floor_t]) cube([inner_w, d - 2 * wall + 2 * eps, wall_h]);
    // perforated front
    translate([0, -d + wall + eps, 0]) rotate([90, 0, 0])
      linear_extrude(wall + 2 * eps) front_holes();
  }
}

// Sides that slope from full height at the back down to the front, seen
// from the side and extruded across the whole width.
module side_profile() {
  translate([-w / 2 - 1, 0, 0]) rotate([90, 0, 90])
    linear_extrude(w + 2)
      polygon([[-d - 1, -1], [1, -1], [1, wall_h], [-wall, wall_h], [-d, front_h], [-d - 1, front_h]]);
}

// Inner walls that split the tray into equal compartments, front to back.
module dividers() {
  if (divs > 0) {
    pitch = (inner_w + divider_t) / (divs + 1);
    for (i = [1:divs])
      translate([-inner_w / 2 - divider_t + i * pitch, -d + wall / 2, 0])
        cube([divider_t, d - wall, wall_h]);
  }
}

// Text cut into the back plate above the tray, scaled to fit the label area.
// The app measures the text in its font and passes label_width so it fits
// both ways; without it, the text fills the width.
module label() {
  // without a measured width, guess about 0.7 × the height per letter
  lw = min(label_width > 0 ? label_width : label_box.y * 0.7 * len(label_text), label_box.x);
  translate([0, -wall - eps, h - back_rise / 2])
    rotate([90, 0, 0]) mirror([0, 0, 1])
      linear_extrude(text_depth + eps)
        resize([lw, 0], auto = [false, true])
          text(label_text, size = 10, font = font, halign = "center", valign = "center");
}

// Hexagonal holes that fit whole inside the front, centred.
module front_holes() {
  x_max = w / 2 - wall - hole_margin;
  z_min = floor_t + hole_margin;
  z_max = front_h - wall - hole_margin;
  zc = (z_min + z_max) / 2;
  pitch = sqrt(3) * hole_r + hole_web; // centre to centre of touching neighbours
  dx = pitch * sqrt(3) / 2; // between columns
  half_h = sqrt(3) / 2 * hole_r;
  cols = ceil(x_max / dx) + 1;
  rows = ceil((z_max - z_min) / pitch / 2) + 1;
  for (i = [-cols:cols], j = [-rows:rows]) {
    x = i * dx;
    z = zc + j * pitch + (abs(i) % 2) * pitch / 2;
    if (abs(x) + hole_r <= x_max && z - half_h >= z_min && z + half_h <= z_max)
      translate([x, z]) circle(hole_r, $fn = 6);
  }
}

// Opening through the bottom, full depth, with 45° sides that print without
// supports. The side walls always stay, so the tray keeps its feet.
module bottom_opening() {
  intersection() {
    translate([0, eps, 0]) rotate([90, 0, 0])
      linear_extrude(d + wall + 2 * eps)
        polygon([[-gap / 2 - floor_t - eps, -eps], [gap / 2 + floor_t + eps, -eps], [gap / 2, floor_t], [-gap / 2, floor_t]]);
    translate([-inner_w / 2, -d - 1, -1]) cube([inner_w, d + 2, floor_t + 1 + eps]);
  }
}
