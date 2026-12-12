// Where a picture goes inside a video frame, measured in whole even pixels.
//
// Both matter for the encoder. A fractional edge is antialiased against the
// black letterbox behind it, leaving a soft half-lit column; 4:2:0 chroma
// subsampling then smears that column across two pixels, and the encoder
// re-guesses it on every frame. That is what shows up as a green or blue line
// flickering down the side of a recording. Whole even pixels give it a hard
// edge to hold still, and a picture that already matches the frame fills it
// exactly, with no seam at all.

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function even(value: number): number {
  return Math.max(2, Math.round(value / 2) * 2);
}

export function evenOffset(space: number): number {
  return Math.round(space / 2 / 2) * 2;
}

// Fits a source picture inside a box, centred, without stretching it.
export function fitRect(
  sourceWidth: number,
  sourceHeight: number,
  boxWidth: number,
  boxHeight: number
): Rect {
  const scale = Math.min(boxWidth / sourceWidth, boxHeight / sourceHeight);
  const width = Math.min(boxWidth, even(sourceWidth * scale));
  const height = Math.min(boxHeight, even(sourceHeight * scale));
  return { x: evenOffset(boxWidth - width), y: evenOffset(boxHeight - height), width, height };
}

// The part of a frame that actually holds picture. Screen-capture frames are
// often padded out to the encoder's block size, and that padding is
// uninitialised memory — green, as a rule. Naming the visible rect explicitly
// keeps it out of the drawing.
export function visiblePart(frame: VideoFrame): Rect {
  const rect = frame.visibleRect;
  return rect
    ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
    : { x: 0, y: 0, width: frame.displayWidth, height: frame.displayHeight };
}
