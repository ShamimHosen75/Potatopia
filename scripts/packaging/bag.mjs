import { chip, ingredient, rng } from './art.mjs';

export const W = 600;
export const H = 880;

/** Pillow-pouch silhouette with crimped top and bottom seals. */
export function bagPath() {
  const top = 34, bot = 846, l = 38, r = 562;
  let d = `M${l},${top}`;
  const teeth = 26;
  for (let i = 1; i <= teeth; i++) {
    const x = l + ((r - l) * i) / teeth;
    d += ` L${(x - (r - l) / teeth / 2).toFixed(1)},${top - 8} L${x.toFixed(1)},${top}`;
  }
  d += ` C${r + 6},${top + 60} ${r + 26},${top + 140} ${r + 24},${H / 2 - 40}`;
  d += ` C${r + 20},${H / 2 + 120} ${r + 22},${bot - 140} ${r},${bot}`;
  for (let i = teeth - 1; i >= 0; i--) {
    const x = l + ((r - l) * i) / teeth;
    d += ` L${(x + (r - l) / teeth / 2).toFixed(1)},${bot + 8} L${x.toFixed(1)},${bot}`;
  }
  d += ` C${l - 22},${bot - 140} ${l - 20},${H / 2 + 120} ${l - 24},${H / 2 - 40}`;
  d += ` C${l - 26},${top + 140} ${l - 6},${top + 60} ${l},${top}Z`;
  return d;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function nameLines(name) {
  const words = name.toUpperCase().split(' ');
  if (words.length === 1) return words;
  if (words.length === 2) return words;
  // 3+ words: balance into two lines
  let best = [words.join(' ')], bestScore = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
    const sc = Math.max(a.length, b.length);
    if (sc < bestScore) { bestScore = sc; best = [a, b]; }
  }
  return best;
}

function commonDefs(p) {
  return `<defs>
    <clipPath id="bag"><path d="${bagPath()}"/></clipPath>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.06 0"/></filter>
    <linearGradient id="pillowX" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0.55"/>
      <stop offset="0.07" stop-color="#000" stop-opacity="0.18"/>
      <stop offset="0.22" stop-color="#fff" stop-opacity="0.12"/>
      <stop offset="0.4" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.7" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.9" stop-color="#000" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.6"/>
    </linearGradient>
    <linearGradient id="pillowY" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.45"/>
      <stop offset="0.1" stop-color="#000" stop-opacity="0.05"/>
      <stop offset="0.16" stop-color="#fff" stop-opacity="0.18"/>
      <stop offset="0.3" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.82" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.92" stop-color="#000" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.5"/>
    </linearGradient>
    <linearGradient id="base" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${p.light}"/><stop offset="0.45" stop-color="${p.base}"/><stop offset="1" stop-color="${p.shade}"/>
    </linearGradient>
    <linearGradient id="foil" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="burst" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${p.light}" stop-opacity="0.9"/><stop offset="1" stop-color="${p.light}" stop-opacity="0"/></radialGradient>
  </defs>`;
}

function seals(p) {
  let crimps = '';
  for (let x = 46; x < 556; x += 9) {
    crimps += `<line x1="${x}" y1="30" x2="${x}" y2="80" stroke="#000" stroke-opacity="0.16" stroke-width="2"/>`;
    crimps += `<line x1="${x}" y1="802" x2="${x}" y2="850" stroke="#000" stroke-opacity="0.16" stroke-width="2"/>`;
  }
  return `<rect x="0" y="20" width="${W}" height="62" fill="${p.shade}" opacity="0.55"/>
  <rect x="0" y="800" width="${W}" height="62" fill="${p.shade}" opacity="0.55"/>${crimps}
  <rect x="0" y="80" width="${W}" height="4" fill="#fff" opacity="0.25"/><rect x="0" y="797" width="${W}" height="4" fill="#fff" opacity="0.2"/>`;
}

function finish(seed) {
  const rand = rng(seed);
  let wr = '';
  for (let i = 0; i < 9; i++) {
    const x = 60 + rand() * 480, y = 100 + rand() * 660, len = 40 + rand() * 120, a = -30 + rand() * 60;
    wr += `<path d="M${x},${y} q${len * 0.3},${-len * 0.2} ${len},${(rand() - 0.5) * 30}" transform="rotate(${a} ${x} ${y})" stroke="#fff" stroke-opacity="${0.1 + rand() * 0.12}" stroke-width="${2 + rand() * 3}" fill="none" stroke-linecap="round"/>`;
    wr += `<path d="M${x + 4},${y + 5} q${len * 0.3},${-len * 0.2} ${len},${(rand() - 0.5) * 30}" transform="rotate(${a} ${x} ${y})" stroke="#000" stroke-opacity="${0.06 + rand() * 0.08}" stroke-width="${2 + rand() * 3}" fill="none" stroke-linecap="round"/>`;
  }
  return `${wr}
  <rect x="0" y="0" width="${W}" height="${H}" fill="url(#pillowX)"/>
  <rect x="0" y="0" width="${W}" height="${H}" fill="url(#pillowY)"/>
  <rect x="120" y="0" width="70" height="${H}" fill="url(#foil)" opacity="0.55" transform="skewX(-6)"/>
  <rect x="440" y="0" width="26" height="${H}" fill="url(#foil)" opacity="0.35" transform="skewX(-4)"/>
  <rect x="0" y="0" width="${W}" height="${H}" filter="url(#grain)"/>`;
}

