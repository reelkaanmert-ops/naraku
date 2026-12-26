// Dolgulu, konturlu, renkli menü ikonları (Arayüz ve kullanıcı deneyimi, 21 Ara 2026).
// window.ICOND[key] = <svg> içeriği, viewBox "0 0 48 48". Anahtarlar draw.js ICON ile aynı (+ gear).
// Renk ve kontur ikonun içinde: CSS'te bu svg'lere fill/stroke VERME.
// Kullanım: ICOND.svg('silah', 'sinif')  ->  '<svg class="sinif" viewBox="0 0 48 48" aria-hidden="true">…</svg>'
(() => {
  const O = '#0b1d45';
  const F = (d, f) => `<path d="${d}" fill="${f}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const L = (d, c, w = 3.5) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + 3.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${O}" stroke-width="2.5"/>`;
  const H = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round"/>`;
  const RING = (x, y, r, c, w = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${O}" stroke-width="${w + 3.5}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const gearD = (cx, cy, R, r, n) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a0 = (i / (n * 2)) * Math.PI * 2 - .18, a1 = a0 + Math.PI / n; const rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a0)).toFixed(1) + ' ' + (cy + rr * Math.sin(a0)).toFixed(1) + 'L' + (cx + rr * Math.cos(a1 - .18)).toFixed(1) + ' ' + (cy + rr * Math.sin(a1 - .18)).toFixed(1); } return d + 'Z'; };
  const DROP = 'M24 5c8 11 12 17 12 23a12 12 0 0 1-24 0c0-6 4-12 12-23z';
  const SHIELD = 'M24 5l15 5v12c0 9-6 15-15 20C15 37 9 31 9 22V10z';
  const STAR = 'M24 4l5.8 12.3 13.4 1.5-10 9 2.9 13.2L24 33.3 11.9 40l2.9-13.2-10-9 13.4-1.5z';
  const HEART = 'M24 41S5 30 5 17a9.5 9.5 0 0 1 19-3 9.5 9.5 0 0 1 19 3c0 13-19 24-19 24z';
  const BOLT = 'M28 3L11 27h11l-4 18 18-25H25z';
  const SWORD = F('M33 4h11v11L21 38l-11-11z', '#e8eef8') + H('M38 8L20 26') + F('M6 24l4-4 18 18-4 4z', '#ffb020') + L('M9 39l-4 4', '#c97a3a', 4);
  const I = {
    arc: L('M7 33a17 17 0 0 1 34 0', '#8fd6ff') + F('M21 42V13l3-6 3 6v29z', '#e8eef8') + F('M16 34h16v4H16z', '#ffb020'),
    shield: F(SHIELD, '#3fa0ff') + F('M24 11l9 3v8c0 6-4 10-9 13z', '#8fd6ff'),
    whirl: C(24, 24, 18, '#8fd6ff') + L('M13 21a11 11 0 0 1 19-6', '#fff', 3) + L('M35 27a11 11 0 0 1-19 6', '#fff', 3) + C(24, 24, 5, '#3fa0ff'),
    horn: F('M7 19h9l15-11v32L16 29H7z', '#ffb020') + L('M37 18q4 6 0 12', '#ffd23f', 3) + L('M42 13q7 11 0 22', '#ffd23f', 3),
    skin: F('M11 9h26v15c0 8-5 13-13 17-8-4-13-9-13-17z', '#c97a3a') + L('M15 18h18M15 26h18', '#8a4f1f', 2.5),
    blood: F(DROP, '#ff4a4a') + H('M18 29a6 6 0 0 0 6 6'),
    quake: F('M5 40l6-13 6 6 5-15 5 11 5-7 7 18z', '#c97a3a') + L('M24 4v7M15 7l3 5M33 7l-3 5', '#ffd23f', 3),
    multi: L('M8 40L36 12', '#e8eef8', 3) + L('M8 40L28 10', '#e8eef8', 3) + L('M8 40L38 20', '#e8eef8', 3) + F('M31 6l10-2-2 10z', '#ff4a4a') + F('M23 5l8-1-1 8z', '#ffb020') + F('M37 15l7 1-4 7z', '#ffb020'),
    pierce: C(15, 24, 7, '#ff4a4a') + C(29, 24, 7, '#ff4a4a') + L('M4 24h33', '#e8eef8', 3) + F('M36 16l9 8-9 8z', '#ffb020'),
    rain: L('M12 5v13M24 9v13M36 5v13', '#e8eef8', 3) + F('M7 17h10l-5 7z', '#ffb020') + F('M19 21h10l-5 7z', '#ffb020') + F('M31 17h10l-5 7z', '#ffb020') + L('M6 39h36', '#5ed12f'),
    poison: F(DROP, '#5ed12f') + C(19, 30, 3, '#c8ff9a') + C(28, 23, 2, '#c8ff9a'),
    draw: F('M13 5q22 19 0 38l-3-4q15-15 0-30z', '#c97a3a') + L('M14 8L27 24 14 40', '#fff', 1.5) + L('M20 24h18', '#e8eef8', 3) + F('M36 17l9 7-9 7z', '#ffb020'),
    eye: F('M3 24q21-20 42 0q-21 20-42 0z', '#fff') + C(24, 24, 8, '#3fa0ff') + `<circle cx="24" cy="24" r="3.5" fill="${O}"/>` + `<circle cx="21" cy="21" r="2" fill="#fff"/>`,
    trap: F('M4 41l4-17 6 12 6-19 6 19 6-12 4 17z', '#c9d3e3') + L('M4 42h40', '#8a6a3a', 3),
    blast: F('M24 2l5 11 11-5-4 12 11 4-11 5 5 11-12-4-5 11-5-11-11 4 4-11-11-5 11-4-4-12 11 5z', '#ffb020') + C(24, 24, 7, '#ffd23f'),
    bolt: F(BOLT, '#ffd23f') + H('M24 10l-6 10'),
    ice: L('M24 4v40M7 14l34 20M41 14 7 34', '#8fd6ff') + L('M18 8l6 5 6-5M18 40l6-5 6 5', '#fff', 2.5) + C(24, 24, 4, '#fff'),
    meteor: L('M6 7l16 16M5 19l13 9M18 5l9 13', '#ffb020') + C(31, 31, 11, '#ff4a4a') + `<circle cx="27" cy="27" r="3.5" fill="#ffb0a0"/>`,
    orbs: RING(24, 24, 15, '#e3d3ff', 2) + C(24, 24, 6, '#b56cff') + C(24, 9, 5, '#ff4fd8') + C(37, 31, 5, '#ff4fd8') + C(11, 31, 5, '#ff4fd8'),
    mana: F('M13 4h22v5c0 9-9 11-9 15s9 6 9 15v5H13v-5c0-9 9-11 9-15s-9-6-9-15z', '#3fa0ff') + F('M17 39c0-4 7-6 7-9 0 3 7 5 7 9z', '#8fd6ff') + F('M18 10h12c0 3-6 6-6 6s-6-3-6-6z', '#8fd6ff'),
    flame: F('M24 3c5 9 13 13 13 24a13 13 0 0 1-26 0c0-7 3-10 7-13 0 5 2 7 4 8 0-8 2-14 2-19z', '#ff7a1a') + F('M24 22c2 4 7 6 7 11a7 7 0 0 1-14 0c0-3 2-5 4-6 0 2 1 3 2 3 0-3 1-5 1-8z', '#ffd23f'),
    power: F('M24 3L39 18h-8v15H17V18H9z', '#5ed12f') + F('M11 37h26v7H11z', '#ffd23f'),
    heart: F(HEART, '#ff4a4a') + H('M12 16a5 5 0 0 1 5-5'),
    speed: L('M18 12h25', '#fff') + L('M9 24h34', '#8fd6ff') + L('M18 36h25', '#fff') + L('M4 12h6M4 36h6', '#8fd6ff'),
    magnet: F('M8 7v17a16 16 0 0 0 32 0V7H29v17a5 5 0 0 1-10 0V7z', '#ff4a4a') + F('M8 7h11v8H8zM29 7h11v8H29z', '#e8eef8'),
    book: F('M24 11c-7-4-13-4-19-2v30c6-2 12-2 19 2 7-4 13-4 19-2V9c-6-2-12-2-19 2z', '#b56cff') + F('M24 11v30c-5-3-10-3-15-2V12c5-1 10-1 15-1z', '#e3d3ff') + C(34, 22, 3, '#ffd23f'),
    regen: C(24, 24, 19, '#5ed12f') + F('M20 11h8v9h9v8h-9v9h-8v-9h-9v-8h9z', '#fff'),
    coin: C(24, 24, 18, '#ffc21a') + RING(24, 24, 10, '#ffd23f', 2.5) + L('M24 19v10', '#e08a00', 3),
    thorns: F('M4 18l9-4v8zM44 18l-9-4v8zM24 0l4 8h-8zM5 36l8-6 1 6zM43 36l-8-6-1 6z', '#c9d3e3') + F('M24 7l12 4v10c0 8-5 13-12 17-7-4-12-9-12-17V11z', '#5ed12f'),
    guard: C(24, 24, 20, '#8fd6ff') + F('M24 12l9 3.5v7c0 5.5-3.5 9-9 11.5-5.5-2.5-9-6-9-11.5v-7z', '#3fa0ff'),
    bomb: C(21, 28, 14, '#3a4660') + `<circle cx="16" cy="23" r="4" fill="#fff" opacity=".45"/>` + L('M30 18l5-6', '#c97a3a', 3) + F('M38 2l2 5 5 1-5 2-2 5-2-5-5-2 5-1z', '#ffd23f'),
    sword: SWORD,
    star: F(STAR, '#ffd23f') + H('M18 18l3-4'),
    potion: F('M19 10h10v7l9 15a8 8 0 0 1-7 12H17a8 8 0 0 1-7-12l9-15z', '#ff4fd8') + F('M17 4h14v6H17z', '#c97a3a') + F('M12 31h24l2 3a6 6 0 0 1-5 8H15a6 6 0 0 1-5-8z', '#ff9ae6'),
    shop: F('M7 19h34l-3 23H10z', '#c97a3a') + F('M4 19l5-11h30l5 11z', '#ff4a4a') + F('M20 28h8v14h-8z', '#7a3f17'),
    gacha: F('M6 19h36v23H6z', '#8a4dd8') + F('M6 19c0-10 36-10 36 0z', '#a66bf0') + F('M20 16h8v10h-8z', '#ffd23f'),
    battle: L('M9 9l22 22M39 9L17 31', '#e8eef8') + L('M12 34l6 6M36 34l-6 6', '#ffb020', 4),
    quest: F('M9 5h30v38H9z', '#fff3d6') + L('M15 15l3 3 6-7', '#5ed12f', 3) + L('M15 27h18M15 35h12', '#8a6a3a', 2.5),
    hero: F('M9 22c0-10 6-17 15-17s15 7 15 17v16H9z', '#c9d3e3') + F('M13 20h22v6H13z', '#1d2a44') + F('M24 1l3 5h-6z', '#ff4a4a'),
    silah: SWORD,
    zirh: F('M11 8l13-3 13 3 5 11-6 2v22H12V21l-6-2z', '#3fa0ff') + F('M18 8l6 6 6-6', '#8fd6ff') + L('M24 16v24', '#1f6fd0', 2),
    yuzuk: RING(24, 30, 11, '#ffd23f', 4.5) + F('M17 16l7-10 7 10-7 5z', '#ff4fd8') + H('M21 13l3-4'),
    kolye: L('M7 5q17 26 34 0', '#ffd23f', 3) + F('M24 27l8 8-8 10-8-10z', '#3fa0ff') + H('M21 34l3-3'),
    gear: F(gearD(24, 24, 20, 14.5, 8), '#c9d3e3') + C(24, 24, 6.5, '#5b6b8f'),
    pause: L('M17 11v26M31 11v26', '#fff', 5),
    hbolt: F(BOLT, '#3fd0ff') + L('M5 14l5 3M43 31l-5-3', '#fff', 2.5),
    hhex: F('M24 4l17 10v20L24 44 7 34V14z', '#ffb020') + F('M24 14l8.5 5v10L24 34l-8.5-5V19z', '#ffd23f'),
    hblade: F('M9 39L33 6l3 2-22 33z', '#e8eef8') + F('M39 39L15 6l-3 2 22 33z', '#c9d3e3') + L('M7 34l7 7M41 34l-7 7', '#b56cff', 3),
    hheal: F('M8 14a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z', '#1fb08a') + F('M20 13h8v7h7v8h-7v7h-8v-7h-7v-8h7z', '#fff'),
    hstar: L('M21 27L6 42M17 22L8 29M26 31l-6 9', '#ffb020') + F('M31 4l3.7 8.3 9 1-6.8 6.1 2 9L31 23.8l-7.9 4.6 2-9-6.8-6.1 9-1z', '#ffd23f'),
    hsound: F('M6 19h8l12-10v30L14 29H6z', '#ff4fd8') + L('M32 18q4 6 0 12', '#ff9ae6', 3) + L('M37 13q8 11 0 22', '#ff9ae6', 3),
    hwave: L('M4 31q6-8 12 0t12 0 12 0', '#2fd0c0', 4) + L('M4 40q6-8 12 0t12 0 12 0', '#1a96a8', 4) + F('M13 23q2-16 20-16-9 5-7 13z', '#8fe8f0'),
    hgear: F(gearD(24, 24, 19, 14, 8), '#ffb020') + C(24, 24, 6, '#ffd23f'),
    hpaw: F('M14 31c0-6 5-10 10-10s10 4 10 10-5 9-10 9-10-3-10-9z', '#c97a3a') + C(11, 19, 4.5, '#c97a3a') + C(19, 11, 4.5, '#c97a3a') + C(29, 11, 4.5, '#c97a3a') + C(37, 19, 4.5, '#c97a3a'),
    horbit: `<ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(-25 24 24)" fill="none" stroke="${O}" stroke-width="6"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(-25 24 24)" fill="none" stroke="#8fd6ff" stroke-width="2.5"/>` + C(24, 24, 8, '#7a8cff') + C(41, 16, 4, '#ffd23f'),
  };
  I.svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${I[k] || I.star}</svg>`;
  if (typeof window !== 'undefined') window.ICOND = I; else module.exports = I;
})();
