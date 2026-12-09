# Franco Colapinto · Horarios 2027

Página web con los horarios **en hora argentina (GMT−3)** de cada Gran Premio de Franco Colapinto en la temporada 2027 de Fórmula 1, los resultados de las fechas ya disputadas y los de la temporada 2026 completa.

- Al entrar se muestra automáticamente la **próxima carrera**.
- Con las flechas (o deslizando en el celular, o con ← → del teclado) se navega al resto de los GP.
- Cada GP tiene su propia página, por ejemplo `/gp/las-vegas` (los links viejos `/#las-vegas` siguen andando). También `/tabla` y `/temporada`.
- Durante el fin de semana, al lado de cada sesión ya corrida aparece la posición de Franco.
- En computadora la placa ocupa todo el ancho, en dos columnas. Con el celular parado siempre se ve la placa de celular a todo el ancho (si no entra en la pantalla, se baja para ver el resto).
- **App en el iPhone** (agregada a la pantalla de inicio desde Safari o Chrome): a veces iOS arma la página 47-62 px más baja que la pantalla (le descuenta la barra de estado). Para que no quede un hueco abajo, el alto de la página se fija al de la pantalla (script del principio de `index.html`).

- **Compartir**: el botón al lado de las pestañas arma una imagen de la placa en formato celular (con la dirección de la página) para WhatsApp o historias de Instagram. En los horarios, **VER TODOS** cambia la imagen por una tabla con la hora en cada país (con banderas, `flags.js`), agrupando los países que tienen la misma hora ese fin de semana.
- **Sugerencia de hora local**: si el celular está en otro huso (por ejemplo México o Venezuela), abajo aparece "¿Estás en México? VER EN TU HORA". Los países con página propia van a `/mexico`, `/chile`…; los demás cambian la placa ahí mismo, con un botón para volver a la hora argentina. Se detecta por el huso del navegador (sin pedir ubicación) y se puede cerrar.
- **Horarios por país**: `/mexico`, `/espana`, `/chile`, `/colombia`, `/uruguay` y `/peru` muestran la placa en la hora de ese país. La principal sigue siendo Argentina.
- **Ficha de Franco** (`/franco-colapinto`): quién es, de dónde viene y sus números en cada temporada (los datos biográficos están chequeados en Wikipedia y escritos en `seo.js`).
- **Crónica y previa** de cada GP, abajo de la placa: cómo le fue en cada sesión comparado con su compañero, el circuito, qué pasó ahí en 2024 y 2025 y el pronóstico del clima.

## Temporadas anteriores

- `/2026` muestra la temporada 2026 de Franco; `/2026/tabla`, la tabla final; `/2026/gp/<id>`, el resultado de cada GP.
- En la barra de abajo, el botón **2026** entra a esa temporada (las flechas recorren sus GP) y **2026 ✕** vuelve a la actual.
- Antes de la primera carrera de 2027, `/tabla` y `/temporada` muestran la tabla final y la temporada 2026.
- Los datos de 2026 están en `data/2026/` y ya no se actualizan.

**Cambio de temporada** (por ejemplo, a fines de 2027): mover los archivos de `data/` (menos `career.json`) a `data/2027/`,
cargar el calendario nuevo en `races.js`, sumarlo a `SEASONS` y cambiar `SEASON`.

## Resultados

Cuando un GP ya terminó, la página muestra el resultado de Franco (con un botón para volver a los horarios):
posición final, largada, puntos, clasificación, sprint, mejor vuelta, velocidad máxima, paradas,
neumáticos, posición vuelta a vuelta y el top 10.

Los datos vienen de dos APIs gratuitas que no piden cuenta ni clave, consultadas directo desde el navegador (`results.js`):

- [Jolpica-F1](https://github.com/jolpica/jolpica-f1): resultados, clasificación y sprint.
- [OpenF1](https://openf1.org/): vueltas, velocidades, neumáticos, paradas y posiciones (datos históricos, gratis).

Los resultados suelen aparecer unas horas después de la carrera. Una vez completos, quedan guardados en el navegador.

## Más vistas

- **Cuenta regresiva**: en la placa de horarios, cuánto falta para la próxima sesión (o "EN VIVO" mientras se corre). Las sesiones ya hechas se ven atenuadas.
- **Tabla**: campeonato de pilotos y de constructores.
- **Temporada**: el año de Franco (puntos, mejor resultado, promedio, abandonos, resultado de cada fecha) y el duelo con su compañero de Alpine en clasificación, carrera y puntos.

## Datos guardados (sin llamar a las APIs en cada visita)

La carpeta `data/` es la base de datos: un JSON por GP (`race-*.json`), uno por fin de semana con el
resultado de Franco (y de su compañero) en cada sesión (`weekend-*.json`), la tabla (`standings.json`), la temporada (`season.json`),
los circuitos con lo que pasó en las dos temporadas anteriores (`circuits.json`, se arma una sola vez), el pronóstico del clima del próximo GP
(`weather-*.json`, de Open-Meteo, desde 10 días antes) y la carrera de Franco año por año (`career.json`).

- `scripts/update-data.mjs` los descarga. Lo corre GitHub Actions (`.github/workflows/update-data.yml`)
  con un cron (GitHub lo ejecuta cada varias horas, no a horario exacto) y cada vez que `/api/data` lo dispara.
- Un GP o un fin de semana completo se guarda una vez y no se vuelve a pedir nunca.
- La página lee primero esos archivos. Si falta uno o quedó viejo (por ejemplo, minutos después de una
  sesión), pide `/api/data` (función de Vercel, `api/data.js`): consulta las APIs y Vercel guarda la respuesta
  unos minutos para todos los visitantes. Si encuentra datos nuevos, dispara el workflow para que queden en `data/`.
  Para eso hace falta la variable `GH_DISPATCH_TOKEN` en Vercel (token de GitHub con permiso *Actions: read and write*
  sobre este repo). Sin ella todo funciona igual, pero los datos se guardan recién en la próxima corrida del cron.

## Publicación y Google

Vercel corre `node scripts/build.mjs` con cada commit (incluidos los de datos) y publica `dist/`:
una página HTML ya escrita por cada dirección, con título, descripción, datos estructurados (SportsEvent)
y el texto de abajo de la placa (`seo.js`) y la placa ya dibujada (`poster.js`), más `sitemap.xml`, `robots.txt` y la imagen para compartir `og.png`.

- El dominio sale de `VERCEL_PROJECT_PRODUCTION_URL` (si se agrega un dominio propio, se usa solo).
- Para verificar el sitio en Google Search Console por etiqueta HTML: variable `GOOGLE_SITE_VERIFICATION` en Vercel.

## Actualizar horarios

El calendario está en `races.js` (`RACES_2027`; la temporada en curso es `SEASON`). El campo `end` indica cuándo termina la carrera: pasado ese momento la página salta sola al siguiente GP.

Horarios tomados del calendario oficial de formula1.com y convertidos a hora argentina.
