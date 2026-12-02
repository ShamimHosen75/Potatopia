// Original Potatopia illustration primitives (SVG strings).
// Everything here is drawn procedurally; no third-party packaging artwork is used.

export const rng = (seed) => {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
};

let uid = 0;
const id = (p) => `${p}${++uid}`;

/** Irregular potato chip seen from above. */
export function chip({ x, y, r, rot = 0, seed = 1, toast = 0 }) {
  const rand = rng(seed * 7919);
  const pts = [];
  const n = 14;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (0.82 + rand() * 0.26) * (i % 2 ? 1 : 0.97);
    pts.push([Math.cos(a) * rr * 1.12, Math.sin(a) * rr * 0.86]);
  }
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p1 = pts[(i + 1) % n];
    const p0 = pts[i];
    const cx = (p0[0] + p1[0]) / 2 + (rand() - 0.5) * r * 0.12;
    const cy = (p0[1] + p1[1]) / 2 + (rand() - 0.5) * r * 0.12;
    d += ` Q${p0[0].toFixed(1)},${p0[1].toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}`;
  }
  d += 'Z';
  const g = id('chipg');
  const inner = toast ? '#F8C45A' : '#FFE38C';
  const mid = toast ? '#E39A2E' : '#F6B93C';
  const edge = toast ? '#A85A14' : '#CB7F1F';
  let speck = '';
  for (let i = 0; i < 9; i++) {
    const a = rand() * Math.PI * 2;
    const rr = rand() * r * 0.7;
    speck += `<circle cx="${(Math.cos(a) * rr).toFixed(1)}" cy="${(Math.sin(a) * rr * 0.8).toFixed(1)}" r="${(r * (0.02 + rand() * 0.025)).toFixed(1)}" fill="${rand() > 0.5 ? '#B5651D' : '#9C4A12'}" opacity="0.55"/>`;
  }
  return `<g transform="translate(${x},${y}) rotate(${rot})">
    <defs><radialGradient id="${g}" cx="0.42" cy="0.38" r="0.7"><stop offset="0" stop-color="${inner}"/><stop offset="0.62" stop-color="${mid}"/><stop offset="1" stop-color="${edge}"/></radialGradient></defs>
    <path d="${d}" transform="translate(${r * 0.06},${r * 0.1})" fill="#000" opacity="0.22" filter="url(#soft)"/>
    <path d="${d}" fill="url(#${g})" stroke="${edge}" stroke-width="${(r * 0.03).toFixed(1)}"/>
    <path d="M${-r * 0.55},${-r * 0.15} Q${-r * 0.1},${-r * 0.55} ${r * 0.5},${-r * 0.3}" stroke="#FFF6CF" stroke-opacity="0.7" stroke-width="${(r * 0.07).toFixed(1)}" fill="none" stroke-linecap="round"/>
    <path d="M${-r * 0.5},${r * 0.25} Q${0},${r * 0.05} ${r * 0.55},${r * 0.3}" stroke="#D3922C" stroke-opacity="0.35" stroke-width="${(r * 0.05).toFixed(1)}" fill="none" stroke-linecap="round"/>
    ${speck}
  </g>`;
}

export function saltCrystal({ x, y, s, rot = 0 }) {
  return `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * 0.12}" fill="#FFFFFF" stroke="#BFD9E6" stroke-width="${s * 0.08}"/><path d="M${-s / 2 + s * 0.15},${-s / 2 + s * 0.2} L${s * 0.1},${-s / 2 + s * 0.2}" stroke="#E6F4FA" stroke-width="${s * 0.12}" stroke-linecap="round"/></g>`;
}

export function onionRing({ x, y, r, rot = 0 }) {
  return `<g transform="translate(${x},${y}) rotate(${rot})"><ellipse rx="${r}" ry="${r * 0.82}" fill="none" stroke="#F6EEF8" stroke-width="${r * 0.28}"/><ellipse rx="${r}" ry="${r * 0.82}" fill="none" stroke="#C79BD3" stroke-width="${r * 0.08}" opacity="0.9"/><ellipse rx="${r * 0.72}" ry="${r * 0.58}" fill="none" stroke="#EADCF0" stroke-width="${r * 0.12}"/></g>`;
}

export function herb({ x, y, s, rot = 0 }) {
  return `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M0,0 C${s * 0.3},${-s * 0.5} ${s * 0.9},${-s * 0.55} ${s},${-s * 0.1} C${s * 0.7},${s * 0.25} ${s * 0.25},${s * 0.2} 0,0Z" fill="#3FA34D" stroke="#1F6B2B" stroke-width="${s * 0.05}"/><path d="M0,0 L${s * 0.85},${-s * 0.18}" stroke="#A9E2A0" stroke-width="${s * 0.05}"/></g>`;
}

