// Storage box with a loose lid, for a drawer or a shelf. The lid drops over
// the rim of the box and has a text cut into its top.
// The sizes are the outside of the closed box, lid included, so they can be
// checked against the drawer it goes in.
// The box prints standing and the lid upside down, with its top on the bed:
// neither needs supports. All sizes in mm. The stl-creator app overrides
// these with -D.

part = "both"; // "both", "box" or "lid" to print; "closed" shows the lid on the box
length = 160; // left to right, along the text
width = 80; // front to back
height = 130; // closed, lid included
corner_radius = 4; // round corners of the lid, seen from above
wall = 1.6; // side walls of the box
lid_play = 0.2; // gap between the lid and the box, on every side
label_text = "Crackers"; // cut into the top of the lid
label_depth = 0.6; // how deep the text is cut
label_width = 0; // width of the text (mm); 0 = a rough guess (the app measures it)
label_shift = 0; // moves the text left (mm), to centre letters with long swashes (the app measures it)
font = ""; // e.g. "Pacifico:style=Regular"; empty uses OpenSCAD's default font

floor_t = 1.6; // bottom of the box
lid_top = 2; // top of the lid
lid_wall = 1.2; // skirt of the lid; thin, so the lid hardly sticks out
lid_drop = 12; // how far the skirt reaches down over the box, at most
min_corner_r = 0.3; // inner corners never get sharper than this
label_margin = 6; // free space left and right of the text
label_share = 0.6; // the text takes at most this share of the width of the lid
part_gap = 10; // between the two parts on the print bed

$fa = 2;
$fs = 0.4;

eps = 0.01;

corner_r = min(max(corner_radius, min_corner_r), min(length, width) / 2 - 1);
box_h = height - lid_top;
skirt = min(lid_drop, box_h / 2); // a low box gets a shorter skirt
overhang = lid_wall + lid_play; // how far the lid sticks out on every side
text_depth = min(label_depth, lid_top - 0.8);
label_box = [length - 2 * max(label_margin, corner_r), width * label_share];

if (part == "box") {
  box();
} else if (part == "lid") {
  lid();
} else if (part == "closed") {
  box();
  translate([0, 0, height]) rotate([180, 0, 0]) lid();
} else {
  translate([0, -(width + part_gap) / 2, 0]) box();
  translate([0, (width + part_gap) / 2, 0]) lid();
}

// The outline of the closed box, `inset` smaller on every side. The corners
// share their centres, so walls and gaps are equally thick all round.
module outline(inset) {
  r = max(corner_r - inset, min_corner_r);
  hull()
    for (sx = [-1, 1], sy = [-1, 1])
      translate([sx * (length / 2 - inset - r), sy * (width / 2 - inset - r)]) circle(r);
}

module box() {
  difference() {
    linear_extrude(box_h) outline(overhang);
    translate([0, 0, floor_t]) linear_extrude(box_h) outline(overhang + wall);
  }
}

// Upside down: the top of the lid lies on the bed, the skirt stands up.
module lid() {
  difference() {
    linear_extrude(lid_top + skirt) outline(0);
    translate([0, 0, lid_top]) linear_extrude(skirt + eps) outline(lid_wall);
    if (label_text != "") label();
  }
}

// The text, mirrored because the lid lies on its face. The app measures it in
// its font and passes label_width, so it fits both ways.
module label() {
  // without a measured width, guess about 0.5 × the height per letter
  lw = min(label_width > 0 ? label_width : label_box.y * 0.5 * len(label_text), label_box.x);
  translate([0, 0, -eps])
    linear_extrude(text_depth + eps)
      translate([-label_shift, 0]) mirror([0, 1, 0])
        resize([lw, 0], auto = [false, true])
          text(label_text, size = 10, font = font, halign = "center", valign = "center");
}
