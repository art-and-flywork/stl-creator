#!/bin/sh
# Smoke-render every model in normal and edge-case settings with native
# OpenSCAD: each must render without errors or warnings, as one piece.
set -eu
cd "$(dirname "$0")/.."
s=scripts/smoke-render.sh

$s models/vase/vase.scad
$s models/vase/vase.scad -D 'bulges=[]'
$s models/vase/vase.scad -D 'bulges=[[40,30],[90,-25],[140,20]]'
# bulges right at the base or rim, close together, or pinching hard
$s models/vase/vase.scad -D 'bulges=[[8,15]]'
$s models/vase/vase.scad -D 'bulges=[[8,-25]]'
$s models/vase/vase.scad -D 'bulges=[[152,15]]'
$s models/vase/vase.scad -D 'bulges=[[152,40]]'
$s models/vase/vase.scad -D 'bulges=[[152,-40]]'
$s models/vase/vase.scad -D 'bulges=[[80,30],[86.4,30]]'
$s models/vase/vase.scad -D 'bulges=[[80,-40]]' -D wall=4

$s models/keychain/keychain.scad
$s models/keychain/keychain.scad -D 'name=""'
$s models/keychain/keychain.scad -D 'hole_side="top"' -D 'name="anna"'
$s models/keychain/keychain.scad -D 'hole_side="right"' -D 'name="LAVA"'
$s models/keychain/keychain.scad -D hole=false

# three separate parts on one plate
PIECES=3 $s models/onigiri/onigiri.scad
PIECES=3 $s models/onigiri/onigiri.scad -D corners=4
PIECES=3 $s models/onigiri/onigiri.scad -D corners=5 -D diameter=120 -D height=50
PIECES=3 $s models/onigiri/onigiri.scad -D diameter=50 -D height=15
PIECES=3 $s models/onigiri/onigiri.scad -D diameter=140 -D height=60
PIECES=3 $s models/onigiri/onigiri.scad -D corner_radius=2
PIECES=3 $s models/onigiri/onigiri.scad -D corner_radius=20
PIECES=3 $s models/onigiri/onigiri.scad -D handle_length=30 -D handle_height=10
PIECES=3 $s models/onigiri/onigiri.scad -D handle_length=90 -D handle_height=40
PIECES=3 $s models/onigiri/onigiri.scad -D handle_width=3
PIECES=3 $s models/onigiri/onigiri.scad -D handle_width=7

$s models/honeycomb-tray/honeycomb-tray.scad
$s models/honeycomb-tray/honeycomb-tray.scad -D bottom_hole=0
$s models/honeycomb-tray/honeycomb-tray.scad -D bottom_hole=106
# smallest and biggest trays, a full-width opening on a narrow one
$s models/honeycomb-tray/honeycomb-tray.scad -D width=72 -D height=80 -D depth=20
$s models/honeycomb-tray/honeycomb-tray.scad -D width=250 -D height=250 -D depth=150
$s models/honeycomb-tray/honeycomb-tray.scad -D width=72 -D height=250 -D bottom_hole=66
$s models/honeycomb-tray/honeycomb-tray.scad -D dividers=4 -D front_drop=120
$s models/honeycomb-tray/honeycomb-tray.scad -D width=72 -D height=80 -D dividers=4 -D front_drop=25 -D 'label_text="Bits"'
$s models/honeycomb-tray/honeycomb-tray.scad -D 'label_text="Pens and pencils"' -D label_width=60

