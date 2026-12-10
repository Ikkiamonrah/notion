#!/usr/bin/env node
/* Notion — génération des icônes PNG de l'application.
   Rasterise le dessin d'icon.svg (fond radial sombre au gabarit de la
   famille, tableau de bord blanc à deux lignes et coche) en icon-192.png
   et icon-512.png, sans aucune dépendance : Node seul (module zlib). Exécuté par GitHub
   Actions (.github/workflows/icones.yml) pour que le dépôt contienne les
   icônes requises par le manifeste (installation en application). */

"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

/* ---------- Encodeur PNG ---------- */

const TABLE_CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = TABLE_CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function morceau(type, donnees) {
  const t = Buffer.from(type, "ascii");
  const l = Buffer.alloc(4);
  l.writeUInt32BE(donnees.length);
  const c = Buffer.alloc(4);
  c.writeUInt32BE(crc32(Buffer.concat([t, donnees])));
  return Buffer.concat([l, t, donnees, c]);
}

function png(largeur, hauteur, rgba) {
  const entete = Buffer.alloc(13);
  entete.writeUInt32BE(largeur, 0);
  entete.writeUInt32BE(hauteur, 4);
  entete[8] = 8;  /* profondeur : 8 bits */
  entete[9] = 6;  /* couleur : RGBA */
  entete[10] = 0; entete[11] = 0; entete[12] = 0;
  const brut = Buffer.alloc(hauteur * (1 + largeur * 4));
  for (let y = 0; y < hauteur; y++) {
    brut[y * (1 + largeur * 4)] = 0; /* filtre : aucun */
    rgba.copy(brut, y * (1 + largeur * 4) + 1, y * largeur * 4, (y + 1) * largeur * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    morceau("IHDR", entete),
    morceau("IDAT", zlib.deflateSync(brut, { level: 9 })),
    morceau("IEND", Buffer.alloc(0)),
  ]);
}

/* ---------- Géométrie (espace de dessin 64 x 64) ---------- */

const F = 0.93; /* artwork légèrement réduit : zone sûre des icônes maskable */

function p(x, y) { return [32 + (x - 32) * F, 32 + (y - 32) * F]; }

function arcVersPoints(x0, y0, r, balayage, x1, y1, pas) {
  /* Centre de l'unique (petit) arc de rayon r passant par deux points. */
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const dx = (x1 - x0) / 2, dy = (y1 - y0) / 2;
  const L = Math.sqrt(dx * dx + dy * dy);
  const h = Math.sqrt(Math.max(0, r * r - L * L)) / L;
  const cx = mx + h * (-dy) * (balayage === 1 ? 1 : -1);
  const cy = my + h * (dx) * (balayage === 1 ? 1 : -1);
  const t0 = Math.atan2(y0 - cy, x0 - cx);
  const t1 = Math.atan2(y1 - cy, x1 - cx);
  let delta = t1 - t0;
  if (balayage === 1 && delta <= 0) delta += 2 * Math.PI;
  if (balayage === 0 && delta >= 0) delta -= 2 * Math.PI;
  const pts = [];
  for (let i = 1; i <= pas; i++) {
    const t = t0 + (delta * i) / pas;
    pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
  }
  return pts;
}

function trait(pts64, epaisseur) {
  return { pts: pts64.map(([x, y]) => p(x, y)), w: epaisseur };
}

function tracer() {
  /* Tableau de bord : contour arrondi, deux lignes et coche — cf. icon.svg. */
  const contourBrut = [
    [20, 14],
    ...arcVersPoints(20, 14, 4, 1, 24, 18, 8),
    [44, 18],
    ...arcVersPoints(44, 18, 4, 1, 48, 22, 8),
    [48, 46],
    ...arcVersPoints(48, 46, 4, 1, 44, 50, 8),
    [20, 50],
    ...arcVersPoints(20, 50, 4, 1, 16, 46, 8),
    [16, 18],
    ...arcVersPoints(16, 18, 4, 1, 20, 14, 8),
  ];
  const contour = trait(contourBrut, 3.5);
  const ligne1 = trait([[23, 27], [37, 27]], 3.5);
  const ligne2 = trait([[23, 35], [32, 35]], 3.5);
  const coche = trait([[23, 44], [27, 48], [37, 37]], 3.5);
  return [contour, ligne1, ligne2, coche];
}

