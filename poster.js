// HTML de la placa: horarios, resultados, tabla y temporada.
// Lo usan la página (index.html) y scripts/build.mjs, que deja la placa ya escrita en cada
// página para que Google la lea sin JavaScript.
(function () {
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clock = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#74ACDF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  const DUR = window.sessionDur;

  // Ancho de la placa (cambia en pantalla ancha) y resultado de Franco en cada sesión (raceKey del GP → datos).
  const state = { W: 1080, weekend: {}, countdown: true };

  function sessionRes(r, name) {
    const w = state.weekend[window.raceKey(r)];
    const x = w && w.sessions.find((s) => s.name === name);
    if (!x) return '';
    return `<span class="s-res">${x.dsq ? 'DSQ' : x.dns ? 'DNS' : x.dnf ? 'DNF' : 'P' + x.pos}</span>`;
  }

  // ---------- cuenta regresiva ----------
  // La sesión en curso o la próxima de este GP (null si ya terminó todo).
  function nextSession(r, t = Date.now()) {
    for (const s of window.sessionsOf(r)) {
      if (s.at == null) continue;
      if (t < s.at) return { ...s, live: false };
      if (t < s.at + DUR(s.name)) return { ...s, live: true };
    }
    return null;
  }
  function rowState(r, n, at) {
    if (at == null) return '';
    if (Date.now() >= at + DUR(n)) return ' done';
    // En la imagen para compartir no se marca la próxima/en vivo: quedaría vieja.
    const nx = state.countdown && nextSession(r);
    if (nx && nx.at === at && nx.name === n) return nx.live ? ' live' : ' next';
    return '';
  }
  function fmtLeft(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    const p = (x) => String(x).padStart(2, '0');
    if (d >= 1) return `${d} ${d === 1 ? 'DÍA' : 'DÍAS'} ${p(h)}:${p(m)}:${p(sec)}`;
    return `${p(h)}:${p(m)}:${p(sec)}`;
  }
  function countdownHTML(r) {
    const nx = state.countdown && nextSession(r);
    if (!nx) return '';
    return `<div class="cd${nx.live ? ' live' : ''}" data-key="${esc(nx.key)}${nx.live ? '-live' : ''}">
      <div class="cd-label"><span class="cd-dot"></span>${nx.live ? 'EN VIVO' : 'PRÓXIMA'} · ${esc(nx.name.toUpperCase())}</div>
      <div class="cd-time" id="cdTime">${nx.live ? 'AHORA' : fmtLeft(nx.at - Date.now())}</div>
    </div>`;
  }

  const FOOTER = '<div class="footer"><div class="vamos">VAMOS FRANCO</div><div class="sign">ARGENTINA · #43</div></div>';
  // La imagen para compartir lleva la dirección de la página en el pie.
  const shareSign = (html) => html.replace('<div class="sign">ARGENTINA · #43</div>', '<div class="sign share-url">HORARIOSCOLAPINTO.COM.AR</div>');

  function backdrop(withLines) {
    const W = state.W;
    return `
      <div class="big43" aria-hidden="true">43</div>
      <div class="stripe" aria-hidden="true">
        <span style="background:#74ACDF"></span><span style="background:#fff"></span><span style="background:#74ACDF"></span>
        <span style="background:#0090FF;flex:1.4"></span><span style="background:#FF87BC"></span>
      </div>
      ${withLines ? `<svg class="lines" width="${W}" height="180" viewBox="0 1060 ${W} 180" aria-hidden="true">
        <path d="M -40 1180 L 380 1180 L 470 1090 L ${W + 40} 1090" fill="none" stroke="#0090FF" stroke-width="10"/>
        <path d="M -40 1214 L 396 1214 L 486 1124 L ${W + 40} 1124" fill="none" stroke="#FF87BC" stroke-width="10"/>
      </svg>` : ''}`;
  }

  // ---------- horarios ----------
  // Días con sus sesiones en la hora de un país (tz). Sin tz: hora argentina, tal como está en races.js.
  const DOW = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
  function local(at, tz) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(at).map((x) => [x.type, x.value]));
    const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    return { dow: DOW[wd], day: parts.day, time: `${parts.hour}:${parts.minute}` };
  }
  function scheduleDays(r, tz) {
    const ss = window.sessionsOf(r);
    const conv = (s) => (tz ? { ...s, ...local(s.at, tz) } : s);
    const days = [];
    for (const s of ss.filter((x) => x.key !== 'race').map(conv)) {
      const last = days[days.length - 1];
      if (last && last.day === s.day) last.s.push(s); else days.push({ dow: s.dow, day: s.day, s: [s] });
    }
    return { days, race: conv(ss.find((x) => x.key === 'race')) };
  }
  // tz: { tz, label, flag } para mostrar los horarios de otro país (por ejemplo { tz: 'America/Mexico_City', label: 'MÉXICO (GMT−6)' }).
  function schedule(r, opts = {}) {
    const { days: dd, race } = scheduleDays(r, opts.tz);
    const days = dd.map((d) => `
      <div class="day">
        <div class="day-badge"><div class="dow">${d.dow}</div><div class="dnum">${d.day}</div></div>
        <div class="sessions">${d.s.map((x) => `
          <div class="session${rowState(r, x.name, x.at)}"><div class="s-name">${esc(x.name)}${x.reemplazo ? `<div class="s-sub">SIN FRANCO · LA MANEJA ${esc(x.reemplazo.toUpperCase())}</div>` : ''}</div><div class="s-right">${sessionRes(r, x.name)}<div class="s-time">${x.time}</div></div></div>`).join('')}
        </div>
      </div>`).join('');
    return `
      ${backdrop(true)}
      <div class="content">
        <div class="ca">
        <div class="kicker">FÓRMULA 1 · FECHA ${r.round} · ${esc(r.track.toUpperCase())}</div>
        <div class="name">Franco<br>Colapinto</div>
        <div class="gp-row">
          <div class="gp-tag">${esc(r.gp.toUpperCase())}</div>
          <div class="gp-dates">${r.dates}</div>
        </div>
        <div class="sub">${window.Flags ? window.Flags.flag(opts.flag || 'ar', 40) : clock} HORARIOS DE ${esc(opts.label || 'ARGENTINA (GMT−3)')} · ${esc(r.sub.toUpperCase())}</div>
        ${countdownHTML(r)}
        </div>
        <div class="cb">
        <div class="days${r.compact ? ' compact' : ''}${nextSession(r) ? ' with-cd' : ''}">
          ${days}
          <div class="race">
            <div class="day-badge"><div class="dow">${race.dow}</div><div class="dnum">${race.day}</div></div>
            <div class="race-body">
              <div><div class="race-kicker">${esc(r.race.kicker.toUpperCase())}</div><div class="race-title">Carrera</div></div>
              <div class="s-right">${sessionRes(r, 'Carrera')}<div class="race-time">${race.time}</div></div>
            </div>
          </div>
        </div>
        </div>
      </div>
      ${FOOTER}`;
  }

  // ---------- todos los países (imagen "VER TODOS" para compartir) ----------
  // Una columna por cada grupo de países con la misma hora durante el fin de semana, de oeste a este.
  // Las filas van por día en hora argentina; si en una columna ya es otro día, la hora lleva +1 o −1.
  const AR_TZ = 'America/Argentina/Buenos_Aires';
  const offsetOf = (tz, at) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(at).map((x) => [x.type, x.value]));
    return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(at / 60000) * 60000) / 60000);
  };
  const ymdIn = (tz, at) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(at);
  function worldColumns(r) {
    const ss = window.sessionsOf(r);
    const cols = new Map();
    for (const [code, name, tz] of window.Flags.WORLD) {
      const key = ss.map((x) => offsetOf(tz, x.at)).join(',');
      if (!cols.has(key)) cols.set(key, { tz, off: offsetOf(tz, ss[ss.length - 1].at), countries: [] });
      cols.get(key).countries.push([code, name]);
    }
    return [...cols.values()].sort((a, b) => a.off - b.off);
  }
  function allTimes(r) {
    const F = window.Flags;
    const ss = window.sessionsOf(r);
    const cols = worldColumns(r);
    const n = cols.length;
    const grid = `grid-template-columns:minmax(0,1.55fr) repeat(${n},minmax(0,1fr))`;
    const isAr = (c) => c.countries.some(([k]) => k === 'ar');
    const head = `<div class="wt-row wt-head" style="${grid}"><div></div>${cols.map((c) => `
      <div class="wt-flags${isAr(c) ? ' ar' : ''}">${c.countries.map(([k, nm]) => F.flag(k, n > 5 ? 28 : 34, nm)).join('')}</div>`).join('')}</div>`;
    const dayName = (at) => new Intl.DateTimeFormat('es-AR', { timeZone: AR_TZ, weekday: 'long', day: 'numeric', month: 'long' }).format(at).replace(',', '').toUpperCase();
    let body = '', lastDay = null;
    for (const x of ss) {
      const d = ymdIn(AR_TZ, x.at);
      if (d !== lastDay) { body += `<div class="wt-day">${esc(dayName(x.at))}</div>`; lastDay = d; }
      const race = x.key === 'race';
      const cells = cols.map((c) => {
        const t = local(x.at, c.tz).time;
        const dd = (Date.parse(ymdIn(c.tz, x.at)) - Date.parse(d)) / 86400000;
        return `<div class="wt-t${isAr(c) ? ' ar' : ''}">${t}${dd ? `<sup>${dd > 0 ? '+1' : '−1'}</sup>` : ''}</div>`;
      }).join('');
      body += `<div class="wt-row${race ? ' race' : /clasificaci/i.test(x.name) && !/sprint/i.test(x.name) ? ' quali' : ''}" style="${grid}">
        <div class="wt-n">${esc(x.name.replace('Práctica Libre', 'Práctica'))}</div>${cells}</div>`;
    }
    return `
      ${backdrop(false)}
      <div class="content wt${n > 5 ? ' many' : ''}">
        <div class="kicker">FÓRMULA 1 · FECHA ${r.round} · ${esc(r.track.toUpperCase())}</div>
        <div class="name">Franco Colapinto</div>
        <div class="gp-row"><div class="gp-tag">${esc(r.gp.toUpperCase())}</div><div class="gp-dates">${r.dates}</div></div>
        <div class="sub">HORARIOS EN CADA PAÍS · DÍAS EN HORA ARGENTINA</div>
        <div class="wt-table">${head}${body}</div>
      </div>
      ${FOOTER}`;
  }

  // ---------- resultados ----------
  // En las temporadas anteriores el año va en la placa (si no, parece de la temporada en curso).
  const f1Year = (y) => (y && y !== window.SEASON ? `FÓRMULA 1 ${y}` : 'FÓRMULA 1');
  function resultsHead(r) {
    return `
      <div class="kicker">${f1Year(r.year)} · FECHA ${r.round} · ${esc(r.track.toUpperCase())}</div>
      <div class="name">Franco Colapinto</div>
      <div class="gp-row">
        <div class="gp-tag">${esc(r.gp.toUpperCase())}</div>
        <div class="gp-dates">RESULTADO</div>
      </div>`;
  }
  function resultsShell(inner, withSource) {
    return `${backdrop(false)}<div class="content res">${inner}</div>
      ${withSource ? '<div class="r-src">DATOS: JOLPICA-F1 · OPENF1</div>' : ''}${FOOTER}`;
  }
  const msgBlock = (title, text) => `<div class="ca"><div class="r-msg"><b>${title}</b>${text ? `<span>${text}</span>` : ''}</div></div>`;
  const message = (r, title, text) => resultsShell(`<div class="hd">${resultsHead(r)}</div>${msgBlock(title, text)}`, false);
  const results = (r, data, opts) => resultsShell(window.Results.render(r, data, resultsHead(r), opts), true);

  // ---------- tabla y temporada ----------
  // year: temporada que se muestra (por defecto la que está en curso). Una temporada anterior dice "FINAL".
  const head = (title, tag, round, year) => {
    const y = year || window.SEASON;
    const past = y !== window.SEASON;
    return `<div class="hd">
    <div class="kicker">FÓRMULA 1 · TEMPORADA ${y}${past ? ' · FINAL' : round ? ' · TRAS LA FECHA ' + round : ''}</div>
    <div class="name">${title}</div>
    <div class="gp-row"><div class="gp-tag">${tag}</div>${past ? `<div class="gp-dates">${y}</div>` : ''}</div></div>`;
  };
  const seasonHead = (round, year) => head('Franco Colapinto', 'SU TEMPORADA', round, year);
  const standingsHead = (round, year) => head('Campeonato', 'PILOTOS Y CONSTRUCTORES', round, year);
  const shell = (cls, inner, src) => `${backdrop(false)}<div class="content res${cls}">${inner}</div>
    ${src ? '<div class="r-src">DATOS: JOLPICA-F1</div>' : ''}${FOOTER}`;
  const seasonShell = (inner, src) => shell('', inner, src);
  const standingsShell = (inner, src) => shell(' st', inner, src);
  const yr = (d, opts) => (opts && opts.year) || (d && d.year) || window.SEASON;
  const season = (d, opts) => seasonShell(seasonHead(d.round, yr(d, opts)) + window.Results.renderSeason(d, opts), true);
  const standings = (d, opts) => standingsShell(standingsHead(d.round, yr(d, opts)) + `<div class="full">${window.Results.renderStandings(d, opts)}</div>`, true);

  window.Poster = {
    state, nextSession, fmtLeft, msgBlock, shareSign, local,
    schedule, allTimes, message, results, resultsHead, resultsShell,
    seasonHead, seasonShell, season, standingsHead, standingsShell, standings
  };
})();
