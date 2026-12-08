// Ilustraciones de producto generadas a partir de los ingredientes de cada gusto.
// Son provisorias para la demo: se reemplazan por las fotos reales del local.
(function () {
  const C = {
    pan: '#FBF1DC', panSombra: '#EBD9B4', corteza: '#D9A866', tinta: '#2B1A12',
    jamon: '#F2A7A0', crudo: '#B8433A', queso: '#FFD34E', tomate: '#E2412F', verde: '#6FA83A',
    huevo: '#FFF3C4', yema: '#F7B21B', atun: '#D8C3A0', salame: '#A8323A', morron: '#D7261E',
    aceituna: '#3E3A22', pollo: '#F0D6A8', anana: '#FFE066', palmito: '#F4EFD8', roquefort: '#E9EEF0',
    zanahoria: '#F28A1E', berenjena: '#6B3A5E', apio: '#B9D77A', remolacha: '#9C1F4A', pepino: '#8DBF5A',
    mortadela: '#F4B6B0', cheddar: '#F5A623', lomito: '#C46A5A'
  };

  // Palabras de cada gusto -> capas de relleno
  const KEYS = [
    ['jamón cocido', 'jamon'], ['jamón y queso', 'jamon'], ['crudo', 'crudo'], ['salame', 'salame'],
    ['mortadela', 'mortadela'], ['lomito', 'lomito'], ['cheddar', 'cheddar'],
    ['queso', 'queso'], ['tomate', 'tomate'], ['cherry', 'tomate'], ['lechuga', 'verde'], ['rúcula', 'verde'],
    ['huevo', 'huevo'], ['atún', 'atun'], ['morrón', 'morron'], ['aceituna', 'aceituna'], ['pollo', 'pollo'],
    ['ananá', 'anana'], ['palmito', 'palmito'], ['roquefort', 'roquefort'], ['zanahoria', 'zanahoria'],
    ['berenjena', 'berenjena'], ['waldorf', 'apio'], ['remolacha', 'remolacha'], ['pepino', 'pepino']
  ];

  function fillings(name) {
    const n = name.toLowerCase();
    let out = [];
    KEYS.forEach(([k, v]) => { if (n.includes(k) && !out.includes(v)) out.push(v); });
    if (n.includes('primavera')) out = out.concat(['verde', 'tomate', 'huevo']);
    if (!out.length) out = ['jamon', 'queso'];
    return out.slice(0, 4);
  }

  // Banda ondulada de relleno
  function band(x0, x1, y, h, color, seed) {
    const w = x1 - x0, steps = 6, amp = Math.min(3, h / 3);
    let top = `M${x0} ${y}`;
    for (let i = 1; i <= steps; i++) {
      const x = x0 + (w * i) / steps;
      const cy = y + (i % 2 ? -amp : amp) * (seed % 2 ? 1 : -1);
      top += ` Q${x - w / steps / 2} ${cy} ${x} ${y}`;
    }
    return `<path d="${top} L${x1} ${y + h} L${x0} ${y + h} Z" fill="${color}"/>`;
  }

  function dots(key, x0, x1, y, h) {
    if (key === 'aceituna') return [0.2, 0.45, 0.7, 0.9].map(f => `<circle cx="${x0 + (x1 - x0) * f}" cy="${y + h / 2}" r="${h / 2.6}" fill="${C.aceituna}"/>`).join('');
    if (key === 'huevo') return [0.25, 0.6, 0.88].map(f => `<ellipse cx="${x0 + (x1 - x0) * f}" cy="${y + h / 2}" rx="${h * 0.9}" ry="${h / 2.8}" fill="${C.yema}"/>`).join('');
    if (key === 'tomate') return [0.15, 0.4, 0.65, 0.85].map(f => `<circle cx="${x0 + (x1 - x0) * f}" cy="${y + h / 2}" r="${h / 6}" fill="#FFD3A8"/>`).join('');
    if (key === 'roquefort') return [0.2, 0.5, 0.78].map(f => `<circle cx="${x0 + (x1 - x0) * f}" cy="${y + h / 2}" r="${h / 5}" fill="#7C9AA6"/>`).join('');
    return '';
  }

  // Triple de miga visto desde el corte: cara triangular arriba, capas al frente.
  function miga(name, opts) {
    const f = fillings(name), triple = !opts || opts.layers !== 2;
    const x0 = 22, x1 = 218, bread = 14;
    const fh = Math.min(28, 14 + f.length * 5);
    const sub = fh / f.length;
    const fillingsCount = triple ? 2 : 1;
    const total = bread * (fillingsCount + 1) + fh * fillingsCount;
    const bottom = 152, top = bottom - total;
    let y = top, body = '';
    for (let b = 0; b <= fillingsCount; b++) {
      body += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${bread}" fill="${C.pan}"/>`;
      body += `<rect x="${x0}" y="${y + bread - 2}" width="${x1 - x0}" height="2" fill="${C.panSombra}"/>`;
      y += bread;
      if (b < fillingsCount) {
        f.forEach((k, i) => { body += band(x0 - 3, x1 + 3, y + i * sub, sub + 0.6, C[k], i + b) + dots(k, x0, x1, y + i * sub, sub); });
        y += fh;
      }
    }
    const apex = top - 38;
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="160" rx="104" ry="10" fill="${C.tinta}" opacity=".12"/>
      <path d="M${x0} ${top} L120 ${apex} L${x1} ${top} Z" fill="${C.pan}" stroke="${C.corteza}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M${x0 + 18} ${top - 4} L120 ${apex + 14} L${x1 - 18} ${top - 4}" fill="none" stroke="${C.panSombra}" stroke-width="2" stroke-linecap="round"/>
      <g>${body}</g>
      <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${total}" rx="4" fill="none" stroke="${C.corteza}" stroke-width="4"/>
    </svg>`;
  }

  function caliente(name) {
    const n = name.toLowerCase();
    const relleno = n.includes('hamburguesa') ? ['#6B3A22', C.queso, C.verde]
      : n.includes('chacarero') ? ['#B5624A', '#3E7D3A', C.tomate]
      : n.includes('barroluco') ? ['#B5624A', C.queso]
      : ['#B5624A', C.verde, C.tomate];
    let y = 92, layers = '';
    relleno.forEach((c, i) => { layers += band(26, 214, y, 12, c, i); y += 11; });
    const papas = n.includes('papas') ? `<g transform="translate(176 96) rotate(12)">${[0, 10, 20, 30].map((x, i) => `<rect x="${x}" y="${-10 - (i % 2) * 8}" width="8" height="46" rx="3" fill="#F7C548" stroke="#D99A1E" stroke-width="2"/>`).join('')}</g>` : '';
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="160" rx="100" ry="10" fill="${C.tinta}" opacity=".12"/>
      ${papas}
      <path d="M30 140 Q120 156 210 140 L206 ${y + 2} L34 ${y + 2} Z" fill="#E7A65A"/>
      ${layers}
      <path d="M24 94 Q28 40 120 38 Q212 40 216 94 Z" fill="#E39A4C"/>
      <path d="M60 62 Q120 46 180 62" fill="none" stroke="#F3C27F" stroke-width="5" stroke-linecap="round"/>
      ${[70, 100, 130, 160].map((x, i) => `<ellipse cx="${x}" cy="${56 + (i % 2) * 6}" rx="4" ry="2.2" fill="#FFF1D6"/>`).join('')}
    </svg>`;
  }

  function pizza(name) {
    const n = name.toLowerCase();
    let tops = '';
    const pts = [[90, 70], [140, 62], [160, 104], [104, 116], [126, 92], [74, 104], [150, 136], [98, 142]];
    if (n.includes('calabresa') || n.includes('especial')) tops += pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#B83A2E"/>`).join('');
    if (n.includes('napolitana')) tops += pts.slice(0, 6).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#E2412F" stroke="#C9301F" stroke-width="2"/>`).join('');
    if (n.includes('fugazzeta')) tops += pts.map(([x, y]) => `<path d="M${x - 10} ${y} Q${x} ${y - 8} ${x + 10} ${y}" fill="none" stroke="#FFF6E3" stroke-width="3" stroke-linecap="round"/>`).join('');
    if (n.includes('cuatro')) tops += pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${['#FFF3C4', '#E9EEF0', '#F5A623', '#FFE9A6'][i % 4]}"/>`).join('');
    if (n.includes('especial')) tops += pts.slice(2, 6).map(([x, y]) => `<rect x="${x - 8}" y="${y + 6}" width="16" height="9" rx="3" fill="${C.jamon}"/>`).join('');
    tops += [[118, 76], [84, 128], [148, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.aceituna}"/>`).join('');
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="166" rx="96" ry="8" fill="${C.tinta}" opacity=".12"/>
      <circle cx="120" cy="100" r="76" fill="#E3A257"/>
      <circle cx="120" cy="100" r="64" fill="#F6CF5E"/>
      <path d="M70 84 Q92 70 112 88 T160 84" fill="none" stroke="#F9DE8A" stroke-width="10" stroke-linecap="round"/>
      ${tops}
    </svg>`;
  }

  function empanada() {
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="156" rx="96" ry="9" fill="${C.tinta}" opacity=".12"/>
      <path d="M26 138 Q30 52 120 48 Q210 52 214 138 Z" fill="#E8A65A"/>
      <path d="M26 138 Q120 150 214 138" fill="none" stroke="#C97F35" stroke-width="10" stroke-linecap="round"/>
      ${Array.from({ length: 12 }, (_, i) => { const x = 32 + i * 16; return `<path d="M${x} 132 q8 -10 16 0" fill="none" stroke="#B86E2A" stroke-width="4" stroke-linecap="round"/>`; }).join('')}
      <path d="M70 90 Q120 70 170 90" fill="none" stroke="#F4C37E" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }

  function tarta(name) {
    const n = name.toLowerCase();
    const fill = n.includes('acelga') || n.includes('zapallito') ? '#9BBF5A' : n.includes('choclo') ? '#FFD34E' : n.includes('gallega') ? '#F28A1E' : '#F6D27A';
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="160" rx="100" ry="9" fill="${C.tinta}" opacity=".12"/>
      <ellipse cx="120" cy="96" rx="96" ry="52" fill="#D9934A"/>
      <ellipse cx="120" cy="92" rx="80" ry="40" fill="${fill}"/>
      <path d="M40 92 L200 92 M60 70 L180 114 M60 114 L180 70" stroke="#E9B06A" stroke-width="7" stroke-linecap="round"/>
      <path d="M24 96 Q24 140 120 148 Q216 140 216 96" fill="none" stroke="#B87736" stroke-width="6"/>
    </svg>`;
  }

  function ensalada(name) {
    const n = name.toLowerCase();
    const extra = n.includes('primavera') ? C.crudo : n.includes('césar') ? '#E9C27A' : C.huevo;
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="160" rx="90" ry="8" fill="${C.tinta}" opacity=".12"/>
      ${[[70, 78, '#6FA83A'], [110, 64, '#8DC24E'], [150, 72, '#5E9631'], [176, 88, '#8DC24E'], [60, 96, '#5E9631']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="18" fill="${c}"/>`).join('')}
      ${[[96, 84], [140, 90], [120, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${C.tomate}"/>`).join('')}
      ${[[78, 92], [160, 80]].map(([x, y]) => `<rect x="${x}" y="${y}" width="18" height="14" rx="3" fill="${extra}"/>`).join('')}
      <path d="M28 96 L212 96 Q204 152 120 154 Q36 152 28 96 Z" fill="#FFF6E3" stroke="${C.tinta}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M50 116 Q120 128 190 116" fill="none" stroke="#F2871C" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }

  function papas(name) {
    const cheddar = name.toLowerCase().includes('cheddar');
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="162" rx="70" ry="8" fill="${C.tinta}" opacity=".12"/>
      ${[[80, -10], [96, 6], [112, -4], [128, 8], [144, -8], [160, 4], [104, 2], [136, 0]].map(([x, r]) => `<rect x="${x - 6}" y="34" width="13" height="80" rx="4" fill="#F7C548" stroke="#D99A1E" stroke-width="2.5" transform="rotate(${r} ${x} 110)"/>`).join('')}
      ${cheddar ? `<path d="M74 78 Q96 62 120 80 Q142 64 168 80 L166 98 L76 98 Z" fill="${C.cheddar}"/>` : ''}
      <path d="M66 86 L174 86 L160 158 L80 158 Z" fill="#B8261C"/>
      <path d="M66 86 L174 86" stroke="#8E1C14" stroke-width="5" stroke-linecap="round"/>
      <circle cx="120" cy="122" r="16" fill="#FFD682"/>
    </svg>`;
  }

  function copetin(name) {
    const n = name.toLowerCase();
    if (n.includes('arabito')) {
      return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="120" cy="156" rx="86" ry="8" fill="${C.tinta}" opacity=".12"/>
        <path d="M40 120 Q40 70 120 66 Q200 70 200 120 Q200 146 120 146 Q40 146 40 120 Z" fill="#F1D6A6"/>
        <path d="M44 112 Q120 132 196 112" fill="none" stroke="${C.jamon}" stroke-width="12" stroke-linecap="round"/>
        <path d="M46 102 Q120 118 194 102" fill="none" stroke="${C.verde}" stroke-width="6" stroke-linecap="round"/>
      </svg>`;
    }
    const color = n.includes('peceto') ? '#C46A5A' : n.includes('crudo') ? C.crudo : C.jamon;
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="156" rx="86" ry="8" fill="${C.tinta}" opacity=".12"/>
      <path d="M44 128 Q44 74 120 70 Q196 74 196 128 Z" fill="#F0B866"/>
      <path d="M40 128 L200 128" stroke="${color}" stroke-width="14" stroke-linecap="round"/>
      <path d="M44 140 L196 140 Q196 150 120 150 Q44 150 44 140 Z" fill="#E5A452"/>
      ${[80, 110, 140, 165].map(x => `<ellipse cx="${x}" cy="94" rx="3.5" ry="2" fill="#FFF1D6"/>`).join('')}
    </svg>`;
  }

  window.illustrate = function (kind, name) {
    switch (kind) {
      case 'miga': return name.toLowerCase().includes('masa madre') ? caliente('Barroluco') : miga(name);
      case 'caliente': return caliente(name);
      case 'pizza': return pizza(name);
      case 'empanada': return empanada(name);
      case 'tarta': return tarta(name);
      case 'ensalada': return ensalada(name);
      case 'papas': return papas(name);
      default: return copetin(name);
    }
  };
  window.illustrateMiga = miga;
})();
