/* Minimal ISO/IEC 18004 QR Code Generator (Byte Mode, Versions 1-6, ECC Level L)
   Zero external dependencies — 100% offline scannable QR SVGs for classroom worksheets. */
(function (global) {
  'use strict';

  // Version table for ECC Level L: [totalCodewords, dataCodewords, ecPerBlock, numBlocks, alignCenters]
  const VERSIONS = [
    null,
    [26, 19, 7, 1, []],
    [44, 34, 10, 1, [6, 18]],
    [70, 55, 15, 1, [6, 22]],
    [100, 80, 20, 1, [6, 26]],
    [134, 108, 26, 1, [6, 30]],
    [172, 136, 18, 2, [6, 34]]
  ];

  // GF(256) tables with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x = (x << 1) ^ (x & 0x80 ? 0x11d : 0);
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    return a && b ? EXP[LOG[a] + LOG[b]] : 0;
  }

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const root = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const res = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      res.copyWithin(0, 1);
      res[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return res;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(str));
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return out;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 6; v++) {
      const cap = VERSIONS[v][1] - 2; // 4 bits mode + 8 bits len + 4 bits terminator = 2 bytes overhead
      if (byteLen <= cap) return v;
    }
    return 6;
  }

  function buildCodewords(bytes, version) {
    const [, dataCW, ecPerBlock, numBlocks] = VERSIONS[version];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8); // Version 1-9 byte count is 8 bits
    for (const b of bytes) pushBits(b, 8);
    const maxBits = dataCW * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let v = 0;
      for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
      data.push(v);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < dataCW) { data.push(pads[p & 1]); p++; }

    // Split into blocks (all equal for versions 1-6 level L)
    const blockLen = dataCW / numBlocks;
    const blocks = [];
    const ecs = [];
    for (let b = 0; b < numBlocks; b++) {
      const slice = data.slice(b * blockLen, (b + 1) * blockLen);
      blocks.push(slice);
      ecs.push(rsEncode(slice, ecPerBlock));
    }
    const out = [];
    for (let i = 0; i < blockLen; i++) for (let b = 0; b < numBlocks; b++) out.push(blocks[b][i]);
    for (let i = 0; i < ecPerBlock; i++) for (let b = 0; b < numBlocks; b++) out.push(ecs[b][i]);
    return out;
  }

  function makeMatrix(version) {
    const size = 17 + version * 4;
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const func = Array.from({ length: size }, () => new Array(size).fill(false));
    const setF = (r, c, v) => {
      if (r >= 0 && r < size && c >= 0 && c < size) { m[r][c] = !!v; func[r][c] = true; }
    };
    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const center = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setF(r0 + dr, c0 + dc, inOuter && (border || center));
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const centers = VERSIONS[version][4];
    for (const r of centers) {
      for (const c of centers) {
        if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setF(r + dr, c + dc, on);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setF(6, i, i % 2 === 0);
      setF(i, 6, i % 2 === 0);
    }
    // Dark module
    setF(size - 8, 8, true);

    // Reserve format info cells
    for (let i = 0; i < 9; i++) {
      if (!func[8][i]) setF(8, i, false);
      if (!func[i][8]) setF(i, 8, false);
    }
    for (let i = 0; i < 8; i++) {
      if (!func[8][size - 1 - i]) setF(8, size - 1 - i, false);
      if (!func[size - 1 - i][8]) setF(size - 1 - i, 8, false);
    }
    return { m, func, size };
  }

  function formatBits(mask) {
    // ECC Level L = 01
    const data = (0b01 << 3) | mask;
    let d = data << 10;
    const gen = 0b10100110111;
    for (let i = 4; i >= 0; i--) {
      if ((d >> (i + 10)) & 1) d ^= gen << i;
    }
    return ((data << 10) | d) ^ 0b101010000010010;
  }

  function applyFormat(m, size, mask) {
    const bits = formatBits(mask);
    const bit = (i) => ((bits >> i) & 1) === 1;
    // Around top-left
    for (let i = 0; i <= 5; i++) m[8][i] = bit(14 - i);
    m[8][7] = bit(8);
    m[8][8] = bit(7);
    m[7][8] = bit(6);
    for (let i = 0; i <= 5; i++) m[5 - i][8] = bit(5 - i);
    // Top-right & bottom-left
    for (let i = 0; i <= 7; i++) m[8][size - 1 - i] = bit(i);
    for (let i = 0; i <= 6; i++) m[size - 7 + i][8] = bit(14 - i);
  }

  function placeData(m, func, size, codewords, mask) {
    const maskFn = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ][mask];

    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let up = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = up ? size - 1 - step : step;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!func[r][c]) {
            let v = false;
            if (bitIdx < totalBits) {
              v = ((codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1;
              bitIdx++;
            }
            if (maskFn(r, c)) v = !v;
            m[r][c] = v;
          }
        }
      }
      up = !up;
    }
  }

  function penalty(m, size) {
    let score = 0;
    // Run lengths
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (m[r][c] === m[r][c - 1]) { run++; if (run === 5) score += 3; else if (run > 5) score++; }
        else run = 1;
      }
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (m[r][c] === m[r - 1][c]) { run++; if (run === 5) score += 3; else if (run > 5) score++; }
        else run = 1;
      }
    }
    // 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = m[r][c];
        if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
      }
    }
    return score;
  }

  function encode(text) {
    const bytes = utf8Bytes(String(text || ''));
    const version = pickVersion(bytes.length);
    const maxLen = VERSIONS[version][1] - 2;
    const clipped = bytes.slice(0, maxLen);
    const codewords = buildCodewords(clipped, version);
    let bestM = null, bestScore = Infinity, size = 0;
    for (let mask = 0; mask < 8; mask++) {
      const base = makeMatrix(version);
      size = base.size;
      placeData(base.m, base.func, size, codewords, mask);
      applyFormat(base.m, size, mask);
      const sc = penalty(base.m, size);
      if (sc < bestScore) { bestScore = sc; bestM = base.m; }
    }
    return { matrix: bestM, size, version };
  }

  function toSVG(text, px) {
    px = px || 200;
    const { matrix, size } = encode(text);
    const quiet = 3;
    const dim = size + quiet * 2;
    let d = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) d += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${px}" height="${px}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#fff"/><path d="${d}" fill="#0F172A"/></svg>`;
  }

  global.ProspectQR = { encode, toSVG };
})(window);
