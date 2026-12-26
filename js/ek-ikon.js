// Yeni altı karakterin yetenek ikonları (çizgi: kartlar ve duraklatma; renkli: menü). draw.js ve ikonlar.js'ten sonra yüklenir.
(() => {
  const I = {
    hskull: ['<path d="M10 22a14 14 0 0 1 28 0c0 5-2 8-5 10v7H15v-7c-3-2-5-5-5-10z"/><circle cx="18.5" cy="23" r="3"/><circle cx="29.5" cy="23" r="3"/><path d="M21 39v-5M27 39v-5"/>', '#d8ccb0'],
    hshovel: ['<path d="M24 5v23M17 5h14"/><path d="M15 26h18v8c0 5-5 8-9 10-4-2-9-5-9-10z"/>', '#b8a070'],
    hgaze: ['<path d="M4 24q20-18 40 0q-20 18-40 0z"/><path d="M24 15q6 9 0 18q-6-9 0-18z"/><path d="M12 10l-3-5M24 8V3M36 10l3-5"/>', '#9fbf5a'],
    hhook: ['<path d="M28 5v24a8 8 0 1 1-16 0l5 4"/><circle cx="28" cy="7" r="4"/><path d="M34 14l6 6M34 24l6 6"/>', '#c8703a'],
    hbee: ['<ellipse cx="24" cy="29" rx="9" ry="13"/><path d="M15 26h18M16 33h16"/><path d="M20 17C10 4 2 14 15 23M28 17C38 4 46 14 33 23"/>', '#d8a03a'],
    hcard: ['<rect x="8" y="10" width="20" height="30" rx="3" transform="rotate(-9 18 25)"/><path d="M26 7l14 3-5 30-7-1"/><path d="M18 18l4 7-4 7-4-7z"/>', '#8fa3d8'],
    hblood: ['<path d="M12 8h24c0 13-4 19-12 19S12 21 12 8z"/><path d="M24 27v12M15 41h18"/><path d="M15 15h18"/>', '#c23a4a'],
  };
  for (const k in I) {
    R.ICON[k] = I[k][0];
    ICOND[k] = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0a0809" stroke-width="6.5">${I[k][0]}</g><g stroke="${I[k][1]}" stroke-width="3">${I[k][0]}</g></g>`;
  }
})();
