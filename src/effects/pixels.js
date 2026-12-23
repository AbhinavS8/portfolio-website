// Small helpers shared by the effects.

// Copy a loaded picture's pixels into an ImageData: a flat list of numbers,
// 4 per pixel (red, green, blue, alpha), row after row
export function getPixels(img) {
  const canvas = document.createElement('canvas')
  canvas.width = img.width
  canvas.height = img.height
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0)
  return ctx.getImageData(0, 0, img.width, img.height)
}

// Write one colour ([r, g, b]) into pixel number i of an ImageData's data
export function setColor(data, i, [r, g, b]) {
  data[i * 4] = r
  data[i * 4 + 1] = g
  data[i * 4 + 2] = b
  data[i * 4 + 3] = 255
}

// Copy pixel number `from` of one ImageData's data to pixel `to` of another
export function copyPixel(src, from, dst, to) {
  for (let k = 0; k < 4; k++) dst[to * 4 + k] = src[from * 4 + k]
}
