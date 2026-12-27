// Key label: a tag for a paper name card, with a hole for a key ring. The paper
// slides in from the key ring side; a small cap slides in after it and the key
// ring locks it. An optional paper cutter, a frame with teeth, perforates paper to
// the exact size. All parts print flat without supports. Check edge cases with
// scripts/check-models.sh. All sizes in mm. The stl-creator app overrides
// these with -D.

paper_width = 38; // the paper, left to right: its length in the app
paper_height = 18; // the paper, bottom to top: its width in the app
slot_thickness = 0.4; // room for the thickness of the paper
open_back = false; // window in the back, to read or push out the paper
hole_size = 5; // hole for the key ring, across
frame = 3; // border around the paper and around the key ring hole
tag_thickness = 3.2; // the whole tag; what the paper and the edges do not need goes into the back
// room between the cap and the label, on each side, at the end that goes in first.
// Test printed with the same room all along: 0.25 is loose, 0.1 still a bit
slide_tolerance = 0.05;

paper_cutter = true; // print the paper cutter next to the label

// "both": label and cap as printed, with the cutter if wanted; "cutter": only the
// cutter; "closed": label and cap put together
part = "both";

back_min = 1; // thinnest back, behind the paper
lip_max = 3; // how far the edges and the cap reach over the paper; test printed: 1.2 is too little
lip = min(lip_max, paper_height / 6); // less on low paper, so enough of it stays visible
lip_angle = 30; // of the underside of the edges, from flat; the flattest that prints without supports
lip_t = lip * tan(lip_angle); // thickness of the edges
back_t = max(back_min, tag_thickness - slot_thickness - lip_t);
play = 0.5; // the pocket is this much bigger than the paper
cap_taper = 0.05; // the cap gets this much tighter towards the key ring end, so it ends snug
cap_play = [slide_tolerance, max(0, slide_tolerance - cap_taper)];
lip_play = 0.1; // extra room under the edges, sideways: their underside prints a bit rough
stop_play = 0.1; // room at the wide end of the cap and around the key ring
head = 3; // wide end of the cap: stops it flush and keeps it from going in backwards
ledge = lip; // what is left of the back around an open window
corner_r = 5; // corners of the label
bevel = 0.4; // slanted outer edges
part_gap = 5; // between the parts on the print bed

cutter_rim = 9; // frame of the paper cutter around the paper: room for fingers
cutter_t = 3; // thickness of that frame, without the teeth
tooth_h = 1.4; // goes through the paper and into the cardboard under it
tooth_tip = 0.45; // as sharp as a 0.4 mm nozzle prints: one line wide
tooth_base = 1.6; // along the paper; less than the smallest tooth pitch
tooth_depth = 1.4; // away from the paper, at the foot of the tooth
tooth_pitch = 2; // about: rounded so there is a tooth in every corner

$fn = 96;

assert(paper_width > 2 * ledge && paper_height > 2 * ledge, "the paper is too small");
assert(hole_size <= paper_height - 5, "the hole leaves too little of the cap");

pocket_w = paper_width + play;
pocket_h = paper_height + play;
label_h = pocket_h + 2 * frame;
thickness = back_t + slot_thickness + lip_t;
key_end = -(pocket_w / 2 + 2 * frame + hole_size); // outer edge on the key ring side
far_end = pocket_w / 2 + frame;
hole_x = key_end + frame + hole_size / 2;
eps = 0.01;

module outline(inset = 0) {
  offset(delta = -inset) hull()
    for (x = [key_end + corner_r, far_end - corner_r], y = [-1, 1])
      translate([x, y * (label_h / 2 - corner_r)]) circle(corner_r);
}

module body() {
  hull() {
    linear_extrude(thickness) outline(bevel);
    translate([0, 0, bevel]) linear_extrude(thickness - 2 * bevel) outline();
  }
}

module key_ring_hole(d) {
  translate([hole_x, 0, -1]) cylinder(d = d, h = thickness + 2);
}

// Box from beyond the key ring side to `end`, `inset` narrower on the other three sides.
module slab(end, inset, z, height) {
  x = key_end - 1;
  translate([x, inset - pocket_h / 2, z]) cube([end - inset - x, pocket_h - 2 * inset, height]);
}

