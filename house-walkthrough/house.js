// House definition for the walkthrough.
//
// THIS IS SAMPLE DATA — a placeholder one-story house. It will be replaced
// with the real measurements once the floor plan is available.
//
// Units: feet. The plan is drawn from above with X going right and Z going
// "down the page" (toward the back of the house). Y is height.
//
// Anything can carry `phase: "before"` or `phase: "after"` to show up only in
// the current house or only in the renovated house. No phase = both.
// Any color can be a single value or { before: "...", after: "..." }.
//
// x runs left to right as seen from the road; z runs from the front of the
// house toward the back. Rooms: x, z = front-left corner, w = width, d = depth.
// Each room's `walls` color paints the wall faces inside it; a wall's
// `outside` color paints faces that are outdoors. Walls run from `from` to
// `to`; openings are placed by `offset` (feet from the `from` end) and `width`.
// Doors default to 6.8 ft tall; windows to a 3 ft sill and 4 ft tall.
// `things` are boxes (x, z = corner; w, d, h = size; optional y) or, with
// shape "cyl"/"sphere", centered at x, z with radius r.

window.HOUSE = {
  name: "Sample House",
  wallHeight: 9,
  wallThickness: 0.4,
  defaultWallColor: "#eeeae2",
  showCeilings: true,

  // Where you start, and which point you face.
  start: { x: 9.5, z: 3, lookAt: [9.5, 15] },

  rooms: [
    { name: "Living Room", x: 0,  z: 0,  w: 20, d: 16, floor: { before: "#8a6a4a", after: "#b89b74" } },
    { name: "Kitchen",     x: 20, z: 0,  w: 20, d: 16, floor: { before: "#c9c2b0", after: "#b89b74" } },
    { name: "Hallway",     x: 0,  z: 16, w: 40, d: 4,  floor: "#8a6a4a" },
    { name: "Bedroom 1",   x: 0,  z: 20, w: 14, d: 10, floor: "#a89c8c" },
    { name: "Bathroom",    x: 14, z: 20, w: 8,  d: 10, floor: "#dfe3e6" },
    { name: "Bedroom 2",   x: 22, z: 20, w: 18, d: 10, floor: "#a89c8c" },
  ],

  walls: [
    // ---- Exterior (inside face is on the right for this loop direction) ----
    { from: [0, 0], to: [40, 0], thickness: 0.5,
      sides: { left: "#d8cfc0", right: { before: "#eeeae2", after: "#dcd8cf" } },
      openings: [
        { type: "door",   offset: 8,  width: 3 },
        { type: "window", offset: 13, width: 5 },
        { type: "window", offset: 26, width: 4 },
      ] },
    { from: [40, 0], to: [40, 30], thickness: 0.5,
      sides: { left: "#d8cfc0", right: "#eeeae2" },
      openings: [{ type: "window", offset: 5, width: 4 }] },
    { from: [40, 30], to: [0, 30], thickness: 0.5,
      sides: { left: "#d8cfc0", right: "#eeeae2" },
      openings: [
        { type: "window", offset: 5,    width: 5 },
        { type: "window", offset: 21.5, width: 2, sill: 4.5, height: 2 },
        { type: "window", offset: 31,   width: 5 },
      ] },
    { from: [0, 30], to: [0, 0], thickness: 0.5,
      sides: { left: "#d8cfc0", right: "#eeeae2" },
      openings: [
        { type: "window", offset: 3,  width: 3 },
        { type: "window", offset: 20, width: 4 },
      ] },

    // ---- Interior ----
    // Living / kitchen wall — REMOVED in the renovation (open concept).
    { from: [20, 0], to: [20, 16], phase: "before",
      openings: [{ type: "door", offset: 6, width: 3 }] },

    // Living+kitchen / hallway
    { from: [0, 16], to: [40, 16],
      openings: [
        { type: "door", offset: 2,  width: 6, height: 7.5 },
        { type: "door", offset: 30, width: 3 },
      ] },

    // Hallway / bedrooms + bath
    { from: [0, 20], to: [40, 20],
      openings: [
        { type: "door", offset: 5,  width: 3 },
        { type: "door", offset: 16, width: 2.5 },
        { type: "door", offset: 28, width: 3 },
      ] },
    { from: [14, 20], to: [14, 30], color: "#e4e9ec" },
    { from: [22, 20], to: [22, 30], color: "#e4e9ec" },
  ],

    things: [
    // Kitchen counters along the right wall, then a fridge
    { name: "Counter", x: 37.25, z: 0.25, w: 2.5, d: 12, h: 3,
      color: { before: "#7a5a3a", after: "#f2f0ea" } },
    { name: "Fridge",  x: 37.0,  z: 12.5, w: 2.75, d: 3, h: 6, color: "#c8ccd0" },
    // New island in the renovation
    { name: "Island",  x: 26, z: 6, w: 7, d: 3.5, h: 3, color: "#2f4858", phase: "after" },

    // Living room
    { name: "Sofa", x: 4, z: 12, w: 8, d: 3, h: 2.8, color: "#5b6770" },

    // Bedrooms
    { name: "Bed", x: 3,  z: 23, w: 5, d: 6.5, h: 2, color: "#9aa7b4" },
    { name: "Bed", x: 30, z: 23, w: 5, d: 6.5, h: 2, color: "#b49a9a" },

    // Bathroom
    { name: "Tub",    x: 14.2, z: 25, w: 7.6, d: 4.8, h: 1.8, color: "#ffffff" },
    { name: "Vanity", x: 19.5, z: 20.2, w: 2.3, d: 3, h: 2.8, color: "#6b5a4a" },
  ],
};