/* ---------- Rendu ---------- */

function dansRect(x, y) {
  /* Carré arrondi plein cadre (0, 0, 64, 64, r 14) : négatif = intérieur. */
  const qx = Math.max(Math.abs(x - 32) - 18, 0);
  const qy = Math.max(Math.abs(y - 32) - 18, 0);
  return Math.sqrt(qx * qx + qy * qy) - 14;
}

const FOND1 = [35, 41, 65];  /* #232941 */
const FOND2 = [11, 13, 20];  /* #0b0d14 */

function couleurCase(x, y) {
  /* Dégradé radial du gabarit de la famille : centre 35 %, 28 %, rayon 110 %. */
  const t = Math.min(1, Math.max(0, Math.hypot(x - 22.4, y - 17.92) / 70.4));
  return [
    Math.round(FOND1[0] + (FOND2[0] - FOND1[0]) * t),
    Math.round(FOND1[1] + (FOND2[1] - FOND1[1]) * t),
    Math.round(FOND1[2] + (FOND2[2] - FOND1[2]) * t),
  ];
}

function rendre(taille, traits) {
  const SS = 4;
  const N = taille * SS;
  const f = N / 64;
  const masque = new Uint8Array(N * N);

  /* Tampon du pinceau blanc : cercles pleins le long de chaque tracé. */
  for (const t of traits) {
    const r = (t.w / 2) * f;
    const pas = Math.max(1, r / 2.5);
    for (let i = 0; i + 1 < t.pts.length; i++) {
      const [ax, ay] = t.pts[i], [bx, by] = t.pts[i + 1];
      const d = Math.hypot(bx - ax, by - ay) * f;
      const etapes = Math.max(1, Math.ceil(d / pas));
      for (let e = 0; e <= etapes; e++) {
        const u = e / etapes;
        const cx = (ax + (bx - ax) * u) * f;
        const cy = (ay + (by - ay) * u) * f;
        const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(N - 1, Math.ceil(cy + r));
        const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(N - 1, Math.ceil(cx + r));
        const r2 = r * r;
        for (let yy = y0; yy <= y1; yy++) {
          const dy2 = (yy + 0.5 - cy) * (yy + 0.5 - cy);
          if (dy2 > r2) continue;
          const demi = Math.sqrt(r2 - dy2);
          const xs = Math.max(x0, Math.floor(cx - demi));
          const xe = Math.min(x1, Math.floor(cx + demi));
          for (let xx = xs; xx <= xe; xx++) masque[yy * N + xx] = 1;
        }
      }
    }
  }

  /* Composition : trait blanc, sinon fond radial du gabarit, sinon transparent. */
  const rgba = Buffer.alloc(taille * taille * 4);
  for (let py = 0; py < taille; py++) {
    for (let px = 0; px < taille; px++) {
      let rs = 0, gs = 0, bs = 0, as = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const gx = px * SS + sx, gy = py * SS + sy;
          const dx64 = (gx + 0.5) / f, dy64 = (gy + 0.5) / f;
          let r = 0, g = 0, b = 0, a = 0;
          if (masque[gy * N + gx]) { r = 255; g = 255; b = 255; a = 255; }
          else if (dansRect(dx64, dy64) <= 0) {
            const c = couleurCase(dx64, dy64);
            r = c[0]; g = c[1]; b = c[2]; a = 255;
          }
          rs += r; gs += g; bs += b; as += a;
        }
      }
      const k = (py * taille + px) * 4;
      rgba[k] = Math.round(rs / 16);
      rgba[k + 1] = Math.round(gs / 16);
      rgba[k + 2] = Math.round(bs / 16);
      rgba[k + 3] = Math.round(as / 16);
    }
  }
  return png(taille, taille, rgba);
}

/* ---------- Programme ---------- */

const traits = tracer();
const racine = path.join(__dirname, "..");
fs.writeFileSync(path.join(racine, "icon-192.png"), rendre(192, traits));
fs.writeFileSync(path.join(racine, "icon-512.png"), rendre(512, traits));
console.log("icon-192.png et icon-512.png générés.");
