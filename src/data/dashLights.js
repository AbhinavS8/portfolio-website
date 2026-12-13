// The little lights on the dashboard, in art pixels of dashboardv2.png
// (358 x 45), measured from the picture. DashLights.jsx puts a small square
// on top of each one and changes its colour now and then.
//
//   x, y:  top-left corner of the light
//   size:  2 for the square lamps and round buttons, 1 for the tiny readout dots
//   color: the colour it has in the picture, so the page starts looking the same

// The colours a light can switch between, taken from the cockpit art so they fit in
export const LIGHT_COLORS = {
  orange: '#d5a176',
  teal: '#4fa08e',
  mint: '#88f3e4',
  off: '#16322b',   // a dark lamp: same as the panel behind it
}

const { orange, teal } = LIGHT_COLORS

export const dashLights = [
  // the row of six square lamps on the left panel...
  { x: 102, y: 26, size: 2, color: orange },
  { x: 106, y: 26, size: 2, color: orange },
  { x: 110, y: 26, size: 2, color: teal },
  { x: 116, y: 26, size: 2, color: teal },
  { x: 120, y: 26, size: 2, color: orange },
  { x: 124, y: 26, size: 2, color: orange },
  // ...and on the right panel
  { x: 232, y: 26, size: 2, color: orange },
  { x: 236, y: 26, size: 2, color: orange },
  { x: 240, y: 26, size: 2, color: teal },
  { x: 246, y: 26, size: 2, color: teal },
  { x: 250, y: 26, size: 2, color: orange },
  { x: 254, y: 26, size: 2, color: orange },

  // the glowing centres of the round buttons
  { x: 116, y: 33, size: 2, color: teal },
  { x: 216, y: 33, size: 2, color: teal },
  { x: 240, y: 33, size: 2, color: teal },
  { x: 247, y: 40, size: 2, color: teal },

  // tiny readout dots on the centre console
  { x: 157, y: 27, size: 1, color: teal },
  { x: 159, y: 27, size: 1, color: teal },
  { x: 156, y: 29, size: 1, color: teal },
  { x: 158, y: 29, size: 1, color: orange },
  { x: 198, y: 27, size: 1, color: teal },
  { x: 200, y: 27, size: 1, color: teal },
  { x: 199, y: 29, size: 1, color: orange },
  { x: 201, y: 29, size: 1, color: teal },
]
