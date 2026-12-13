// The hyperspace jump that plays in the windshield when you switch pages.
//
// To try a different clip: change HYPERSPACE_CLIP to another file name below.
// The clips live in public/videos/hyperspace/. Anything in public/ is copied
// as-is to the built site, so to add your own, drop an .mp4 (or .webm) in that
// folder and put its file name here. No import needed.
//
// Clips that are there now:
//   hyperspace-jump-pixel-light.mp4      chunky pixel streaks (the default)
//   hyperspace-jump-pixel-v2-3x.mp4
//   hyperspace-jump-pixel-v2-4x.mp4
//   hyperspace-jump-pixel-v3-thin-chunky.mp4
//   hyperspace-jump-pixel-v3-thin-fine.mp4
//   hyperspace-jump-smooth.mp4           not pixel art: smooth, full-HD streaks
export const HYPERSPACE_CLIP = 'hyperspace-jump-pixel-v3-thin-fine.mp4'

// Set to false to switch the jump off completely
export const HYPERSPACE_ENABLED = true

// How fast to play it: 1 is normal speed, 1.5 is faster, 0.75 slower.
export const HYPERSPACE_SPEED = 1

// How long the clip is, in milliseconds, at normal speed. All the clips here
// are 1 second. If you add a longer or shorter one, change this to match.
export const HYPERSPACE_CLIP_MS = 1000

// How long the jump actually lasts. App waits this long, after the old page has
// faded out, before it brings in the new page.
export const HYPERSPACE_MS = HYPERSPACE_CLIP_MS / HYPERSPACE_SPEED