# holder and wall plate side by side, or one of them
PIECES=2 $s models/marker-holder/marker-holder.scad
PIECES=2 $s models/marker-holder/marker-holder.scad -D angle=25
PIECES=2 $s models/marker-holder/marker-holder.scad -D angle=60 -D cell_depth=80
PIECES=2 $s models/marker-holder/marker-holder.scad -D columns=1 -D rows=1 -D marker_size=8 -D cell_depth=15
PIECES=2 $s models/marker-holder/marker-holder.scad -D columns=10 -D rows=8 -D marker_size=30 -D divider=6
$s models/marker-holder/marker-holder.scad -D 'part="holder"'
$s models/marker-holder/marker-holder.scad -D 'part="wall"'
$s models/marker-holder/marker-holder.scad -D 'part="wall"' -D rows=2 -D columns=8
$s models/marker-holder/marker-holder.scad -D 'part="wall"' -D rows=3

# box and lid side by side, one of them, or the closed box
f=models/storage-box/storage-box.scad
PIECES=2 $s $f
PIECES=2 $s $f -D 'label_text=""'
PIECES=2 $s $f -D length=20 -D width=20 -D height=10 -D wall=4 -D lid_play=0.6 -D corner_radius=20
PIECES=2 $s $f -D length=420 -D width=420 -D height=500
PIECES=2 $s $f -D corner_radius=1 -D lid_play=0.1 -D label_depth=1.2
$s $f -D 'part="box"'
$s $f -D 'part="lid"'
PIECES=2 $s $f -D 'part="closed"'

f=models/stackable-box/stackable-box.scad
$s $f
$s $f -D 'part="lid"'
PIECES=2 $s $f -D 'part="both"'
$s $f -D front_opening=true
$s $f -D holes=false -D label=false
# smallest and biggest boxes, narrow and tall, thinnest and thickest walls
PIECES=2 $s $f -D 'part="both"' -D width=50 -D length=50 -D height=25 -D corner_radius=20 -D wall=4
PIECES=2 $s $f -D 'part="both"' -D width=50 -D length=50 -D height=25 -D corner_radius=3 -D wall=1.2 -D front_opening=true
$s $f -D width=50 -D length=420 -D height=400 -D front_opening=true
$s $f -D hole_size=4
$s $f -D width=420 -D length=420 -D height=400 -D hole_size=4
$s $f -D width=420 -D length=420 -D height=400 -D hole_size=16 -D wall=4 -D floor_t=6
$s $f -D floor_t=1.2 -D wall=1.2 -D stack_play=0.1
$s $f -D label_width=160 -D label_height=100 -D front_opening=true
# grooves under the bottom: box and lid, smallest and biggest, thinnest bottom
PIECES=2 $s $f -D 'part="both"' -D bottom_grooves=true
PIECES=2 $s $f -D 'part="both"' -D bottom_grooves=true -D width=50 -D length=50 -D height=25 -D corner_radius=20 -D wall=4
$s $f -D bottom_grooves=true -D width=420 -D length=420 -D height=400 -D floor_t=1.2
# front grip: plain, with everything on, on the smallest box that has one, and too small for one
$s $f -D front_grip=true
$s $f -D front_grip=true -D front_opening=true -D bottom_grooves=true -D floor_t=1.2 -D wall=1.2
$s $f -D front_grip=true -D width=68 -D length=50 -D height=40 -D bottom_grooves=true
$s $f -D front_grip=true -D width=50 -D length=50 -D height=25
$s $f -D front_grip=true -D width=420 -D length=420 -D height=400 -D wall=4 -D floor_t=6

f=models/ice-cube-tray/ice-cube-tray.scad
$s $f
# one tiny cup, the most cups, the biggest tray, narrow and flat ice cubes
$s $f -D cube_width=15 -D cube_length=15 -D cube_height=10 -D columns=1 -D rows=1
$s $f -D cube_width=15 -D cube_length=15 -D cube_height=50 -D columns=10 -D rows=10
$s $f -D cube_width=60 -D cube_length=60 -D cube_height=50 -D columns=6 -D rows=6
$s $f -D cube_width=15 -D cube_length=60 -D cube_height=30 -D columns=8 -D rows=1
$s $f -D cube_width=60 -D cube_length=60 -D cube_height=10 -D columns=2 -D rows=2

