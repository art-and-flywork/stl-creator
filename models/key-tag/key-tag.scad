// Key tag with text: a rectangle with round corners that ends in a triangle with
// the hole for the key ring. The edge, the text and a ring around the hole are
// raised and all start at the same height, so one filament change prints them in
// a second colour. Prints flat without supports. All sizes in mm. The
// stl-creator app overrides these with -D.

text_1 = "Bike"; // first line
text_2 = "shed"; // second line, below it
line_count = 2; // 1 leaves the second line out
length = 62; // the whole tag, triangle included
width = 26;
point_length = 15; // the triangle's share of the length
corner_radius = 4; // round corners of the rectangle
hole_size = 5; // hole for the key ring, across
thickness = 2; // the tag itself: change the filament at this height
raised = 0.8; // how far the edge and the text stand out above it
rim_width = 1; // the raised edge
font = ""; // e.g. "Fredoka:style=SemiBold"; empty uses OpenSCAD's default font
// per line that is not empty: [width, height, shift left] of the letters in mm.
// The app measures them in the font; empty = a rough guess
line_sizes = [];

ring_width = 1.5; // raised ring around the hole
ring_gap = 1; // between that ring and the raised edge
text_margin = 2; // free space between the edge and the text, at least
end_margin = 4; // the same behind the last letter: less looks cramped, as the triangle leaves the front open
line_gap = 0.3; // between two lines, as a share of the tallest line

$fa = 2;
$fs = 0.3;

eps = 0.01;

ring_r = hole_size / 2 + ring_width;
tip_r = ring_r + ring_gap + rim_width;
body_x = point_length - length / 2; // where the triangle becomes the rectangle
hole_x = tip_r - length / 2;

assert(point_length >= 2 * tip_r, "the triangle is too short for the hole");
assert(2 * tip_r <= width, "the tag is too narrow for the hole");

// 0.3 × the radius keeps the corners of the text out of the round corners
margin = rim_width + max(text_margin, 0.3 * corner_radius);
end = rim_width + max(end_margin, 0.3 * corner_radius);
text_x = (body_x + margin + length / 2 - end) / 2; // middle of the space for the text
text_box = [length - point_length - margin - end, width - 2 * margin];

lines = [for (t = line_count == 1 ? [text_1] : [text_1, text_2]) if (t != "") t];

module outline() {
  hull() {
    for (x = [body_x + corner_radius, length / 2 - corner_radius], y = [-1, 1])
      translate([x, y * (width / 2 - corner_radius)]) circle(corner_radius);
    translate([hole_x, 0]) circle(tip_r);
  }
}

function sum(list, end) = end <= 0 ? 0 : list[end - 1] + sum(list, end - 1);

module letters() {
  // without measured sizes, guess about 0.6 × the height per letter
  guess_h = min([text_box.y / (len(lines) * 1.3), for (t = lines) text_box.x / len(t) / 0.6]);
  sizes = len(line_sizes) == len(lines) ? line_sizes : [for (t = lines) [guess_h * 0.6 * len(t), guess_h, 0]];
  heights = [for (s = sizes) s[1]];
  gap = line_gap * max(heights);
  top = (sum(heights, len(lines)) + gap * (len(lines) - 1)) / 2;
  for (i = [0:len(lines) - 1])
    translate([text_x - sizes[i][2], top - sum(heights, i) - gap * i - heights[i] / 2])
      resize([sizes[i][0], 0], auto = [false, true])
        text(lines[i], size = 10, font = font, halign = "center", valign = "center");
}

difference() {
  union() {
    linear_extrude(thickness) outline();
    linear_extrude(thickness + raised) {
      difference() {
        outline();
        offset(r = -rim_width) outline();
      }
      translate([hole_x, 0]) circle(ring_r);
      if (len(lines) > 0) letters();
    }
  }
  translate([hole_x, 0, -1]) cylinder(d = hole_size, h = thickness + raised + 2);
}
