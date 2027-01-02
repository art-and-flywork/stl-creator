// Stackable box with an optional lid. The bottom of a box drops into the rim
// of the one below and stands on a flat ledge there, so the walls line up and
// nothing sticks out above the rim. A lid has the same bottom and the same
// rim, so boxes also stack on lids.
// The ledge doubles as the stiff edge that keeps the long walls straight, and
// closed corners carry the stack. Every overhang is 45 degrees: no supports.
// See README.md for the calculations. All sizes in mm. The stl-creator app
// overrides these with -D.

part = "box"; // "box", "lid" or "both" to print; "stack" shows boxes on each other, with the lid on top
width = 164; // outside, left to right along the front
length = 240; // outside, front to back
height = 122; // outside, one box on its own
corner_radius = 8; // round corners, seen from above
wall = 1.6; // side walls
floor_t = 3; // bottom; thick with infill is stiffer than thin and solid
bottom = "diamonds"; // the underside: "smooth", "lines" (only a grid of diamond lines touches the print bed, with small domes in between) or "diamonds" (shallow grooves between large diamonds); the last two against corners that lift while printing
holes = true; // holes in the walls, to save filament
hole_size = 6; // width of the holes, adjusted a little to fill the wall
front_grip = true; // a wide notch in the top of the front and a recess in its bottom edge: room for a hand between stacked boxes
label = true; // a closed field for a sticker in the front
label_width = 70;
label_height = 30;
stack_play = 0.3; // gap between a box and the rim it stands in, on every side

ledge = 2.4; // how far the ledge sticks in from the wall
ledge_edge = 0.8; // height of its front edge, above the slope
foot_straight = 3.1; // straight part of the foot, below the slope
rim_land = 0.8; // flat top of the rim
rim_gap = 0.4; // free space between the slope of the foot and the rim
knee = 0.8; // extra thickness where the foot meets the wall
lid_t = 1.6; // plate of the lid
rib_max = 3; // between the holes
rib_min = 1.6; // between small holes, so those still save filament
corner_solid = 6; // closed strip next to the round corner
band = 4; // closed strip above the foot and below the ledge
label_depth = 0.4; // how deep the label field lies in the wall
label_margin = 3; // closed strip around the label and the grip
grip = 36; // notches in the middle of the front and back rim, to lift a lid or box; measured halfway up
grip_slope = 8; // each side of a notch runs up over this width, in two round bends
hand_width = 90; // the front grip, at its widest
hand_size = 15; // depth of its notch, and height and depth of its recess
hand_share = 0.2; // but never more than this share of the height
hand_min_width = 40; // no grip on a front or height too small for fingers
hand_min_size = 8;
hand_lean = 0.5; // the sides of the recess lean in this much per mm
hand_round = 4; // round top corners of the recess
hand_wall = 2; // the closed bottom over the recess
min_corner_r = 0.5; // inner corners never get sharper than this
groove_w = 1; // grooves under the bottom; narrow enough to print over without supports
groove_depth = 0.6; // three layers of 0.2 mm
groove_cover = 0.8; // at least this much bottom stays above the grooves
groove_pitch = 20; // from groove to groove, adjusted a little to fit the bottom
groove_edge = 6; // closed strip around the grooves: it holds the edge on the print bed and stands on the ledge
grid_line = 2; // width of the lines that stand on the print bed
grid_gap = 5; // between the lines, adjusted a little to fit the bottom
grid_edge = 3; // closed strip around the grid, at least: it stands on the ledge
grid_cover = 0.8; // at least this much bottom stays above the domes
part_gap = 10; // between the two parts on the print bed
stack_boxes = 2; // in the "stack" view

$fa = 4;
$fs = 0.5;

eps = 0.01;

corner_r = min(max(corner_radius, min_corner_r), min(length, width) / 2 - 1);
rib = min(max(hole_size / 4, rib_min), rib_max);
foot_inset = wall + stack_play;
foot_h = foot_straight + foot_inset; // here the box reaches its full size
rim_h = foot_h - rim_land - rim_gap; // from the ledge to the top of the rim
ledge_in = wall + ledge;
lid_seat = foot_h; // the next box stands at this height in the lid
lid_h = lid_seat + rim_h;
ledge_z = height - rim_h;
side = max(corner_r, wall) + corner_solid; // closed corner columns
field_z0 = foot_h + knee + band;
field_z1 = ledge_z - ledge_edge - ledge - band;

