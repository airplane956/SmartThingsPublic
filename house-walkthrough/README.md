# House Walkthrough

A first-person 3D walkthrough of the house for previewing renovations before
they're finished. Switch between the **current house** and the house **after
renovation**.

> This project is separate from the SmartThings code in the rest of this
> repository.

## Open it

Open `index.html` in a web browser (Chrome, Edge, Firefox or Safari). It needs
an internet connection the first time, to load the 3D library (three.js).

| Key | Action |
| --- | --- |
| Mouse | Look around (after clicking **Start walking**) |
| W A S D / arrows | Walk |
| Shift | Walk faster |
| T | Switch Current / After Renovation |
| C | Show or hide ceilings |
| Esc | Pause / show menu |

## Files

- `house.js`: **the house itself.** Rooms, walls, doors, windows, colors and
  furniture, all in feet. Comments at the top explain the format. It holds
  **sample data** until the real floor plan is entered.
- `index.html`: the 3D engine and controls. It builds everything from
  `house.js`.

## Marking what the renovation changes

Add `phase: "before"` or `phase: "after"` to any room, wall, opening or piece
of furniture to show it only in that version. Give any color as
`{ before: "#...", after: "#..." }` to change it in the renovated version.

## Still needed for the real house

- Floor plan or measurements: room sizes, ceiling heights, and where doors and
  windows are
- Renovation plans: walls being moved or removed, and the new layout
- Finishes: flooring, paint colors, cabinets, counters and fixtures
- Photos of each room as it is now
