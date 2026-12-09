// Calendario de Franco Colapinto (horarios en hora de Argentina, GMT-3).
// Lo usan la página (index.html), scripts/build.mjs, scripts/update-data.mjs y api/data.js.
//
// SEASON es la temporada en curso: sus datos van en data/ (raíz). Las temporadas anteriores quedan
// en SEASONS con sus datos en data/<año>/ (por ejemplo data/2026/race-monaco.json) y se ven en /<año>.
// Para pasar a una temporada nueva: mover los archivos de data/ a data/<año viejo>/, cargar el
// calendario nuevo abajo y cambiar SEASON.
(function () {
const SEASON = 2027;

// "end" = fin aproximado de la carrera: a partir de ese momento la página pasa a mostrar el siguiente GP.
const PAST = (id, round, gp, track, dates, raceDay, sprint) =>
  ({ id, round, gp, track, dates, end: raceDay + 'T20:00:00-03:00', sprint: !!sprint, past: true });

// ---------- 2027 ----------
// Horarios oficiales de la FIA/F1 (publicados el 9/12/2026), pasados de hora local a hora argentina.
const RACES_2027 = [
  { id: 'bahrein', round: 1, gp: 'GP de Bahréin', track: 'Sakhir', dates: '12 — 14 MAR 2027',
    sub: 'Sakhir, Baréin', end: '2027-03-14T14:00:00-03:00',
    days: [
      { dow: 'VIE', day: '12', s: [['Práctica Libre 1', '08:30'], ['Clasificación Sprint', '12:30']] },
      { dow: 'SÁB', day: '13', s: [['Carrera Sprint', '09:00'], ['Clasificación', '13:00']] }
    ],
    race: { dow: 'DOM', day: '14', time: '12:00', kicker: 'La gran cita' } },
  { id: 'arabia-saudita', round: 2, gp: 'GP de Arabia Saudita', track: 'Corniche de Yeda', dates: '19 — 21 MAR 2027',
    sub: 'Yeda, Arabia Saudita', end: '2027-03-21T17:00:00-03:00',
    days: [
      { dow: 'VIE', day: '19', s: [['Práctica Libre 1', '10:30'], ['Práctica Libre 2', '14:00']] },
      { dow: 'SÁB', day: '20', s: [['Práctica Libre 3', '10:30'], ['Clasificación', '14:00']] }
    ],
    race: { dow: 'DOM', day: '21', time: '15:00', kicker: 'La gran cita' } },
  { id: 'australia', round: 3, gp: 'GP de Australia', track: 'Albert Park', dates: '2 — 4 ABR 2027',
    sub: 'Melbourne, Australia', end: '2027-04-04T04:00:00-03:00', compact: true,
    days: [
      { dow: 'JUE', day: '01', s: [['Práctica Libre 1', '22:30']] },
      { dow: 'VIE', day: '02', s: [['Clasificación Sprint', '02:30'], ['Carrera Sprint', '22:00']] },
      { dow: 'SÁB', day: '03', s: [['Clasificación', '02:00']] }
    ],
    race: { dow: 'DOM', day: '04', time: '02:00', kicker: 'De madrugada' } },
  { id: 'japon', round: 4, gp: 'GP de Japón', track: 'Suzuka', dates: '9 — 11 ABR 2027',
    sub: 'Suzuka, Japón', end: '2027-04-11T05:00:00-03:00', compact: true,
    days: [
      { dow: 'JUE', day: '08', s: [['Práctica Libre 1', '23:30']] },
      { dow: 'VIE', day: '09', s: [['Clasificación Sprint', '03:30'], ['Carrera Sprint', '23:00']] },
      { dow: 'SÁB', day: '10', s: [['Clasificación', '03:00']] }
    ],
    race: { dow: 'DOM', day: '11', time: '03:00', kicker: 'De madrugada' } },
  { id: 'china', round: 5, gp: 'GP de China', track: 'Shanghái', dates: '16 — 18 ABR 2027',
    sub: 'Shanghái, China', end: '2027-04-18T06:00:00-03:00',
    days: [
      { dow: 'VIE', day: '16', s: [['Práctica Libre 1', '02:30'], ['Práctica Libre 2', '06:00']] },
      { dow: 'SÁB', day: '17', s: [['Práctica Libre 3', '01:30'], ['Clasificación', '05:00']] }
    ],
    race: { dow: 'DOM', day: '18', time: '04:00', kicker: 'De madrugada' } },
  { id: 'miami', round: 6, gp: 'GP de Miami', track: 'Miami', dates: '30 ABR — 2 MAY 2027',
    sub: 'Miami, Florida', end: '2027-05-02T19:00:00-03:00',
    days: [
      { dow: 'VIE', day: '30', s: [['Práctica Libre 1', '14:30'], ['Práctica Libre 2', '18:00']] },
      { dow: 'SÁB', day: '01', s: [['Práctica Libre 3', '13:30'], ['Clasificación', '17:00']] }
    ],
    race: { dow: 'DOM', day: '02', time: '17:00', kicker: 'La gran cita' } },
  { id: 'canada', round: 7, gp: 'GP de Canadá', track: 'Gilles Villeneuve', dates: '21 — 23 MAY 2027',
    sub: 'Montreal, Canadá', end: '2027-05-23T18:00:00-03:00',
    days: [
      { dow: 'VIE', day: '21', s: [['Práctica Libre 1', '13:30'], ['Clasificación Sprint', '17:30']] },
      { dow: 'SÁB', day: '22', s: [['Carrera Sprint', '13:00'], ['Clasificación', '17:00']] }
    ],
    race: { dow: 'DOM', day: '23', time: '16:00', kicker: 'La gran cita' } },
  { id: 'monaco', round: 8, gp: 'GP de Mónaco', track: 'Montecarlo', dates: '4 — 6 JUN 2027',
    sub: 'Montecarlo, Mónaco', end: '2027-06-06T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '04', s: [['Práctica Libre 1', '07:30'], ['Clasificación Sprint', '12:00']] },
      { dow: 'SÁB', day: '05', s: [['Carrera Sprint', '07:00'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '06', time: '10:00', kicker: 'La gran cita' } },
  { id: 'portugal', round: 9, gp: 'GP de Portugal', track: 'Portimão', dates: '18 — 20 JUN 2027',
    sub: 'Portimão, Portugal', end: '2027-06-20T13:00:00-03:00',
    days: [
      { dow: 'VIE', day: '18', s: [['Práctica Libre 1', '09:30'], ['Práctica Libre 2', '13:00']] },
      { dow: 'SÁB', day: '19', s: [['Práctica Libre 3', '08:30'], ['Clasificación', '12:00']] }
    ],
    race: { dow: 'DOM', day: '20', time: '11:00', kicker: 'La gran cita' } },
  { id: 'gran-bretana', round: 10, gp: 'GP de Gran Bretaña', track: 'Silverstone', dates: '2 — 4 JUL 2027',
    sub: 'Silverstone, Inglaterra', end: '2027-07-04T13:00:00-03:00',
    days: [
      { dow: 'VIE', day: '02', s: [['Práctica Libre 1', '08:30'], ['Clasificación Sprint', '12:30']] },
      { dow: 'SÁB', day: '03', s: [['Carrera Sprint', '08:00'], ['Clasificación', '12:00']] }
    ],
    race: { dow: 'DOM', day: '04', time: '11:00', kicker: 'La gran cita' } },
  { id: 'austria', round: 11, gp: 'GP de Austria', track: 'Spielberg', dates: '9 — 11 JUL 2027',
    sub: 'Spielberg, Austria', end: '2027-07-11T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '09', s: [['Práctica Libre 1', '08:30'], ['Práctica Libre 2', '12:00']] },
      { dow: 'SÁB', day: '10', s: [['Práctica Libre 3', '07:30'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '11', time: '10:00', kicker: 'La gran cita' } },
  { id: 'belgica', round: 12, gp: 'GP de Bélgica', track: 'Spa-Francorchamps', dates: '23 — 25 JUL 2027',
    sub: 'Spa, Bélgica', end: '2027-07-25T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '23', s: [['Práctica Libre 1', '08:30'], ['Práctica Libre 2', '12:00']] },
      { dow: 'SÁB', day: '24', s: [['Práctica Libre 3', '07:30'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '25', time: '10:00', kicker: 'La gran cita' } },
  { id: 'hungria', round: 13, gp: 'GP de Hungría', track: 'Hungaroring', dates: '30 JUL — 1 AGO 2027',
    sub: 'Budapest, Hungría', end: '2027-08-01T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '30', s: [['Práctica Libre 1', '08:30'], ['Práctica Libre 2', '12:00']] },
      { dow: 'SÁB', day: '31', s: [['Práctica Libre 3', '07:30'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '01', time: '10:00', kicker: 'La gran cita' } },
  { id: 'italia', round: 14, gp: 'GP de Italia', track: 'Monza', dates: '3 — 5 SEP 2027',
    sub: 'Monza, Italia', end: '2027-09-05T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '03', s: [['Práctica Libre 1', '07:30'], ['Clasificación Sprint', '11:30']] },
      { dow: 'SÁB', day: '04', s: [['Carrera Sprint', '07:00'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '05', time: '10:00', kicker: 'La gran cita' } },
  { id: 'espana', round: 15, gp: 'GP de España', track: 'Madrid', dates: '10 — 12 SEP 2027',
    sub: 'Madrid, España', end: '2027-09-12T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '10', s: [['Práctica Libre 1', '08:30'], ['Práctica Libre 2', '12:00']] },
      { dow: 'SÁB', day: '11', s: [['Práctica Libre 3', '07:30'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '12', time: '10:00', kicker: 'La gran cita' } },
  { id: 'azerbaiyan', round: 16, gp: 'GP de Azerbaiyán', track: 'Bakú', dates: '24 — 26 SEP 2027',
    sub: 'Bakú, Azerbaiyán', end: '2027-09-26T10:00:00-03:00',
    days: [
      { dow: 'VIE', day: '24', s: [['Práctica Libre 1', '05:30'], ['Práctica Libre 2', '09:00']] },
      { dow: 'SÁB', day: '25', s: [['Práctica Libre 3', '05:30'], ['Clasificación', '09:00']] }
    ],
    race: { dow: 'DOM', day: '26', time: '08:00', kicker: 'La gran cita' } },
  { id: 'turquia', round: 17, gp: 'GP de Turquía', track: 'Istanbul Park', dates: '1 — 3 OCT 2027',
    sub: 'Estambul, Turquía', end: '2027-10-03T11:00:00-03:00',
    days: [
      { dow: 'VIE', day: '01', s: [['Práctica Libre 1', '07:30'], ['Práctica Libre 2', '11:00']] },
      { dow: 'SÁB', day: '02', s: [['Práctica Libre 3', '06:30'], ['Clasificación', '10:00']] }
    ],
    race: { dow: 'DOM', day: '03', time: '09:00', kicker: 'La gran cita' } },
  { id: 'singapur', round: 18, gp: 'GP de Singapur', track: 'Marina Bay', dates: '8 — 10 OCT 2027',
    sub: 'Singapur · De noche', end: '2027-10-10T11:00:00-03:00',
    days: [
      { dow: 'VIE', day: '08', s: [['Práctica Libre 1', '06:30'], ['Práctica Libre 2', '10:00']] },
      { dow: 'SÁB', day: '09', s: [['Práctica Libre 3', '06:30'], ['Clasificación', '10:00']] }
    ],
    race: { dow: 'DOM', day: '10', time: '09:00', kicker: 'La gran cita' } },
  { id: 'estados-unidos', round: 19, gp: 'GP de Estados Unidos', track: 'Circuito de las Américas', dates: '22 — 24 OCT 2027',
    sub: 'Austin, Texas', end: '2027-10-24T19:00:00-03:00',
    days: [
      { dow: 'VIE', day: '22', s: [['Práctica Libre 1', '14:30'], ['Práctica Libre 2', '18:00']] },
      { dow: 'SÁB', day: '23', s: [['Práctica Libre 3', '14:30'], ['Clasificación', '18:00']] }
    ],
    race: { dow: 'DOM', day: '24', time: '17:00', kicker: 'La gran cita' } },
  { id: 'mexico', round: 20, gp: 'GP de México', track: 'Autódromo Hermanos Rodríguez', dates: '29 — 31 OCT 2027',
    sub: 'Ciudad de México', end: '2027-10-31T19:00:00-03:00',
    days: [
      { dow: 'VIE', day: '29', s: [['Práctica Libre 1', '14:30'], ['Práctica Libre 2', '18:00']] },
      { dow: 'SÁB', day: '30', s: [['Práctica Libre 3', '14:30'], ['Clasificación', '18:00']] }
    ],
    race: { dow: 'DOM', day: '31', time: '17:00', kicker: 'La gran cita' } },
  { id: 'brasil', round: 21, gp: 'GP de São Paulo', track: 'Interlagos', dates: '5 — 7 NOV 2027',
    sub: 'São Paulo, Brasil', end: '2027-11-07T16:00:00-03:00',
    days: [
      { dow: 'VIE', day: '05', s: [['Práctica Libre 1', '11:30'], ['Clasificación Sprint', '15:30']] },
      { dow: 'SÁB', day: '06', s: [['Carrera Sprint', '11:00'], ['Clasificación', '15:00']] }
    ],
    race: { dow: 'DOM', day: '07', time: '14:00', kicker: 'La gran cita' } },
  { id: 'las-vegas', round: 22, gp: 'GP de Las Vegas', track: 'Las Vegas Strip', dates: '18 — 20 NOV 2027',
    sub: 'Todo de noche / madrugada', end: '2027-11-21T03:00:00-03:00', compact: true,
    days: [
      { dow: 'JUE', day: '18', s: [['Práctica Libre 1', '21:30']] },
      { dow: 'VIE', day: '19', s: [['Práctica Libre 2', '01:00'], ['Práctica Libre 3', '21:30']] },
      { dow: 'SÁB', day: '20', s: [['Clasificación', '01:00']] }
    ],
    race: { dow: 'DOM', day: '21', time: '01:00', kicker: 'Sábado a la noche' } },
  { id: 'qatar', round: 23, gp: 'GP de Qatar', track: 'Lusail', dates: '3 — 5 DIC 2027',
    sub: 'Lusail, Qatar', end: '2027-12-05T15:00:00-03:00',
    days: [
      { dow: 'VIE', day: '03', s: [['Práctica Libre 1', '10:30'], ['Clasificación Sprint', '14:00']] },
      { dow: 'SÁB', day: '04', s: [['Carrera Sprint', '11:30'], ['Clasificación', '15:00']] }
    ],
    race: { dow: 'DOM', day: '05', time: '13:00', kicker: 'La gran cita' } },
  { id: 'abu-dabi', round: 24, gp: 'GP de Abu Dabi', track: 'Yas Marina · Última fecha', dates: '10 — 12 DIC 2027',
    sub: 'Yas Marina, EAU', end: '2027-12-12T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '10', s: [['Práctica Libre 1', '06:30'], ['Clasificación Sprint', '10:30']] },
      { dow: 'SÁB', day: '11', s: [['Carrera Sprint', '07:00'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '12', time: '10:00', kicker: 'La gran cita' } }
];

// ---------- 2026 (terminada: solo resultados) ----------
const RACES_2026 = [
  // Fechas ya disputadas: solo resultados.
  PAST('australia', 1, 'GP de Australia', 'Albert Park', '6 — 8 MAR 2026', '2026-03-08'),
  PAST('china', 2, 'GP de China', 'Shanghái', '13 — 15 MAR 2026', '2026-03-15', true),
  PAST('japon', 3, 'GP de Japón', 'Suzuka', '27 — 29 MAR 2026', '2026-03-29'),
  PAST('miami', 4, 'GP de Miami', 'Miami', '1 — 3 MAY 2026', '2026-05-03', true),
  PAST('canada', 5, 'GP de Canadá', 'Gilles Villeneuve', '22 — 24 MAY 2026', '2026-05-24', true),
  PAST('monaco', 6, 'GP de Mónaco', 'Montecarlo', '5 — 7 JUN 2026', '2026-06-07'),
  PAST('barcelona', 7, 'GP de Barcelona', 'Montmeló', '12 — 14 JUN 2026', '2026-06-14'),
  PAST('austria', 8, 'GP de Austria', 'Spielberg', '26 — 28 JUN 2026', '2026-06-28'),
  PAST('gran-bretana', 9, 'GP de Gran Bretaña', 'Silverstone', '3 — 5 JUL 2026', '2026-07-05', true),
  PAST('belgica', 10, 'GP de Bélgica', 'Spa-Francorchamps', '17 — 19 JUL 2026', '2026-07-19'),
  PAST('hungria', 11, 'GP de Hungría', 'Hungaroring', '24 — 26 JUL 2026', '2026-07-26'),
  PAST('paises-bajos', 12, 'GP de Países Bajos', 'Zandvoort', '21 — 23 AGO 2026', '2026-08-23', true),
  PAST('italia', 13, 'GP de Italia', 'Monza', '4 — 6 SEP 2026', '2026-09-06'),
  PAST('espana', 14, 'GP de España', 'Madrid', '11 — 13 SEP 2026', '2026-09-13'),
  PAST('azerbaiyan', 15, 'GP de Azerbaiyán', 'Bakú', '24 — 26 SEP 2026', '2026-09-26'),
  PAST('bahrein', 16, 'GP de Bahréin', 'Sepang, Malasia', '2 — 4 OCT 2026', '2026-10-04'),

  { id: 'singapur', round: 17, gp: 'GP de Singapur', track: 'Marina Bay', dates: '9 — 11 OCT 2026',
    sub: 'Fin de semana sprint', end: '2026-10-11T11:30:00-03:00',
    days: [
      { dow: 'VIE', day: '09', s: [['Práctica Libre 1', '05:30'], ['Clasificación Sprint', '09:30']] },
      { dow: 'SÁB', day: '10', s: [['Carrera Sprint', '06:00'], ['Clasificación', '10:00']] }
    ],
    race: { dow: 'DOM', day: '11', time: '09:00', kicker: 'La gran cita' } },
  { id: 'estados-unidos', round: 18, gp: 'GP de Estados Unidos', track: 'Circuito de las Américas', dates: '23 — 25 OCT 2026',
    sub: 'Austin, Texas', end: '2026-10-25T19:00:00-03:00',
    days: [
      { dow: 'VIE', day: '23', s: [['Práctica Libre 1', '14:30'], ['Práctica Libre 2', '18:00']] },
      { dow: 'SÁB', day: '24', s: [['Práctica Libre 3', '14:30'], ['Clasificación', '18:00']] }
    ],
    race: { dow: 'DOM', day: '25', time: '17:00', kicker: 'La gran cita' } },
  { id: 'mexico', round: 19, gp: 'GP de México', track: 'Autódromo Hermanos Rodríguez', dates: '30 OCT — 1 NOV 2026',
    sub: 'Ciudad de México', end: '2026-11-01T19:00:00-03:00',
    days: [
      { dow: 'VIE', day: '30', s: [['Práctica Libre 1', '15:30', { reemplazo: 'Minì' }], ['Práctica Libre 2', '19:00']] },
      { dow: 'SÁB', day: '31', s: [['Práctica Libre 3', '14:30'], ['Clasificación', '18:00']] }
    ],
    race: { dow: 'DOM', day: '01', time: '17:00', kicker: 'La gran cita' } },
  { id: 'brasil', round: 20, gp: 'GP de São Paulo', track: 'Interlagos', dates: '6 — 8 NOV 2026',
    sub: 'São Paulo, Brasil', end: '2026-11-08T16:00:00-03:00',
    days: [
      { dow: 'VIE', day: '06', s: [['Práctica Libre 1', '12:30'], ['Práctica Libre 2', '16:00']] },
      { dow: 'SÁB', day: '07', s: [['Práctica Libre 3', '11:30'], ['Clasificación', '15:00']] }
    ],
    race: { dow: 'DOM', day: '08', time: '14:00', kicker: 'La gran cita' } },
  { id: 'las-vegas', round: 21, gp: 'GP de Las Vegas', track: 'Las Vegas Strip', dates: '19 — 22 NOV 2026',
    sub: 'Todo de noche / madrugada', end: '2026-11-22T03:00:00-03:00', compact: true,
    days: [
      { dow: 'JUE', day: '19', s: [['Práctica Libre 1', '21:30']] },
      { dow: 'VIE', day: '20', s: [['Práctica Libre 2', '01:00'], ['Práctica Libre 3', '21:30']] },
      { dow: 'SÁB', day: '21', s: [['Clasificación', '01:00']] }
    ],
    race: { dow: 'DOM', day: '22', time: '01:00', kicker: 'Sábado a la noche' } },
  { id: 'qatar', round: 22, gp: 'GP de Qatar', track: 'Lusail', dates: '27 — 29 NOV 2026',
    sub: 'Lusail, Qatar', end: '2026-11-29T15:00:00-03:00',
    days: [
      { dow: 'VIE', day: '27', s: [['Práctica Libre 1', '10:30'], ['Práctica Libre 2', '14:00']] },
      { dow: 'SÁB', day: '28', s: [['Práctica Libre 3', '11:30'], ['Clasificación', '15:00']] }
    ],
    race: { dow: 'DOM', day: '29', time: '13:00', kicker: 'La gran cita' } },
  { id: 'abu-dabi', round: 23, gp: 'GP de Abu Dabi', track: 'Yas Marina · Última fecha', dates: '4 — 6 DIC 2026',
    sub: 'Yas Marina, EAU', end: '2026-12-06T12:00:00-03:00',
    days: [
      { dow: 'VIE', day: '04', s: [['Práctica Libre 1', '06:30'], ['Práctica Libre 2', '10:00']] },
      { dow: 'SÁB', day: '05', s: [['Práctica Libre 3', '07:30'], ['Clasificación', '11:00']] }
    ],
    race: { dow: 'DOM', day: '06', time: '10:00', kicker: 'La gran cita' } }
];

const SEASONS = { 2027: RACES_2027, 2026: RACES_2026 };
const RACES = SEASONS[SEASON];

for (const [y, list] of Object.entries(SEASONS)) {
  list.forEach((r) => {
    r.year = Number(y);
    r.raceDay = r.end.slice(0, 10);
    if (r.days) r.sprint = r.days.some((d) => d.s.some(([n]) => /sprint/i.test(n)));
  });
}

// Momento exacto (ms) de una sesión: el día del mes se busca hacia atrás desde el domingo.
function sessionAt(r, dayNum, time) {
  const [Y, M, D] = r.raceDay.split('-').map(Number);
  for (let k = 0; k < 5; k++) {
    const dt = new Date(Date.UTC(Y, M - 1, D - k));
    if (dt.getUTCDate() === Number(dayNum)) return Date.parse(`${dt.toISOString().slice(0, 10)}T${time}:00-03:00`);
  }
  return null;
}
// Duración aproximada de cada sesión.
const sessionDur = (name) => (/^carrera$/i.test(name) ? 2 : 1) * 3600000;
// Tercer elemento opcional de cada sesión: { reemplazo: 'Nombre' } si Franco cede el auto (por ejemplo, a un piloto de la academia en una práctica).
// Todas las sesiones de un GP con horario (vacío en las fechas ya disputadas sin horarios).
function sessionsOf(r) {
  if (!r.days) return [];
  if (!r._sessions) {
    r._sessions = [
      ...r.days.flatMap((d) => d.s.map(([n, t, x]) => ({ name: n, time: t, day: d.day, dow: d.dow, at: sessionAt(r, d.day, t), key: n + t + d.day, ...(x || {}) }))),
      { name: 'Carrera', time: r.race.time, day: r.race.day, dow: r.race.dow, at: sessionAt(r, r.race.day, r.race.time), key: 'race' }
    ];
  }
  return r._sessions;
}

// Clave única de un GP (los id se repiten entre temporadas): 'monaco' en la temporada en curso, '2026/monaco' en las anteriores.
const raceKey = (r) => (r.year === SEASON ? r.id : r.year + '/' + r.id);
// Prefijo de los archivos en data/ y de las direcciones de una temporada.
const dataDir = (y) => (Number(y) === SEASON ? '' : y + '/');
const yearPath = (y) => (Number(y) === SEASON ? '' : '/' + y);
const gpPath = (r) => yearPath(r.year) + '/gp/' + r.id;
const racesOf = (y) => SEASONS[y] || null;
// Años anteriores con datos guardados, del más nuevo al más viejo.
const ARCHIVE = Object.keys(SEASONS).map(Number).filter((y) => y !== SEASON).sort((a, b) => b - a);

window.SEASON = SEASON;
window.SEASONS = SEASONS;
window.ARCHIVE = ARCHIVE;
window.RACES = RACES;
window.racesOf = racesOf;
window.raceKey = raceKey;
window.dataDir = dataDir;
window.yearPath = yearPath;
window.gpPath = gpPath;
window.sessionAt = sessionAt;
window.sessionDur = sessionDur;
window.sessionsOf = sessionsOf;
})();
