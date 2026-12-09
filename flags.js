// Banderas redondas (SVG simplificado, sin imágenes externas: así salen también en la imagen para compartir)
// y los países de la tabla "VER TODOS", con su huso horario.
(function () {
  // Estrella de 5 puntas centrada en (cx, cy).
  function star(cx, cy, r, fill) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.42 : r;
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
  }
  const H = (...c) => c.map((col, i, a) => `<rect x="0" y="${(20 / a.length) * i}" width="30" height="${20 / a.length + 0.1}" fill="${col}"/>`).join('');
  const V = (...c) => c.map((col, i, a) => `<rect x="${(30 / a.length) * i}" y="0" width="${30 / a.length + 0.1}" height="20" fill="${col}"/>`).join('');
  const dot = (r, fill, cx = 15, cy = 10) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;

  // Dibujos en un rectángulo de 30 × 20; el círculo recorta el centro.
  const ART = {
    ar: H('#74ACDF', '#FFFFFF', '#74ACDF') + dot(2.4, '#F6B40E'),
    mx: V('#006847', '#FFFFFF', '#CE1126') + dot(2.3, '#8C5A2B'),
    hn: H('#0073CF', '#FFFFFF', '#0073CF') + [[12, 8.6], [18, 8.6], [15, 10], [12, 11.4], [18, 11.4]].map(([x, y]) => star(x, y, 1.1, '#0073CF')).join(''),
    sv: H('#0F47AF', '#FFFFFF', '#0F47AF') + dot(2, '#D4AF37'),
    gt: V('#4997D0', '#FFFFFF', '#4997D0') + dot(2.2, '#3C8D2F'),
    ec: '<rect width="30" height="10" fill="#FFDD00"/><rect y="10" width="30" height="5" fill="#034EA2"/><rect y="15" width="30" height="5" fill="#ED1C24"/>' + dot(2.4, '#8C5A2B'),
    co: '<rect width="30" height="10" fill="#FCD116"/><rect y="10" width="30" height="5" fill="#003893"/><rect y="15" width="30" height="5" fill="#CE1126"/>',
    pe: V('#D91023', '#FFFFFF', '#D91023'),
    pa: '<rect width="30" height="20" fill="#FFFFFF"/><rect x="15" width="15" height="10" fill="#DA121A"/><rect y="10" width="15" height="10" fill="#072357"/>'
      + star(9, 5.5, 2.6, '#072357') + star(21, 14.5, 2.6, '#DA121A'),
    ve: H('#FFCC00', '#00247D', '#CF142B') + [-60, -36, -12, 12, 36, 60].map((d) => {
      const a = (d - 90) * Math.PI / 180;
      return dot(0.7, '#FFFFFF', 15 + 4.2 * Math.cos(a), 13.3 + 4.2 * Math.sin(a));
    }).join(''),
    pr: [0, 1, 2, 3, 4].map((i) => `<rect y="${i * 4}" width="30" height="4.1" fill="${i % 2 ? '#FFFFFF' : '#ED0000'}"/>`).join('')
      + '<polygon points="4,0 17,10 4,20" fill="#0050F0"/>' + star(8.5, 10, 2.4, '#FFFFFF'),
    bo: H('#D52B1E', '#F9E300', '#007934'),
    do: '<rect width="30" height="20" fill="#FFFFFF"/><rect width="13" height="8" fill="#002D62"/><rect x="17" width="13" height="8" fill="#CE1126"/>'
      + '<rect y="12" width="13" height="8" fill="#CE1126"/><rect x="17" y="12" width="13" height="8" fill="#002D62"/>' + dot(1.4, '#2E7D32'),
    cl: '<rect width="30" height="10" fill="#FFFFFF"/><rect y="10" width="30" height="10" fill="#D52B1E"/><rect x="5" width="10" height="10" fill="#0039A6"/>' + star(10, 5, 2.6, '#FFFFFF'),
    br: '<rect width="30" height="20" fill="#009C3B"/><polygon points="15,3 27,10 15,17 3,10" fill="#FFDF00"/>' + dot(3.6, '#002776'),
    py: H('#D52B1E', '#FFFFFF', '#0038A8') + dot(1.6, '#2E7D32'),
    uy: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect y="${i * 20 / 9}" width="30" height="${20 / 9 + 0.1}" fill="${i % 2 ? '#0038A8' : '#FFFFFF'}"/>`).join('')
      + '<rect x="5" width="10" height="11" fill="#FFFFFF"/>' + dot(2.6, '#FCD116', 10, 5.5),
    es: '<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',
    it: V('#009246', '#FFFFFF', '#CE2B37')
  };

  // Bandera redonda de `size` px (code: 'ar', 'mx'…).
  function flag(code, size = 28, title) {
    const art = ART[code];
    if (!art) return '';
    return `<span class="flag" role="img" aria-label="${title || code}" style="display:inline-block;width:${size}px;height:${size}px;border-radius:50%;overflow:hidden;flex-shrink:0;`
      + `box-shadow:0 0 0 2px rgba(255,255,255,.2);vertical-align:middle"><svg width="${size}" height="${size}" viewBox="5 0 20 20" style="display:block">${art}</svg></span>`;
  }

  // Países de la tabla "VER TODOS": se agrupan solos por la hora que tienen ese fin de semana
  // (Chile y los de Europa cambian de grupo con el horario de verano).
  const WORLD = [
    ['mx', 'México', 'America/Mexico_City'], ['hn', 'Honduras', 'America/Tegucigalpa'],
    ['sv', 'El Salvador', 'America/El_Salvador'], ['gt', 'Guatemala', 'America/Guatemala'],
    ['ec', 'Ecuador', 'America/Guayaquil'], ['co', 'Colombia', 'America/Bogota'],
    ['pe', 'Perú', 'America/Lima'], ['pa', 'Panamá', 'America/Panama'],
    ['ve', 'Venezuela', 'America/Caracas'], ['pr', 'Puerto Rico', 'America/Puerto_Rico'],
    ['bo', 'Bolivia', 'America/La_Paz'], ['do', 'República Dominicana', 'America/Santo_Domingo'],
    ['ar', 'Argentina', 'America/Argentina/Buenos_Aires'], ['cl', 'Chile', 'America/Santiago'],
    ['br', 'Brasil', 'America/Sao_Paulo'], ['py', 'Paraguay', 'America/Asuncion'], ['uy', 'Uruguay', 'America/Montevideo'],
    ['es', 'España', 'Europe/Madrid'], ['it', 'Italia', 'Europe/Rome']
  ];

  window.Flags = { flag, WORLD };
})();
