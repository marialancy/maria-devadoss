// Photo -> pencil sketch. Same recipe as common client-side sketch tools:
// grayscale -> invert -> blur -> colour-dodge divide -> gamma set by strength.

export function boxBlur(src: Float32Array, w: number, h: number, radius: number): Float32Array {
  let out = new Float32Array(src);
  const tmp = new Float32Array(src.length);
  const r = Math.max(1, Math.round(radius));
  const clamp = (v: number, max: number) => Math.min(max, Math.max(0, v));
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let acc = 0;
      for (let x = -r; x <= r; x++) acc += out[row + clamp(x, w - 1)];
      for (let x = 0; x < w; x++) {
        tmp[row + x] = acc / (2 * r + 1);
        acc += out[row + clamp(x + r + 1, w - 1)] - out[row + clamp(x - r, w - 1)];
      }
    }
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += tmp[clamp(y, h - 1) * w + x];
      for (let y = 0; y < h; y++) {
        out[y * w + x] = acc / (2 * r + 1);
        acc += tmp[clamp(y + r + 1, h - 1) * w + x] - tmp[clamp(y - r, h - 1) * w + x];
      }
    }
  }
  return out;
}

export function toGray(data: Uint8ClampedArray): Float32Array {
  const gray = new Float32Array(data.length / 4);
  for (let i = 0; i < gray.length; i++) {
    const k = i * 4;
    gray[i] = 0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2];
  }
  return gray;
}

export function renderSketch(
  ctx: CanvasRenderingContext2D,
  gray: Float32Array,
  w: number,
  h: number,
  strength: number,
  ink: [number, number, number] = [43, 43, 42],
  paper: [number, number, number] = [246, 242, 234],
): void {
  const n = w * h;
  const inv = new Float32Array(n);
  for (let i = 0; i < n; i++) inv[i] = 255 - gray[i];
  const blur = boxBlur(inv, w, h, 1.5 + (11 - strength) * 0.45);
  const out = ctx.createImageData(w, h);
  const d = out.data;
  const gamma = 1 + strength / 4;
  for (let i = 0; i < n; i++) {
    const v = Math.min(255, (255 * gray[i]) / Math.max(1, 255 - blur[i]));
    const t = Math.pow(v / 255, gamma);
    const k = i * 4;
    d[k] = ink[0] + (paper[0] - ink[0]) * t;
    d[k + 1] = ink[1] + (paper[1] - ink[1]) * t;
    d[k + 2] = ink[2] + (paper[2] - ink[2]) * t;
    d[k + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
}