export function cream({ x, y, s }) {
  const g = id('crm');
  return `<g transform="translate(${x},${y})"><defs><radialGradient id="${g}" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4E1D6"/></radialGradient></defs>
  <path d="M${-s},${s * 0.3} C${-s},${-s * 0.2} ${-s * 0.5},${-s * 0.35} ${-s * 0.25},${-s * 0.45} C${-s * 0.1},${-s * 0.9} ${s * 0.25},${-s * 0.9} ${s * 0.2},${-s * 0.5} C${s * 0.7},${-s * 0.45} ${s},${-s * 0.1} ${s},${s * 0.3} C${s * 0.6},${s * 0.55} ${-s * 0.6},${s * 0.55} ${-s},${s * 0.3}Z" fill="url(#${g})" stroke="#CFCABB" stroke-width="${s * 0.05}"/>
  <path d="M${-s * 0.5},${-s * 0.05} C${-s * 0.2},${-s * 0.25} ${s * 0.3},${-s * 0.2} ${s * 0.55},${0}" stroke="#D8D3C5" stroke-width="${s * 0.06}" fill="none"/></g>`;
}

export function chilli({ x, y, s, rot = 0 }) {
  const g = id('chl');
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s / 100})"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF4A2E"/><stop offset="0.6" stop-color="#D3120F"/><stop offset="1" stop-color="#8A0707"/></linearGradient></defs>
  <path d="M-38,-30 C-20,-42 -6,-36 2,-26 C30,4 34,40 70,62 C30,66 -6,40 -26,6 C-34,-8 -44,-20 -38,-30Z" fill="url(#${g})" stroke="#7A0808" stroke-width="2"/>
  <path d="M-22,-24 C-8,-20 4,-8 14,10" stroke="#FFB199" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M-40,-30 C-48,-44 -44,-56 -30,-60" stroke="#3D8B2E" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M-46,-34 L-30,-40 L-24,-26 L-38,-22Z" fill="#4A9A33"/></g>`;
}

export function chilliFlake({ x, y, s, rot = 0 }) {
  return `<path transform="translate(${x},${y}) rotate(${rot})" d="M0,0 L${s},${s * 0.2} L${s * 0.7},${s * 0.8} L${s * 0.1},${s * 0.6}Z" fill="#C8140F" stroke="#7E0A0A" stroke-width="${s * 0.08}"/>`;
}

export function cheese({ x, y, s, rot = 0 }) {
  return `<g transform="translate(${x},${y}) rotate(${rot})">
  <path d="M${-s},${-s * 0.2} L${0},${-s * 0.7} L${s},${-s * 0.2} L${0},${s * 0.3}Z" fill="#FFD95A" stroke="#C78A0F" stroke-width="${s * 0.05}"/>
  <path d="M${-s},${-s * 0.2} L${0},${s * 0.3} L${0},${s} L${-s},${s * 0.5}Z" fill="#F2B42A" stroke="#C78A0F" stroke-width="${s * 0.05}"/>
  <path d="M${s},${-s * 0.2} L${0},${s * 0.3} L${0},${s} L${s},${s * 0.5}Z" fill="#E09A12" stroke="#C78A0F" stroke-width="${s * 0.05}"/>
  <ellipse cx="${-s * 0.5}" cy="${s * 0.35}" rx="${s * 0.14}" ry="${s * 0.18}" fill="#C98B12"/>
  <ellipse cx="${s * 0.5}" cy="${s * 0.25}" rx="${s * 0.12}" ry="${s * 0.15}" fill="#B07608"/>
  <ellipse cx="${s * 0.1}" cy="${-s * 0.25}" rx="${s * 0.16}" ry="${s * 0.08}" fill="#E8B530"/></g>`;
}

export function pepper({ x, y, s }) {
  return `<g transform="translate(${x},${y})"><circle r="${s}" fill="#2B211C"/><circle cx="${-s * 0.3}" cy="${-s * 0.3}" r="${s * 0.3}" fill="#6B5A4E"/></g>`;
}

