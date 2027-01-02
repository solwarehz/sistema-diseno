# MEMORY.md

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no
aporte.

## Estado actual (2027-01-01)

- **v1.160.0 EN `work`, SIN PR NI PUBLICAR** (R187, 2027-01-01): `Arbol`, `RamaArbol`, `HojaArbol` (prefijo `arb-`). Estado controlado
  (`abiertos`/`onCambio`), lo cerrado no se pinta, el `li` es el `treeitem` y se nombra con `aria-label` (contiene a sus hijos).
  Datos de cabecera como texto, no nodos, para poder nombrar y calcar el marcado. Medido en Chrome con 5 niveles y 60 hojas a 360,
  768 y 1280 px, claro y oscuro. Sin lector de pantalla real, Safari ni teléfono. La maqueta del equipo NO estaba aprobada.
  - Un `treeitem` abierto es más alto que la pantalla: al enfocarlo hay que traer su CABECERA a la vista (`scrollIntoView` + `scroll-margin`).
  - `auditar-cascaron`: tamaños de letra solo de la escala (14 px no) y márgenes múltiplos de 4.
  - En la hoja que viaja el selector va pegado a la llave (`.arb-cab{`): las pruebas buscan `'\n' + sel + '{'`.
- **v1.159.0 PUBLICADA (PR #24, etiqueta y ZIP) Y VERIFICADA INSTALANDO LA ETIQUETA CON TS 5.9.3 Y 7.0.2** (R184 y R185): `RangoFecha`
  con `maxDias` ya no apaga inicios (regla 33); margen del eje de `GraficoTendencia` crece con el rótulo (regla 17).
  - Montar React real en Chrome: `esbuild` del contenedor por stdin, salida al scratchpad, `python3 -m http.server` en loopback y
    `playwright-cli run-code` desde el scratchpad. Tras un clic que cierra el calendario, esperar ~150 ms antes de contar nodos.
- **v1.158.0 PUBLICADA (PR #22 y #23, etiqueta y ZIP) Y VERIFICADA INSTALANDO LA ETIQUETA CON TS 5.9 Y 7.1** (R181, Talleres «Cambios»): `OpcionSegmento.tono` (`'accion'` | `'destructiva'`): la
  elegida en rojo con los tokens de `.btn-destr`, clase `sg-op-destr`; `valor=""` es válido (reglas 9 a 11). Medido en Chrome a
  360 px: rótulo y ejemplo 5,52 claro y 6,50 oscuro. El anillo de foco de la
  elegida (azul y roja) toma el color de su texto: el ámbar daba 1,64 / 1,31 sobre el azul (aprobado por el responsable, 2026-12-26).
- **v1.157.0 PUBLICADA Y VERIFICADA** (R180, PR #21): `TarjetaRetrato` y `CuadriculaRetratos` (prefijo `tret-`). Foto 3:4 recortada al
  marco, nunca deformada y SIEMPRE centrada (usuario); columnas según el CONTENEDOR. No probado en Safari ni en un teléfono real.
  - Radios: solo 3, 6 y 999; la esquina de una foto se recorta con `overflow: hidden` en la tarjeta. Los ejemplos de código del
    catálogo se compilan (`verificar-copia`): sin variables sueltas. El contenedor `ds` debe estar arriba antes del cascarón.

- **v1.156.0 PUBLICADA (PR #19 y #20; etiqueta y ZIP) Y VERIFICADA INSTALANDO LA ETIQUETA CON TS 5.9 Y 7.1** (R179, SPEC Talleres 16): `FotoCarnet` (prefijo `fcar-`; `fc-` es del campo
  de fecha). Cámara en vivo inline (sin capas), silueta de busto SVG, recorte 3:4 a 600×800 (WebP; JPEG sin WebP vía
  `lienzoABlob`), giro por `matchMedia` + gravedad solo en táctil, salida por archivo con `EditorEncuadre` (`superposicion`,
  `reserva`). Medido en Chrome con cámara simulada (`--use-fake-device-for-media-stream`, config en el scratchpad, canal
  `chrome`: el chromium de playwright no está instalado). **Sin probar en un teléfono real**: la gravedad y el permiso de
  iOS solo tienen pruebas unitarias. Las cifras del manual (archivos/módulos) estaban viejas: la v1.155.1 publicada lleva 67.
  Ajuste de luz (`interno/ajusteLuz.ts`) con interruptor; **responsable 2026-12-23: Android primero (casi todo el personal),
  WebP siempre: en iPhone WebKit no codifica WebP desde canvas (Can I Use, Safari 27.2) → JPEG y el SERVIDOR lo convierte;
  no meter codificador WASM**. Tres agentes (contrato / paquete / navegador) encontraron 10 defectos, corregidos con prueba.
  Ningún ZIP viejo: `generar-cascaron` lo rehace; regenerarlo DESPUÉS de tocar el manual (el ZIP llevaba el manual viejo).
  - Pendiente del responsable: iconos de «Dar alta» y «Desactivar» del panel de privilegios (sin icono hoy).
- **v1.155.1 PUBLICADA** (2026-12-11; PR #18, `main` = `00e62b0`; etiqueta + release con ZIP; se retiró el ZIP de la v1.155.0). Verificada instalando la etiqueta (TS 5 y 7 limpios; ZIP = etiqueta, 66 archivos). Se publicó desde una rama temporal `git switch -c` sobre `origin/main` porque `work` llevaba un commit de MEMORY por delante y el publicador exige HEAD = origin/main; luego `git branch -d`. Solo cambia el catálogo: parche del catálogo. A <700 px la regla `.app-cascaron .lat` (de la lateral del catálogo) alcanzaba también a la lateral de las maquetas de cartón y, sin `.lienzo` relativo, la desplegada tapaba la página entera; además marcaba dos `aria-current`. Medir anchos de teléfono con un iframe de 360 px: la ventana de Chrome de la extensión no baja de 250 px de contenido y `resize_window` no la agranda.
- **v1.155.0 PUBLICADA** (2026-12-11; PR #17 mergeado por el responsable, `main` = `8ed4c0f`; etiqueta `v1.155.0` + release con ZIP; el ZIP de la v1.154.0 se retiró de su release). Verificada instalando la etiqueta en un proyecto limpio del scratchpad (TS 5.9.3 y 7.0.2 limpios, menú recorrido en Chromium, ZIP descargado = etiqueta, 66 archivos). El contenedor no tiene `git`: `npm install` desde GitHub se hace con el npm de la máquina en el scratchpad. R176: **decisión del responsable (2026-12-11): el hover no hace nada a los menús; solo el clic los muestra u oculta, permanecen así hasta el nuevo clic y pueden estar varios abiertos.** `MarcoApp` lo hace por omisión (`abrirGrupos="clic"`; `'cursor'` conserva el gesto anterior) y la barra del catálogo también (`data-abierto`/`data-flotante`). Regla 15; reglas 5, 7 y 9 solo con cursor. `rompe` lo declara (cambia el gesto por omisión). Plegado, un panel flotante a la vez (dos se tapan; el responsable eligió uno a la vez). Plegar cierra flotantes; desplegar devuelve lo abierto. Medido en Chromium con `playwright-cli` desde el scratchpad (página `#maquetas`; usar refs del snapshot o `mousemove`+`mousedown`); no en Safari ni Firefox.
  - Un `toHaveClass`/`toBe` que falla sobre el árbol del catálogo puede imprimir 2,8 MB y tumbar el worker de `marco-catalogo`: comparar cadenas o booleanos sueltos.
- **v1.154.1 nunca tuvo etiqueta propia**: viaja dentro de la v1.155.0, ya publicada: el paquete compila con el tsconfig de la plantilla de Vite en TS 5 y 7. Los módulos (tesorería, admisión, asistencia) los desarrolla el mismo agente: un requisito que el paquete impone al módulo es un defecto del paquete, no un aviso. Candado `compilar-como-modulo.sh` (paso 26). Con la máquina cargada, las pruebas que montan el catálogo pasan de 5 s (límite 30 s en dos archivos) y a veces muere el worker de `marco-catalogo`: se cuentan los archivos, no el código de salida.
  iframe `srcdoc` + `sandbox="allow-same-origin"` SIN `allow-scripts` (el mismo origen solo para medir el alto y frenar
  enlaces); papel blanco con `color-scheme: light` + `Canvas` (dentro del marco no hay tokens). Se saldó la deuda
  `ep-titulo` de `verificar-elemento` (el catálogo de Estados pintaba `<h4>`; ahora `<p>`, como el componente).
- `verificar-color` salta lo que git ignora; `/imagenes` está en `.gitignore` (maquetas de otros equipos: referencia, no sistema).
- La skill `/spec` pide en toda spec el criterio «entrega = promesa» (modificación local de una skill externa de
  `Klerith/fernando-skills`; una actualización desde su origen la sobrescribiría). El `computedHash` del lock no se tocó.
- Para publicar la siguiente: PR rama → `work` → `main` (pedir permiso, es despliegue), luego `npm run publicar`.

## Errores a evitar

- El candado de eslint escanea TODO el repo, incluido `.playwright-cli/`: un arnés de prueba con
  `style` en línea dejado ahí tumbó la publicación («eslint en rojo»). Los temporales van fuera del repo.
- «N archivos de prueba NO llegaron a correr» al publicar es memoria: otros proyectos llenan los 4,9 GB de Docker. Se repite; no se paran
  sus contenedores (pasó dos veces el 2026-12-26).
- `npm run publicar` en seco tarda ~4 min (corre las pruebas); salida en segundo plano.

- `componentes.css` es DERIVADO: lo regenera `extraer.mjs` desde `cascaron/index.html`. El CSS se
  escribe en la plantilla de `generar-cascaron.mjs` y se registra el prefijo en `extraer.mjs`;
  editarlo directo se pierde (la spec lo decía mal).
- Un precedente se lee, no se cita: la spec 03 contó 33 reglas de 640 px y eran 8 (`CLAUDE.md` §4bis).
- No hay `@container` en la hoja; el móvil se escribe base estrecha + `min-width`.
- Medir las tablas del catálogo a 360 px: `tabla-simple` con 4 columnas obliga a deslizar.
- **Ramas:** se está sobre `work` y solo existen `main` y `work`. Una rama temporal (`spec-NN-slug` tras `/spec-impl`,
  que es obligatoria; `fix/`, `docs/`, `chore/`…) sale de `work`, se mergea por PR y **se borra** (local y remota, `-d`).
  Nunca se trabaja en `main`. `/spec` no crea rama. Falta el hook `pre-commit` de CLAUDE.md §19.1: no está instalado.
- No acuñar números R###: el registro es del equipo.
- La extensión de Chrome puede no estar conectada: `playwright-cli` + `servir.mjs` (loopback) sirve.
- Radios permitidos en la hoja: 3, 6 y 999 px (`auditar-cascaron`); 8 px falla.
- `playwright-cli goto` sobre un marco con sandbox sin scripts deja «Blocked script execution»: es la herramienta, no el correo.
- Los backticks dentro de comentarios CSS de la plantilla de `generar-cascaron.mjs` rompen el build (pasó en SPEC 06).
- Para comparar marcado entre dos versiones, normalizar `useId` (`:r0:`): su contador es global y todo sale distinto.
- `.claude/skills/spec` es un enlace a `.agents/skills/spec`: se edita el destino. Un `cp -R` del enlace sale roto.
- Con `/imagenes` ignorada, `git add -A -- . ':!imagenes'` falla y corta la cadena `&&`: usar `git add -A`.
- zsh no separa una variable por espacios en un `for`: listar los nombres a mano.
- Al cambiar de rama con `git switch` puede que el editor del usuario recree un archivo (pasó con la spec 06 →
  «Implemented»): mirar `git status` y no pisarlo; apartarlo, cambiar de rama y restaurarlo.