// Groove for the paper and the cap, open on the key ring side. Both long sides
// and the far end lean inward above it.
module groove() {
  slab(pocket_w / 2, 0, back_t, slot_thickness);
  hull() {
    slab(pocket_w / 2, 0, back_t + slot_thickness - eps, eps);
    slab(pocket_w / 2, lip, thickness, 1);
  }
}

// The front of the label on the key ring side, across its whole width. The
// wide end of the cap takes its place.
module front_end(length) {
  translate([key_end - 1, -label_h / 2 - 1, back_t]) cube([length + 1, label_h + 2, thickness]);
}

module label() {
  difference() {
    body();
    groove();
    front_end(head);
    key_ring_hole(hole_size);
    if (open_back)
      translate([0, 0, back_t / 2]) cube([paper_width - 2 * ledge, paper_height - 2 * ledge, back_t + 2 * eps], center = true);
  }
}

// Thin slice of the cap: the shape of the groove, with `room` on each side.
module cap_profile(room) {
  half = pocket_h / 2 - room;
  rotate([90, 0, 90]) linear_extrude(eps) polygon([
    [-half, 0], [half, 0], [half, slot_thickness], [half - lip_play, slot_thickness], [half - lip - lip_play, slot_thickness + lip_t],
    [lip + lip_play - half, slot_thickness + lip_t], [lip_play - half, slot_thickness], [-half, slot_thickness],
  ]);
}

// Closes the groove from the key ring side up to just over the paper, in its
// place in the label. The key ring goes through both parts and locks it.
module cap() {
  length = lip - pocket_w / 2 - key_end;
  difference() {
    intersection() {
      body();
      union() {
        front_end(head - stop_play);
        hull() {
          translate([key_end, 0, back_t]) cap_profile(cap_play[1]);
          translate([key_end + length - eps, 0, back_t]) cap_profile(cap_play[0]);
        }
      }
    }
    // room for the end of the paper
    translate([-pocket_w / 2, -pocket_h, 0]) cube([pocket_w, 2 * pocket_h, back_t + slot_thickness]);
    key_ring_hole(hole_size + 2 * stop_play);
  }
}

// One tooth on the edge of the paper, which runs along x. The side that faces the
// paper (y = 0) is straight up, so the holes follow the edge exactly.
module tooth() {
  hull() {
    translate([-tooth_base / 2, 0, cutter_t - eps]) cube([tooth_base, tooth_depth, eps]);
    translate([-tooth_tip / 2, 0, cutter_t]) cube([tooth_tip, tooth_tip, tooth_h]);
  }
}

module tooth_row(length) {
  count = round(length / tooth_pitch);
  for (i = [0:count]) translate([(i / count - 0.5) * length, 0, 0]) tooth();
}

// Frame around a window as big as the paper, with teeth along the window. Printed
// teeth up, used teeth down: the text shows through the window. The sides of the
// window also guide a knife.
module cutter() {
  difference() {
    linear_extrude(cutter_t) offset(corner_r) square([
      paper_width + 2 * (cutter_rim - corner_r), paper_height + 2 * (cutter_rim - corner_r),
    ], center = true);
    translate([0, 0, cutter_t / 2]) cube([paper_width, paper_height, cutter_t + 2], center = true);
    // slanted edge on the print bed, so a squashed first layer stays out of the window
    hull() {
      translate([0, 0, -eps]) linear_extrude(eps) square([paper_width + 2 * bevel, paper_height + 2 * bevel], center = true);
      linear_extrude(bevel) square([paper_width, paper_height], center = true);
    }
  }
  for (side = [0, 180]) rotate(side) {
    translate([0, paper_height / 2, 0]) tooth_row(paper_width);
    translate([paper_width / 2, 0, 0]) rotate(-90) tooth_row(paper_height);
  }
}

if (part != "cutter") label();
if (part == "closed") cap();
// upside down next to the label, so nothing hangs in the air
if (part == "both") translate([0, -label_h - part_gap, thickness]) rotate([180, 0, 0]) cap();
if (part == "cutter") cutter();
if (part == "both" && paper_cutter)
  translate([(key_end + far_end) / 2, label_h / 2 + part_gap + paper_height / 2 + cutter_rim, 0]) cutter();