export function drop({ x, y, s, rot = 0, color = '#9BE3F7', stroke = '#3A9FC2' }) {
  return `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M0,${-s} C${s * 0.5},${-s * 0.3} ${s * 0.7},${s * 0.1} ${s * 0.7},${s * 0.35} C${s * 0.7},${s * 0.8} ${-s * 0.7},${s * 0.8} ${-s * 0.7},${s * 0.35} C${-s * 0.7},${s * 0.1} ${-s * 0.5},${-s * 0.3} 0,${-s}Z" fill="${color}" fill-opacity="0.85" stroke="${stroke}" stroke-width="${s * 0.08}"/><ellipse cx="${-s * 0.25}" cy="${s * 0.2}" rx="${s * 0.12}" ry="${s * 0.22}" fill="#fff" opacity="0.8"/></g>`;
}

export function smoke({ x, y, s }) {
  return `<g transform="translate(${x},${y})" opacity="0.35" fill="none" stroke="#F3E3D3" stroke-linecap="round" stroke-width="${s * 0.12}"><path d="M0,0 C${s * 0.4},${-s * 0.4} ${-s * 0.3},${-s * 0.8} ${s * 0.1},${-s * 1.2}"/><path d="M${s * 0.4},${s * 0.1} C${s * 0.8},${-s * 0.3} ${s * 0.1},${-s * 0.7} ${s * 0.5},${-s * 1.1}"/></g>`;
}

export function bbqSpice({ x, y, s, seed = 3 }) {
  const rand = rng(seed);
  let out = `<g transform="translate(${x},${y})">`;
  for (let i = 0; i < 14; i++) {
    const a = rand() * Math.PI * 2, r = rand() * s;
    out += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r * 0.6).toFixed(1)}" r="${(s * (0.04 + rand() * 0.06)).toFixed(1)}" fill="${['#8C2A12', '#C2481B', '#5A1E0E'][i % 3]}"/>`;
  }
  return out + '</g>';
}

export function potato({ x, y, s, rot = 0 }) {
  const g = id('pot');
  return `<g transform="translate(${x},${y}) rotate(${rot})"><defs><radialGradient id="${g}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#D9A56A"/><stop offset="1" stop-color="#8E5A2B"/></radialGradient></defs>
  <path d="M${-s},0 C${-s},${-s * 0.6} ${-s * 0.3},${-s * 0.75} ${s * 0.2},${-s * 0.7} C${s * 0.9},${-s * 0.6} ${s * 1.1},${-s * 0.1} ${s},${s * 0.3} C${s * 0.8},${s * 0.75} ${-s * 0.6},${s * 0.8} ${-s},0Z" fill="url(#${g})" stroke="#6B4020" stroke-width="${s * 0.04}"/>
  <circle cx="${-s * 0.3}" cy="${-s * 0.2}" r="${s * 0.05}" fill="#6B4020"/><circle cx="${s * 0.4}" cy="${s * 0.15}" r="${s * 0.04}" fill="#6B4020"/>
  <ellipse cx="${s * 0.55}" cy="${-s * 0.15}" rx="${s * 0.42}" ry="${s * 0.36}" fill="#FFF2C2" stroke="#E2C27A" stroke-width="${s * 0.04}"/></g>`;
}

export function ingredient(kind, x, y, s, rot, seed) {
  switch (kind) {
    case 'salt': return [0, 1, 2].map((i) => saltCrystal({ x: x + (i - 1) * s * 0.4, y: y + (i % 2) * s * 0.3, s: s * 0.3, rot: rot + i * 25 })).join('');
    case 'potato-slice': return potato({ x, y, s: s * 0.9, rot });
    case 'onion-ring': return onionRing({ x, y, r: s * 0.6, rot });
    case 'herb': return herb({ x, y, s: s * 0.8, rot });
    case 'cream': return cream({ x, y, s: s * 0.75 });
    case 'bbq-spice': return bbqSpice({ x, y, s: s * 0.8, seed });
    case 'smoke': return smoke({ x, y, s });
    case 'vinegar-drop': return drop({ x, y, s: s * 0.5, rot });
    case 'chilli': return chilli({ x, y, s: s * 1.3, rot });
    case 'chilli-flake': return [0, 1, 2, 3].map((i) => chilliFlake({ x: x + Math.cos(i * 2.1) * s * 0.4, y: y + Math.sin(i * 2.1) * s * 0.35, s: s * 0.22, rot: rot + i * 50 })).join('');
    case 'cheese': return cheese({ x, y, s: s * 0.6, rot });
    case 'pepper': return [0, 1, 2, 3].map((i) => pepper({ x: x + Math.cos(i * 1.7) * s * 0.35, y: y + Math.sin(i * 1.7) * s * 0.3, s: s * 0.11 })).join('');
    case 'sauce-drop': return drop({ x, y, s: s * 0.45, rot, color: '#A3200E', stroke: '#5C0F06' });
    default: return '';
  }
}