hand_d = min(hand_size, height * hand_share);
hand_w = min(hand_width, width - 2 * side);
has_grip = front_grip && hand_d >= hand_min_size && hand_w >= hand_min_width;
hand_top = hand_d + hand_wall * sqrt(2); // here the bottom over the recess meets the front
front_z0 = has_grip ? max(field_z0, hand_top + label_margin) : field_z0;
// the label sits in the middle of what is left of the front
label_top = has_grip ? min(field_z1, height - hand_d - label_margin) : field_z1;
label_w = min(label_width, width - 2 * side);
label_h = min(label_height, label_top - front_z0);
label_z = (front_z0 + label_top) / 2;
has_label = label && label_h >= 5 && label_w >= 10;

if (part == "box") {
  box();
} else if (part == "lid") {
  lid();
} else if (part == "stack") {
  for (i = [0:stack_boxes - 1]) translate([0, 0, i * ledge_z]) box();
  translate([0, 0, stack_boxes * ledge_z]) lid();
} else {
  translate([0, -(width + part_gap) / 2, 0]) box();
  translate([0, (width + part_gap) / 2, 0]) lid();
}

// The outline seen from above, `inset` smaller on every side. The corners
// share their centres, so walls and gaps are equally thick all round.
// The front is at +x.
module outline(inset) {
  r = max(corner_r - inset, min_corner_r);
  hull()
    for (sx = [-1, 1], sy = [-1, 1])
      translate([sx * (length / 2 - inset - r), sy * (width / 2 - inset - r)]) circle(r);
}

// From outline `i0` at height z0 to outline `i1` at height z1.
module slab(z0, i0, z1, i1) {
  if (i0 == i1) translate([0, 0, z0]) linear_extrude(z1 - z0) outline(i0);
  else
    hull() {
      translate([0, 0, z0]) linear_extrude(eps) outline(i0);
      translate([0, 0, z1 - eps]) linear_extrude(eps) outline(i1);
    }
}

// The full outside: the foot, its slope and the walls.
module outside(h) {
  slab(0, foot_inset, foot_straight + eps, foot_inset);
  slab(foot_straight, foot_inset, foot_h, 0);
  slab(foot_h - eps, 0, h, 0);
}

// The space above the ledge, where the next foot goes. Its top widens along
// with the slope of that foot.
module seat(z, h) {
  bevel = z + rim_h - (wall - rim_land);
  slab(z, wall, bevel + eps, wall);
  slab(bevel, wall, h, rim_land);
  slab(h - eps, rim_land, h + 1, rim_land);
  translate([-length / 2 - 1, 0, z]) rotate([90, 0, 90]) linear_extrude(length + 2)
    notch(min(grip, width / 3) / 2 - grip_slope / 2, grip_slope, rim_h);
}

// A notch of depth `d` seen from the front, from its flat bottom up; `flat` is
// half the width of that. Each side runs up over the width `slope` in two arcs,
// so both the bottom and the top corners are round. Keep `slope` >= `d`.
module notch(flat, slope, d) {
  r = (pow(slope, 2) + pow(d, 2)) / (4 * d);
  bend = asin(min(slope / 2 / r, 1));
  steps = 10;
  side_line = concat(
    [for (i = [0:steps]) let (a = bend * i / steps) [flat + r * sin(a), r - r * cos(a)]],
    [for (i = [steps - 1:-1:0]) let (a = bend * i / steps) [flat + slope - r * sin(a), d - r + r * cos(a)]],
    [[flat + slope, d + 2]]
  );
  polygon(concat(side_line, [for (i = [len(side_line) - 1:-1:0]) [-side_line[i].x, side_line[i].y]]));
}

