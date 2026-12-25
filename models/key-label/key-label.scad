// Key label: a tag for a paper name card, with a hole for a key ring.
// Prints flat on its back without supports. Check edge cases with
// scripts/check-models.sh. All sizes in mm. The stl-creator app overrides
// these with -D.

paper_width = 38; // the paper, left to right
paper_height = 18; // the paper, bottom to top
open_back = false; // window in the back, to read or push out the paper
hole_size = 5; // hole for the key ring, across

back_t = 1; // the back, behind the paper
slot_t = 0.4; // room for the paper; also the step that keeps it from sliding out
lip = 1.2; // how far the edges lean over the paper, at 45 degrees
play = 0.5; // the pocket is this much bigger than the paper
frame = 3; // material around the paper and around the key ring hole
ledge = 2; // what is left of the back around an open window
ramp = 6; // slope on the key ring side, down which the paper slides in
mouth = 4; // first part of the pocket, without edges over the paper
ring_gap = 1; // between the slope and the key ring hole
corner_r = 5; // corners of the frame around the paper
bevel = 0.4; // slanted outer edges

$fn = 96;

assert(paper_width > 2 * ledge && paper_height > 2 * ledge, "the paper is too small");

pocket_w = paper_width + play;
pocket_h = paper_height + play;
thickness = back_t + slot_t + lip;
ring_r = hole_size / 2 + frame;
hole_x = -(pocket_w / 2 + ramp + ring_gap + hole_size / 2);
eps = 0.01;

// Outline: a rounded frame around the paper, with a nose for the key ring hole.
module outline(inset = 0) {
  offset(delta = -inset) hull() {
    for (x = [-1, 1], y = [-1, 1])
      translate([x * (pocket_w / 2 + frame - corner_r), y * (pocket_h / 2 + frame - corner_r)]) circle(corner_r);
    translate([hole_x, 0]) circle(ring_r);
  }
}

module body() {
  hull() {
    linear_extrude(thickness) outline(bevel);
    translate([0, 0, bevel]) linear_extrude(thickness - 2 * bevel) outline();
  }
}

// Box from the key ring side of the pocket, `inset` narrower on the other three sides.
module slab(length, inset, z, height) {
  translate([-pocket_w / 2, inset - pocket_h / 2, z]) cube([length - inset, pocket_h - 2 * inset, height]);
}

// Room for the paper. Both long sides and the far end lean over it.
module pocket() {
  slab(pocket_w, 0, back_t, slot_t);
  hull() {
    slab(pocket_w, 0, back_t + slot_t - eps, eps);
    slab(pocket_w, lip, thickness, 1);
  }
  slab(mouth, 0, back_t, thickness);
}

// The slope from the front down to just above the pocket floor. The paper
// slides over it and drops behind the small step at its end.
module entrance() {
  y = pocket_h + 2 * frame + 2 * ring_r;
  translate([-pocket_w / 2, y / 2, 0]) rotate([90, 0, 0]) linear_extrude(y)
    polygon([[eps, back_t + slot_t], [0, back_t + slot_t], [-ramp, thickness], [-ramp, thickness + 1], [eps, thickness + 1]]);
}

difference() {
  body();
  pocket();
  entrance();
  translate([hole_x, 0, -1]) cylinder(d = hole_size, h = thickness + 2);
  if (open_back)
    translate([0, 0, back_t / 2]) cube([paper_width - 2 * ledge, paper_height - 2 * ledge, back_t + 2 * eps], center = true);
}
