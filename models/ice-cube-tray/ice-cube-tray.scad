// Ice cube tray: a grid of tapered cups under one raised rim, open side up.
// Prints without supports. Check edge cases with scripts/check-models.sh.
// All sizes in mm. The stl-creator app overrides these with -D.

cube_width = 30; // one ice cube, left to right, at the top
cube_length = 30; // one ice cube, front to back, at the top
cube_height = 25; // depth of the ice, up to the top of the dividers
columns = 5; // ice cubes from left to right
rows = 3; // ice cubes from front to back

wall = 1.2; // cup walls: 3 lines of a 0.4 mm nozzle
floor_t = 1.2; // bottom of each cup, thin enough to push in
rim_h = 3; // outer edge above the dividers: room for ice, which grows 9%
rim_w = 5; // how far the rim sticks out around the tray, against bending
taper = 8; // cup walls lean out this many degrees, so the ice lets go

$fn = 48;

assert(columns >= 1 && rows >= 1, "the tray needs at least one ice cube");

smallest = min(cube_width, cube_length);
// how much narrower a cup is at the bottom, per side; less on tall thin cubes
inset = min(cube_height * tan(taper), smallest * 0.12);
corner_r = min(4, smallest * 0.2); // upright corners of the ice
edge = min(2, smallest * 0.1); // slanted edge around the bottom of the ice

pitch_x = cube_width + wall;
pitch_y = cube_length + wall;
tray_width = columns * pitch_x + wall;
tray_length = rows * pitch_y + wall;
top = floor_t + cube_height; // top of the dividers
eps = 0.01;

// Rectangle around the origin with round corners.
module rounded(w, l, r) {
  offset(r = r) square([w - 2 * r, l - 2 * r], center = true);
}

// The whole tray from above, made bigger (or smaller) by d on every side.
module outline(d = 0) {
  rounded(tray_width + 2 * d, tray_length + 2 * d, corner_r + wall + d);
}

// The ice cube itself.
module ice() {
  hull() {
    translate([0, 0, floor_t]) linear_extrude(eps)
      rounded(cube_width - 2 * (inset + edge), cube_length - 2 * (inset + edge), corner_r);
    translate([0, 0, floor_t + edge]) linear_extrude(eps)
      rounded(cube_width - 2 * inset, cube_length - 2 * inset, corner_r);
    translate([0, 0, top - eps]) linear_extrude(eps)
      rounded(cube_width, cube_length, corner_r);
  }
  // cut on into the space above the dividers
  translate([0, 0, top - eps]) linear_extrude(1)
    rounded(cube_width, cube_length, corner_r);
}

// Outside of one cup. It stands on its own on the print bed and leans out
// until it meets its neighbours. Square at the top, so no holes are left
// where four cups meet.
module cup() {
  w = cube_width + 2 * wall;
  l = cube_length + 2 * wall;
  hull() {
    linear_extrude(eps) rounded(w - 2 * inset, l - 2 * inset, corner_r + wall);
    translate([0, 0, top - eps]) linear_extrude(eps) square([w, l], center = true);
  }
}

// Ledge around the outside of the tray: a straight edge as high as the rim,
// then a 45 degree slope back to the cups, so it prints without supports.
// Hollow inside the tray walls, to keep the space between the cups open.
module ledge() {
  in = 2 * wall; // start the slope inside the walls, so it always meets the cups
  difference() {
    hull() {
      translate([0, 0, top - rim_w - in]) linear_extrude(eps) outline(-in);
      translate([0, 0, top]) linear_extrude(rim_h) outline(rim_w);
    }
    translate([0, 0, top - rim_w - in - 1]) linear_extrude(rim_w + in + rim_h + 2) outline(-wall);
  }
}

module each_cube() {
  for (x = [0 : columns - 1], y = [0 : rows - 1])
    translate([(x - (columns - 1) / 2) * pitch_x, (y - (rows - 1) / 2) * pitch_y, 0])
      children();
}

difference() {
  union() {
    // cups and rim, with the corners of the whole tray rounded off
    intersection() {
      union() {
        each_cube() cup();
        translate([0, 0, top - eps]) linear_extrude(rim_h + eps)
          square([tray_width, tray_length], center = true);
      }
      linear_extrude(top + rim_h) outline();
    }
    ledge();
  }
  each_cube() ice();
  // one shallow basin above the dividers, so the water spreads to every cup
  translate([0, 0, top]) linear_extrude(rim_h + 1) outline(-wall);
}