module box() {
  slope_z = foot_h + knee; // up to here the inside follows the foot
  difference() {
    outside(height);
    difference() {
      union() {
        slab(floor_t, wall + max(slope_z - floor_t, 0), max(slope_z, floor_t + eps) + eps, wall);
        slab(max(slope_z, floor_t), wall, ledge_z - ledge_edge - ledge + eps, wall);
      }
      if (has_grip) recess(hand_wall);
    }
    slab(ledge_z - ledge_edge - ledge, wall, ledge_z - ledge_edge, ledge_in);
    slab(ledge_z - ledge_edge - eps, ledge_in, ledge_z + 1, ledge_in);
    seat(ledge_z, height);
    if (holes) {
      for (a = [0, 180]) rotate(a) through(length) hole_field(width, a == 0);
      for (a = [90, 270]) rotate(a) through(width) hole_field(length, false);
    }
    if (has_grip) {
      recess(0);
      through(length, ledge_in + 1) translate([0, height - hand_d]) notch(hand_w / 2 - hand_d, hand_d, hand_d);
    }
    if (has_label)
      translate([length / 2 - label_depth, 0, label_z]) rotate([90, 0, 90])
        linear_extrude(1) offset(1) square([label_w - 2, label_h - 2], center = true);
    underside(floor_t, has_grip);
  }
}

// Stands on the ledge like a box does, and holds the next one the same way.
module lid() {
  difference() {
    outside(lid_h);
    slab(lid_t, ledge_in, lid_seat + 1, ledge_in);
    seat(lid_seat, lid_h);
    underside(lid_t);
  }
}

// What is cut from the underside of a bottom of thickness `t`. `recessed`: it has
// a recess for a hand, to keep clear of.
module underside(t, recessed = false) {
  if (bottom == "lines") domes(t, recessed);
  if (bottom == "diamonds") grooves(t, recessed);
}

// A diamond grid of grooves in the underside of a bottom of thickness `t`.
// It interrupts the long lines of the first layers, which shrink and pull at
// the corners. The grid fits the bottom so that a groove runs across every
// corner, never into it, and all grooves end before the edge.
// They also keep clear of the recess for a hand, if there is one.
module grooves(t, recessed = false) {
  inset = foot_inset + groove_edge;
  w = length - 2 * inset;
  h = width - 2 * inset;
  diagonal = groove_pitch * sqrt(2);
  nx = max(round(w / diagonal), 1); // whole diamonds along each side
  ny = max(round(h / diagonal), 1);
  dx = w / nx;
  dy = h / ny;
  translate([0, 0, -1]) linear_extrude(1 + min(groove_depth, t - groove_cover))
    difference() {
      intersection() {
        outline(inset);
        for (s = [-1, 1], k = [1 - nx - ny:2:nx + ny - 1])
          translate([k * dx / 4, s * k * dy / 4]) rotate(atan2(-s * dy, dx))
            square([2 * (w + h), groove_w], center = true);
      }
      if (recessed)
        translate([length / 2 - hand_d - groove_edge, -hand_w / 2 - groove_edge])
          square([hand_d + groove_edge, hand_w + 2 * groove_edge]);
    }
}

// The domes between the grid lines, cut from the underside of a bottom of
// thickness `t`. Each is a pyramid with 45 degree sides, which needs no
// supports; a thin bottom cuts its top off flat, and that short stretch is
// bridged. Only whole diamonds, and none near the recess for a hand. One
// polyhedron for all of them, because separate ones render slowly.
module domes(t, recessed = false) {
  inset = foot_inset + grid_edge;
  w = length - 2 * inset;
  h = width - 2 * inset;
  diagonal = (grid_gap + grid_line) * sqrt(2);
  nx = max(round(w / diagonal), 1); // whole diamonds along each side
  ny = max(round(h / diagonal), 1);
  dx = w / nx;
  dy = h / ny;
  pitch = dx * dy / norm([dx, dy]); // from line to line
  gap = pitch - grid_line;
  open = gap / pitch / 2; // half a diagonal of an opening, as a share of dx and dy
  depth = min(t - grid_cover, gap / 2 - 0.1);
  centres = [
    for (i = [1:2 * nx - 1], j = [1:2 * ny - 1])
      let (x = (i * dx - w) / 2, y = (j * dy - h) / 2, a = open * dx, b = open * dy)
        if ((i + j) % 2 == 0 && in_outline(abs(x) + a, abs(y), inset) && in_outline(abs(x), abs(y) + b, inset)
          && !(recessed && x + a > length / 2 - hand_d - grid_edge && abs(y) - b < hand_w / 2 + grid_edge))
          [x, y]
  ];
  // from just below the bottom to the flat top, both on the same slope
  levels = [-0.2, depth];
  if (len(centres) > 0)
    polyhedron(
      points = [
        for (c = centres, z = levels, p = [[1, 0], [0, 1], [-1, 0], [0, -1]])
          let (s = open * (1 - 2 * z / gap)) [c.x + p.x * s * dx, c.y + p.y * s * dy, z]
      ],
      faces = [
        for (n = [0:len(centres) - 1]) let (o = 8 * n)
          each concat(
            [[o, o + 1, o + 2, o + 3], [o + 7, o + 6, o + 5, o + 4]],
            [for (k = [0:3]) [o + k, o + 4 + k, o + 4 + (k + 1) % 4, o + (k + 1) % 4]]
          )
      ]
    );
}

