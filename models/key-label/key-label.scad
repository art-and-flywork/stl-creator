// Key label: a tag for a paper name card, with a hole for a key ring. The paper
// slides in from the key ring side; a small cap slides in after it and the key
// ring locks it. Both parts print flat without supports. Check edge cases with
// scripts/check-models.sh. All sizes in mm. The stl-creator app overrides
// these with -D.

paper_width = 38; // the paper, left to right
paper_height = 18; // the paper, bottom to top
slot_thickness = 0.4; // room for the thickness of the paper
open_back = false; // window in the back, to read or push out the paper
hole_size = 5; // hole for the key ring, across

part = "both"; // "both": label and cap as printed; "closed": put together

back_t = 1; // the back, behind the paper
lip = 1.2; // how far the edges lean over the paper and the cap, at 45 degrees
play = 0.5; // the pocket is this much bigger than the paper
cap_play = 0.1; // room between the cap and the label, on each side; test printed: 0.25 is loose
head = 3; // wide end of the cap: stops it flush and keeps it from going in backwards
overlap = 2; // how far the cap reaches over the paper
frame = 3; // material around the paper and around the key ring hole
ledge = 2; // what is left of the back around an open window
corner_r = 5; // corners of the label
bevel = 0.4; // slanted outer edges
part_gap = 5; // between the two parts on the print bed

$fn = 96;

assert(paper_width > 2 * ledge && paper_height > 2 * ledge, "the paper is too small");
assert(hole_size <= paper_height - 5, "the hole leaves too little of the cap");

pocket_w = paper_width + play;
pocket_h = paper_height + play;
label_h = pocket_h + 2 * frame;
thickness = back_t + slot_thickness + lip;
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

// Closes the groove from the key ring side up to just over the paper, in its
// place in the label. The key ring goes through both parts and locks it.
module cap() {
  half = pocket_h / 2 - cap_play;
  length = overlap - pocket_w / 2 - key_end;
  difference() {
    intersection() {
      body();
      union() {
        front_end(head - cap_play);
        translate([key_end, 0, back_t]) rotate([90, 0, 90]) linear_extrude(length)
          polygon([
            [-half, 0], [half, 0], [half, slot_thickness], [half - lip, slot_thickness + lip],
            [lip - half, slot_thickness + lip], [-half, slot_thickness],
          ]);
      }
    }
    // room for the end of the paper
    translate([-pocket_w / 2, -pocket_h, 0]) cube([pocket_w, 2 * pocket_h, back_t + slot_thickness]);
    key_ring_hole(hole_size + 2 * cap_play);
  }
}

label();
if (part == "closed") cap();
// upside down next to the label, so nothing hangs in the air
else translate([0, -label_h - part_gap, thickness]) rotate([180, 0, 0]) cap();