export function frontSVG(f, logoHref, fontFace) {
  const p = f.packaging;
  const rand = rng(f.index * 97);
  const lines = nameLines(f.productName);
  const longest = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(104, Math.floor(470 / (longest * 0.52)));
  const nameY = Math.round(352 + fs * 0.84);
  const nameSvg = lines
    .map((l, i) => {
      const y = nameY + i * fs * 0.98;
      return `<text x="300" y="${y}" text-anchor="middle" font-family="Anton" font-size="${fs}" fill="${p.shade}" opacity="0.9" transform="translate(5,6)">${esc(l)}</text>
      <text x="300" y="${y}" text-anchor="middle" font-family="Anton" font-size="${fs}" fill="${p.nameFill}" stroke="${p.shade}" stroke-width="3" paint-order="stroke">${esc(l)}</text>`;
    })
    .join('');
  const ribbonY = nameY + (lines.length - 1) * fs * 0.98 + 30;
  const label = f.flavorName.toUpperCase();
  const labelW = Math.max(200, label.length * 17 + 60);

  // rays
  let rays = '';
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * 360;
    rays += `<path d="M300,250 L${300 + Math.cos(((a - 4) * Math.PI) / 180) * 520},${250 + Math.sin(((a - 4) * Math.PI) / 180) * 520} L${300 + Math.cos(((a + 4) * Math.PI) / 180) * 520},${250 + Math.sin(((a + 4) * Math.PI) / 180) * 520}Z" fill="${p.light}" opacity="0.18"/>`;
  }

  const chips = [
    chip({ x: 205, y: 726, r: 82, rot: -18, seed: f.index * 3 + 1 }),
    chip({ x: 398, y: 730, r: 88, rot: 22, seed: f.index * 3 + 2 }),
    chip({ x: 300, y: 690, r: 80, rot: 8, seed: f.index * 3 + 3, toast: f.lighting === 'smoky' || f.id === 'golden-grilled-cheese' ? 1 : 0 }),
  ].join('');

  const ing = [];
  const spots = [[104, 640, 92], [500, 630, 88], [92, 740, 64], [510, 740, 66], [78, 470, 56], [528, 462, 56]];
  spots.forEach(([x, y, s], i) => {
    const kind = f.ingredients[i % f.ingredients.length];
    ing.push(ingredient(kind, x, y, s, -40 + rand() * 80, f.index * 11 + i));
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <style>${fontFace}</style>
  ${commonDefs(p)}
  <g clip-path="url(#bag)">
    <rect width="${W}" height="${H}" fill="url(#base)"/>
    ${rays}
    <circle cx="300" cy="250" r="230" fill="url(#burst)"/>
    <path d="M0,560 C140,500 300,620 600,520 L600,${H} L0,${H}Z" fill="${p.shade}" opacity="0.35"/>
    <path d="M0,590 C160,540 320,650 600,560 L600,600 C330,690 160,580 0,640Z" fill="${p.light}" opacity="0.35"/>
    <image href="${logoHref}" x="135" y="86" width="330" height="${330 * (1001 / 1289)}"/>
    ${nameSvg}
    <g transform="translate(300 ${ribbonY})">
      <path d="M${-labelW / 2 - 18},-26 L${labelW / 2 + 18},-26 L${labelW / 2 + 4},0 L${labelW / 2 + 18},26 L${-labelW / 2 - 18},26 L${-labelW / 2 - 4},0Z" fill="${p.ribbon}" stroke="${p.shade}" stroke-width="3"/>
      <text y="11" text-anchor="middle" font-family="Anton" font-size="30" letter-spacing="1.5" fill="${p.ribbon === '#FFF0D2' ? '#181512' : '#FFF0D2'}">${esc(label)}</text>
    </g>
    ${ing.join('')}
    ${chips}
    <text x="70" y="784" font-family="Anton" font-size="20" fill="#fff" opacity="0.92" stroke="${p.shade}" stroke-width="1" paint-order="stroke">NET WT. 100g*</text>
    <text x="530" y="784" text-anchor="end" font-family="Anton" font-size="20" fill="#fff" opacity="0.92" stroke="${p.shade}" stroke-width="1" paint-order="stroke">POTATO CHIPS</text>
    <text x="300" y="62" text-anchor="middle" font-family="Anton" font-size="18" letter-spacing="6" fill="#fff" opacity="0.8">A WHOLE WORLD OF CRUNCH</text>
    ${seals(p)}
    ${finish(f.index)}
  </g>
  <path d="${bagPath()}" fill="none" stroke="${p.shade}" stroke-width="3" opacity="0.8"/>
</svg>`;
}

export function backSVG(f, logoHref, fontFace) {
  const p = f.packaging;
  const rows = ['Energy', 'Fat', '  of which saturates', 'Carbohydrate', '  of which sugars', 'Protein', 'Salt'];
  const rowSvg = rows
    .map((r, i) => `<text x="78" y="${404 + i * 34}" font-family="Manrope" font-size="17" fill="#181512">${esc(r)}</text><text x="300" y="${404 + i * 34}" text-anchor="end" font-family="Manrope" font-size="17" fill="#6a6258">—</text><line x1="74" x2="304" y1="${414 + i * 34}" y2="${414 + i * 34}" stroke="#181512" stroke-opacity="0.25"/>`)
    .join('');
  let bars = '';
  const rand = rng(f.index * 13);
  let x = 0;
  while (x < 150) {
    const w = 1 + Math.floor(rand() * 4);
    bars += `<rect x="${x}" y="0" width="${w}" height="70" fill="#181512"/>`;
    x += w + 1 + Math.floor(rand() * 3);
  }
  const textColor = '#FFF7E6';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <style>${fontFace}</style>
  ${commonDefs(p)}
  <g clip-path="url(#bag)">
    <rect width="${W}" height="${H}" fill="url(#base)"/>
    <rect x="270" y="0" width="60" height="${H}" fill="#fff" opacity="0.08"/>
    <image href="${logoHref}" x="350" y="104" width="180" height="${180 * (1001 / 1289)}"/>
    <text x="70" y="150" font-family="Anton" font-size="44" fill="${textColor}">${esc(f.productName.toUpperCase())}</text>
    <text x="70" y="186" font-family="Manrope" font-weight="700" font-size="18" fill="${textColor}" opacity="0.9">${esc(f.flavorName)} flavour potato chips</text>
    <foreignObject x="70" y="204" width="270" height="120"><div xmlns="http://www.w3.org/1999/xhtml" style="font:500 15px/1.4 Manrope;color:${textColor};opacity:.92">${esc(f.description)}</div></foreignObject>
    <rect x="60" y="330" width="256" height="300" rx="10" fill="#FFF7E6"/>
    <text x="78" y="362" font-family="Anton" font-size="22" fill="#181512">NUTRITION INFORMATION</text>
    <text x="78" y="382" font-family="Manrope" font-weight="700" font-size="12" fill="#D91620">ILLUSTRATIVE — AWAITING APPROVED DATA</text>
    ${rowSvg}
    <rect x="350" y="330" width="190" height="300" rx="10" fill="#FFF7E6" opacity="0.95"/>
    <foreignObject x="364" y="342" width="164" height="282"><div xmlns="http://www.w3.org/1999/xhtml" style="font:500 13px/1.45 Manrope;color:#181512">
      <b style="font-family:Anton;font-weight:400;font-size:18px">INGREDIENTS</b><br/>To be supplied by the manufacturer.<br/><br/>
      <b style="font-family:Anton;font-weight:400;font-size:18px">ALLERGENS</b><br/>To be confirmed.<br/><br/>
      <b style="font-family:Anton;font-weight:400;font-size:18px">STORAGE</b><br/>To be confirmed.<br/><br/>
      <b style="font-family:Anton;font-weight:400;font-size:18px">MADE BY</b><br/>Manufacturer details to be confirmed.
    </div></foreignObject>
    <g transform="translate(70 660)"><rect x="-10" y="-10" width="190" height="112" rx="6" fill="#fff"/>${bars}<text x="75" y="88" text-anchor="middle" font-family="Manrope" font-weight="700" font-size="13" fill="#181512">SAMPLE · NOT A REAL CODE</text></g>
    <g transform="translate(400 700) rotate(-8)">${chip({ x: 0, y: 0, r: 70, seed: f.index * 5 })}</g>
    <text x="300" y="784" text-anchor="middle" font-family="Anton" font-size="18" letter-spacing="2" fill="${textColor}" opacity="0.9">GOOD VIBES. GREAT CRUNCH.</text>
    <text x="300" y="62" text-anchor="middle" font-family="Anton" font-size="16" letter-spacing="4" fill="#fff" opacity="0.8">ILLUSTRATIVE PACKAGING · DEMO DATA</text>
    ${seals(p)}
    ${finish(f.index + 50)}
  </g>
  <path d="${bagPath()}" fill="none" stroke="${p.shade}" stroke-width="3" opacity="0.8"/>
</svg>`;
}