// Is the point x, y (both positive) inside the outline that is `inset` smaller?
function in_outline(x, y, inset) =
  let (r = max(corner_r - inset, min_corner_r), cx = length / 2 - inset - r, cy = width / 2 - inset - r)
    x <= cx + r + eps && y <= cy + r + eps && norm([max(x - cx, 0), max(y - cy, 0)]) <= r + eps;

// The recess in the bottom edge of the front: a wedge that runs back from the
// front at 45 degrees, so it prints without supports. With `grow` it is that
// much bigger on every side, for the closed bottom over it.
module recess(grow) {
  top = hand_d + grow * sqrt(2);
  half = hand_w / 2 + grow * sqrt(1 + hand_lean * hand_lean);
  intersection() {
    translate([0, width / 2, 0]) rotate([90, 0, 0]) linear_extrude(width)
      polygon([[length / 2 - top - 1, -1], [length / 2 + 1, -1], [length / 2 + 1, top + 1]]);
    translate([length / 2 - top - 2, 0, 0]) rotate([90, 0, 90]) linear_extrude(top + 4)
      union() {
        offset(hand_round) offset(-hand_round) recess_front(half, top);
        intersection() { // the corners at the print bed stay sharp
          recess_front(half, top);
          translate([-width, -1]) square([2 * width, top / 2 + 1]);
        }
      }
  }
}

module recess_front(half, top) {
  polygon([[-half - hand_lean, -1], [half + hand_lean, -1], [half - top * hand_lean, top], [-half + top * hand_lean, top]]);
}

// Cuts a drawing of the wall (across, up) through the wall at +x.
module through(size, depth = wall + 1) {
  translate([size / 2 - depth, 0, 0]) rotate([90, 0, 90]) linear_extrude(depth + 1) children();
}

// Rows of hexagons with 45 degree tops, which print cleanly at any size. Only
// whole holes: their size and height are adjusted until they fill the wall.
module hole_field(size, front) {
  w = size - 2 * side;
  h = field_z1 - field_z0;
  columns = max(round((w + rib) / (hole_size + rib)), 1);
  hw = (w + rib) / columns - rib; // width of a hole
  step = hw / 2 + rib * (sqrt(2) - 0.5); // from row to row, without the straight sides
  rows = max(round((h - hw / 2 + rib * (sqrt(2) - 0.5)) / (step + hw * 0.45)), 1);
  straight = (h - hw - (rows - 1) * step) / rows;
  if (w > 0 && hw >= 3 && straight >= 0)
    for (r = [0:rows - 1], c = [0:columns - 1 - r % 2]) {
      x = -w / 2 + hw / 2 + (c + (r % 2) / 2) * (hw + rib);
      z = field_z0 + (hw + straight) / 2 + r * (step + straight);
      if (!(front && blocked(x, z, hw / 2, (hw + straight) / 2)))
        translate([x, z])
          polygon([for (p = [[1, -1], [1, 1], [0, 2], [-1, 1], [-1, -1], [0, -2]])
            [p.x * hw / 2, abs(p.y) == 2 ? sign(p.y) * (straight + hw) / 2 : p.y * straight / 2]]);
    }
}

// Is this hole in the way of the label or the grip?
function blocked(x, z, hw, hh) =
  (has_label && abs(x) < hw + label_w / 2 + label_margin && abs(z - label_z) < hh + label_h / 2 + label_margin)
  || (has_grip && abs(x) < hw + hand_w / 2 + label_margin
    && (z - hh < hand_top + label_margin || z + hh > height - hand_d - label_margin));