# label, cap and paper cutter side by side; without the cutter; put together
f=models/key-label/key-label.scad
PIECES=3 $s $f
PIECES=2 $s $f -D paper_cutter=false
PIECES=3 $s $f -D open_back=true
# smallest and biggest paper, with the biggest and smallest hole
PIECES=3 $s $f -D paper_width=20 -D paper_height=10 -D hole_size=5 -D open_back=true
PIECES=3 $s $f -D paper_width=90 -D paper_height=50 -D hole_size=3 -D open_back=true
PIECES=3 $s $f -D paper_width=20 -D paper_height=50
PIECES=3 $s $f -D paper_width=90 -D paper_height=10
# thinnest and thickest paper
PIECES=3 $s $f -D slot_thickness=0.2
PIECES=3 $s $f -D slot_thickness=2
# thinnest and widest border, thickest tag, tightest and loosest cap
PIECES=3 $s $f -D frame=2 -D slide_tolerance=0
PIECES=3 $s $f -D frame=8 -D tag_thickness=8 -D slide_tolerance=0.6
# the paper cutter alone
$s $f -D 'part="cutter"'
$s $f -D 'part="cutter"' -D paper_width=20 -D paper_height=10 -D hole_size=5
$s $f -D 'part="cutter"' -D paper_width=90 -D paper_height=50
$s $f -D 'part="cutter"' -D paper_width=37 -D paper_height=13
PIECES=2 $s $f -D 'part="closed"'

f=models/key-tag/key-tag.scad
$s $f
$s $f -D line_count=1
$s $f -D 'text_2=""'
$s $f -D 'text_1=""' -D 'text_2=""'
# smallest and biggest tag, with the biggest hole, edge and corners
$s $f -D length=35 -D width=14 -D point_length=14 -D corner_radius=6 -D hole_size=5 -D rim_width=2
$s $f -D length=120 -D width=50 -D point_length=40 -D corner_radius=20 -D hole_size=8 -D rim_width=3
# the shortest triangle on a wide tag, thinnest and thickest
$s $f -D width=50 -D point_length=12 -D corner_radius=1 -D rim_width=1 -D thickness=1 -D raised=0.4
$s $f -D thickness=5 -D raised=2
# sizes measured by the app
$s $f -D 'line_sizes=[[20,8,0],[21,8,0.1]]'

f=models/chair-leg-cap/chair-leg-cap.scad
$s $f
# straight, leaning far, round, square with sharp corners
$s $f -D angle=0
$s $f -D angle=40 -D height=60
$s $f -D leg_width=25 -D leg_thickness=25 -D corner_radius=12.5 -D angle=10
$s $f -D leg_width=30 -D leg_thickness=30 -D corner_radius=0 -D angle=0
# smooth sole, deepest ribs in the thinnest one
$s $f -D rib_depth=0
$s $f -D sole=2 -D rib_depth=0.8
# smallest and biggest leg, thinnest and thickest cap
$s $f -D leg_width=10 -D leg_thickness=10 -D corner_radius=5 -D height=10 -D sole=2 -D wall=1.2 -D squeeze=1.5
$s $f -D leg_width=80 -D leg_thickness=80 -D corner_radius=40 -D height=60 -D sole=10 -D wall=5 -D squeeze=0

$s models/keycaps/key.scad
$s models/keycaps/key.scad -D 'legend_text=""' -D 'bump="on"'
$s models/keycaps/key.scad -D row=0 -D 'legend_text="ESC"'
$s models/keycaps/key.scad -D row=4 -D length=1.5 -D roll=10
$s models/keycaps/key.scad -D stem_tines=false -D stem_slop=0
$s models/keycaps/key.scad -D top_bevel=0
# one piece per keycap: 6 + 6 + 6 + 7 + 5 on each half
PIECES=30 $s models/keycaps/layouts/sofle.scad -D 'half="left"'
PIECES=60 $s models/keycaps/layouts/sofle.scad
