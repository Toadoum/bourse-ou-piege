/* Lecture d'une image dans le navigateur (Tesseract). L'image n'est jamais envoyée. */
(function (root) {
  const DIR = new URL('ocr/', document.currentScript.src).href;
  let worker, notify = () => { };
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  async function start() {
    if (!root.Tesseract) await script(DIR + 'tesseract.min.js');
    return root.Tesseract.createWorker('fra', 1, { workerPath: DIR + 'worker.min.js', corePath: DIR.slice(0, -1), langPath: DIR.slice(0, -1), workerBlobURL: false, logger: m => m.status === 'recognizing text' && notify(m.progress) });
  }

  // Agrandit, passe en gris, éclaircit les captures en mode sombre
  async function prepare(file) {
    const img = await createImageBitmap(file, { imageOrientation: 'from-image' });
    let k = Math.min(2.5, Math.max(1500 / img.width, .1)); k = Math.min(k, Math.sqrt(9e6 / (img.width * img.height)));
    if (img.width * k > 2400) k = 2400 / img.width;
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height), p = d.data, h = new Uint32Array(256);
    for (let i = 0; i < p.length; i += 4) { const y = (p[i] * 77 + p[i + 1] * 150 + p[i + 2] * 29) >> 8; p[i] = y; h[y]++; }
    const n = p.length / 4, at = q => { let s = 0; for (let i = 0; i < 256; i++) if ((s += h[i]) >= n * q) return i; return 255; };
    const lo = at(.01), hi = Math.max(at(.99), lo + 1), dark = at(.5) < 110;
    // Affiche : zones claires et zones sombres dans la même image ?
    const T = 40, cw = Math.ceil(c.width / T), ch = Math.ceil(c.height / T); let other = 0;
    for (let ty = 0; ty < T; ty++) for (let tx = 0; tx < T; tx++) { let m = 0, q = 0; for (let y = ty * ch; y < Math.min(c.height, (ty + 1) * ch); y += 4) for (let x = tx * cw; x < Math.min(c.width, (tx + 1) * cw); x += 4) { m += p[(y * c.width + x) * 4]; q++; } if (q && ((m / q - lo) / (hi - lo) < .5) !== dark) other++; }
    for (let i = 0; i < p.length; i += 4) { let y = Math.max(0, Math.min(255, (p[i] - lo) * 255 / (hi - lo))); if (dark) y = 255 - y; p[i] = p[i + 1] = p[i + 2] = y; }
    g.putImageData(d, 0, 0);
    const out = [c];
    if (other / (T * T) > .04) {
      // Retire le fond, zone par zone : tout le texte devient sombre sur blanc
      const Z = 24, W = Math.ceil(c.width / Z), H = Math.ceil(c.height / Z), hist = Array.from({ length: W * H }, () => new Uint16Array(32));
      for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) hist[(y / Z | 0) * W + (x / Z | 0)][p[(y * c.width + x) * 4] >> 3]++;
      const bg = new Uint8Array(W * H), sum = new Uint32Array(32);
      for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
        sum.fill(0); let n = 0;
        for (let a = Math.max(0, ty - 2); a <= Math.min(H - 1, ty + 2); a++) for (let b = Math.max(0, tx - 3); b <= Math.min(W - 1, tx + 3); b++) { const q = hist[a * W + b]; for (let v = 0; v < 32; v++) { sum[v] += q[v]; n += q[v]; } }
        let k = 0, t = 0; while (k < 31 && (t += sum[k]) < n / 2) k++; bg[ty * W + tx] = k * 8 + 4;
      }
      for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const i = (y * c.width + x) * 4, v = 255 - Math.min(255, Math.max(0, Math.abs(p[i] - bg[(y / Z | 0) * W + (x / Z | 0)]) - 12) * 1.7); p[i] = p[i + 1] = p[i + 2] = v; }
      const e = document.createElement('canvas'); e.width = c.width; e.height = c.height; e.getContext('2d').putImageData(d, 0, 0); out.push(e);
    }
    return out;
  }

  // Lignes lisibles d'une lecture
  function lines(blocks, pass) {
    const out = [];
    for (const b of blocks || []) for (const p of b.paragraphs || []) { for (const l of p.lines || []) {
      const t = (l.words || []).filter(w => w.confidence >= 35).map(w => w.text).join(' ').trim();
      if (l.confidence < 45 || !/[\p{L}\p{N}]{2}/u.test(t)) continue;
      out.push({ t, c: l.confidence, n: t.length, ...l.bbox, c1: l.confidence * (pass ? 1 : 1.05) });
    } }
    return out;
  }
  // Deux lectures (normale, puis sans le fond) : on garde la meilleure pour chaque ligne
  function best(a, b) {
    const cover = (p, q) => Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0) > .4 * Math.min(p.y1 - p.y0, q.y1 - q.y0) && Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0) > .3 * Math.min(p.x1 - p.x0, q.x1 - q.x0);
    const all = [...a, ...b].sort((p, q) => q.c1 * Math.min(q.n, 25) - p.c1 * Math.min(p.n, 25)), kept = [];
    for (const l of all) if (!kept.some(k => cover(k, l))) kept.push(l);
    return kept.sort((p, q) => p.y0 - q.y0);
  }
  // Recolle les lignes d'un même paragraphe, d'après leur position
  function join(ls) {
    let s = '', prev = null;
    ls.forEach((l, i) => {
      let same = false;
      if (prev) {
        const h = Math.max(prev.y1 - prev.y0, l.y1 - l.y0), col = ls.slice(Math.max(0, i - 5), i + 5).filter(k => Math.abs(k.x0 - prev.x0) < h), right = Math.max(...col.map(k => k.x1));
        same = Math.abs(l.x0 - prev.x0) < h * .8 && l.y0 - prev.y1 < h * .8 && Math.min(prev.y1 - prev.y0, l.y1 - l.y0) > h * .6 && prev.x1 > right - (right - prev.x0) * .28 && !/[.!?:;]$/.test(prev.t);
      }
      // Une adresse coupée en fin de ligne se recolle sans espace
      const cut = prev && /(?:https?:\/\/|www\.)\S*[\/\-_.]$/.test(prev.t) && /^[\w\-\/.?=&%]+$/.test(l.t.split(' ')[0]) && Math.abs(l.x0 - prev.x0) < (l.y1 - l.y0);
      s += (prev ? cut ? '' : same ? ' ' : '\n' : '') + l.t; prev = l;
    });
    return s;
  }

  async function read(file, onProgress) {
    const cs = await prepare(file); let k = 0; notify = v => onProgress && onProgress((k + v) / cs.length);
    worker = worker || start().catch(e => { worker = null; throw e; });
    const w = await worker, got = [];
    // La deuxième lecture cherche du texte dispersé, comme sur une affiche
    for (; k < cs.length; k++) { await w.setParameters({ tessedit_pageseg_mode: k ? '11' : '3' }); got.push(lines((await w.recognize(cs[k], {}, { blocks: true, text: false })).data.blocks, k)); }
    return join(got.length > 1 ? best(got[0], got[1]) : got[0]);
  }
  root.OCR = { read };
})(self);
