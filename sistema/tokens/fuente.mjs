/**
 * FUENTE DE VERDAD DEL COLOR — Colegio Albert Einstein
 * Documento MMI-DS v1.0.0 · Color modo claro BLOQUEADO
 *
 * Este archivo es el único lugar donde se escribe un valor de color.
 * De aquí se generan, con `node sistema/tokens/generar.mjs`:
 *   · paleta.lock.json          contrato con contrastes medidos
 *   · tokens-light.css          variables CSS
 *   · tailwind-preset-color.ts  preset de Tailwind 3.4
 *
 * Cambiar un valor aquí obliga a regenerar y a subir versión (§2.5 regla 8).
 */

export const VERSION = "1.160.0";
export const NORMA = 'WCAG 2.2 AA';

/**
 * CORRECCIONES SOBRE MMI-DS v1.0.0
 *
 * v1.0.0 declara «26 pares verificados, cero fallos». Al verificar los 46 pares
 * que exige la composición base (§5.1) aparecieron dos tokens que no cumplen.
 * Ninguno de los dos estaba entre los 26 originales.
 *
 * §2.5 regla 8 obliga a subir versión y re-verificar. De ahí el 1.1.0.
 */
export const correcciones = [
  {
    token: 'borde-campo',
    antes: '#C8C6C4',
    despues: '#8B8985',
    origen: 'gris.300 → gris.500',
    medido: '1.70:1 sobre tarjeta → 3.48:1',
    criterio: 'WCAG 2.2 SC 1.4.11 exige 3:1 para el límite de un control',
    razon:
      'El contorno de input, select y textarea a 1.70:1 es imperceptible: los campos ' +
      'no se distinguen del fondo. Es el mismo descuido que el documento ya reporta ' +
      'en §1.3 sobre el foco de los filtros, en el mismo lugar. `borde-fuerte` conserva ' +
      '#C8C6C4 porque es divisor decorativo y no límite de control.',
  },
  {
    token: 'texto-pista',
    antes: '#8B8985',
    despues: '#6A6864',
    origen: 'gris.500 → gris.600',
    medido: '3.49:1 sobre tarjeta → 5.55:1',
    criterio: 'WCAG 2.2 SC 1.4.3. El placeholder es texto y no tiene exención',
    razon:
      'Se buscó el gris más claro de la rampa que alcanzara 4.5:1. Es #6E6C68, y queda ' +
      'a 1.06:1 de `texto-secundario`: indistinguible. Conclusión: la jerarquía del ' +
      'placeholder NO se puede expresar con color sin incumplir AA. Se iguala a ' +
      '`texto-secundario` y la jerarquía pasa a la regla de composición: la etiqueta ' +
      'siempre visible, el placeholder solo como ejemplo de formato, nunca como etiqueta. ' +
      'El token se conserva porque documenta la intención en el componente.',
  },
];

/**
 * REGISTRO DE CAMBIOS
 *
 * Lo que un consumidor necesita para decidir si actualiza. Existe porque la
 * entrega llevaba escrito «mira el Historial del catálogo: ahí está qué cambió
 * y por qué», y esa página tenía UNA fila, sobre otro artefacto. Era una
 * promesa falsa en cada ZIP entregado.
 *
 * Las altas y bajas de token se comprueban contra el historial de git, no se
 * escriben a mano. El porqué sí es prosa: eso no se deriva de nada.
 *
 * `rompe` marca los cambios que pueden partir a un consumidor. Los dos de la
 * v1.2.0 se declaran ahora, tarde: en su momento salieron como versión menor y
 * deberían haber sido mayor. Se dejan escritos en vez de disimularlos.
 */
export const CAMBIOS = [
  {
    v: '1.160.0', fecha: '2027-01-01',
    que: 'Arbol desplegable: ramas que se abren y, dentro, hojas y mas ramas, con teclado y semantica de arbol (R187)',
    porque:
      'R187 (Control Administrativos, Organigrama): el paquete no tenia ningun arbol y el organigrama se pintaba con '
      + 'listas anidadas a mano. Arbol, RamaArbol y HojaArbol: la rama lleva codigo, titulo, resumen, chips y una accion; '
      + 'la hoja, titulo, chips y un valor, y se abre para ensenar contenido libre. Que esta abierto lo decide la '
      + 'pantalla (abiertos y onCambio) y lo cerrado no se pinta, asi que un arbol de quinientas hojas arranca con su '
      + 'primer nivel. Flechas, Inicio, Fin, Enter y espacio; tree, treeitem, aria-level y aria-expanded. Movil primero: '
      + 'a 360 px la cabecera de la rama parte en dos lineas y cinco niveles caben sin desborde. Sin tokens nuevos.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.159.0', fecha: '2026-12-30',
    que: 'RangoFecha con maxDias deja elegir una semana antigua de un clic: el inicio que no cabe trae su propio final (R184). GraficoTendencia: el margen del eje crece con el rotulo mas largo (R185)',
    porque:
      'R184: con maxDias={7} y Hasta en ayer, Desde apagaba todo dia de hace mas de una semana. El tope ya no apaga '
      + 'inicios: el que no cabe con el final puesto deja maxDias dias desde el, sin pasar de fechaMaxima, y el '
      + 'calendario pasa a elegir el final, donde lo que pasa del tope sale apagado. Ningun camino deja un rango mas '
      + 'largo que el tope. Un inicio que cabe conserva el final y uno posterior al final reinicia, como antes. '
      + 'R185: el margen era fijo, 44 px en estrecho y 56 en ancho, y 1000:00 se leia 000:00. Ahora esos son el minimo y '
      + 'crece con el rotulo mas largo; geometriaGrafico acepta formato, opcional. Sin tokens ni CSS nuevos.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'RangoFecha con maxDias cambia de comportamiento sin cambiar la API: al elegir un inicio que no cabe con el final '
      + 'puesto, onCambio recibe tambien un final nuevo. Quien guarde solo desde al elegir el inicio debe guardar los dos.',
    ],
  },
  {
    v: '1.158.0', fecha: '2026-12-26',
    que: 'Segmentado: una opcion puede llevar tono destructiva y se pinta en rojo al elegirla; valor vacio, ninguna elegida, queda escrito como valido (R181)',
    porque:
      'R181 (Talleres, Cambios): se elige entre cambiar de aula y eliminar la matricula, y las dos se pintaban con el '
      + 'mismo azul. OpcionSegmento gana tono, accion por omision; con destructiva, la elegida usa los colores del boton '
      + 'destructivo, tambien en el ejemplo. Sin elegir se ve como las demas y deshabilitada se ve deshabilitada. El '
      + 'anillo de foco de la opcion elegida toma el color de su texto, tambien en la azul: el ambar daba 1,64 en claro y '
      + '1,31 en oscuro, y hacen falta 3 (aprobado por el responsable); deshabilitada, en texto-principal. Es lo unico que cambia sin tono, y solo con teclado. '
      + 'Sin tokens nuevos.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.157.0', fecha: '2026-12-25',
    que: 'TarjetaRetrato y CuadriculaRetratos: elegir a una persona por la cara, con la foto en 3:4 y solo el nombre, dos por fila en el telefono y hasta seis en escritorio (R180)',
    porque:
      'R180 (Talleres, Informe): la secretaria busca por el DNI de un familiar, le salen sus hijos y reconoce al alumno '
      + 'por la cara. TarjetaAccion recorta a 16:9 —corta la cara de una foto de carnet— y lleva siempre un boton; '
      + 'TarjetaPersona no se toca y su foto mide 40 px. Componente nuevo y no un modo de aquellas, porque no comparte '
      + 'ni la proporcion ni el pie. La foto es el Avatar llenando un marco 3:4, el de FotoCarnet; sin ella, su circulo sobre neutro: el encuadre, el color '
      + 'y la caida a las iniciales ya estaban resueltos alli. Toda la tarjeta es un solo boton; el nombre de pila manda '
      + 'sobre los apellidos, que los hermanos comparten, y envuelve sin cortarse. Sin tokens nuevos.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.156.0', fecha: '2026-12-23',
    que: 'FotoCarnet: la foto de carnet tomada con la camara dentro de la pantalla, con la silueta de un busto como guia, recorte vertical 3:4 a 600x800 y aviso «Pon el telefono en vertical» que apaga el disparo (R179)',
    porque:
      'R179 (SPEC Talleres 16, Asistencia > Fotos): el personal fotografia a cada alumno de un taller, salon por salon y '
      + 'hasta treinta seguidos, y CargaImagen abria la app de camara del sistema, donde no se puede dibujar guia ni '
      + 'controlar el giro: cada foto salia distinta. FotoCarnet abre la camara con getUserMedia dentro del formulario '
      + '(sin capas: el producto no las usa), trasera por omision y frontal a un boton; encima, la silueta del busto en '
      + 'SVG con velo fuera. Lo que se ve es lo que sale: el recorte 3:4 centrado, a 600x800 en WebP (JPEG donde no hay '
      + 'WebP). Safari no deja bloquear el giro, asi que se detecta: matchMedia y, ademas, la gravedad, que caza el '
      + 'telefono de lado con el giro de pantalla bloqueado (la foto saldria tumbada). Solo en tactil. Tomar, revisar, '
      + 'volver a tomar o aceptar. Sin camara, sin permiso o sin https, el mensaje en su sitio y «Elegir un archivo» con '
      + 'EditorEncuadre en el mismo 3:4 y la misma silueta. La camara se apaga al aceptar, al desmontar, al ocultarse '
      + 'la pestana y antes de cambiar de camara; una foto en revision no se pierde al cambiar de app. La luz se '
      + 'ajusta sola, medida en el ovalo de la cara (niveles, color, exposicion hacia un rango, no hacia un valor: '
      + 'una cara bien expuesta de cualquier tono no se toca), con el interruptor «Ajustar la luz» en la revision; '
      + 'sin filtros de retrato. Android primero: en iPhone WebKit no codifica WebP y sale JPEG, que convierte el '
      + 'servidor del producto (decision del responsable). La gravedad se lee contra la pantalla, para las tablets '
      + 'apaisadas de origen. EditorEncuadre gana superposicion, reserva y exportar (por omision CargaImagen y CargaId '
      + 'no cambian) y el arrastre convierte px de pantalla a px de lienzo (factor 1 sin escala). Sin tokens nuevos: '
      + 'marco-fondo y marco-texto, ya medidos.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.155.1', fecha: '2026-12-11',
    que: 'Las maquetas del menu en el catalogo se quedan dentro de su recuadro en el telefono, y la desplegada marca una sola pantalla en curso (parche del catalogo, sin requerimiento; el paquete no cambia)',
    porque:
      'PARCHE DEL CATALOGO, SIN REQUERIMIENTO. Revisando la pagina de maquetas a 360 px: por debajo de 700 px la regla '
      + 'de la lateral del propio catalogo (.app-cascaron .lat, absoluta con top 0 y bottom 0) alcanzaba tambien a la '
      + 'lateral de cada maqueta, y como .lienzo no era bloque contenedor, la maqueta desplegada tapaba el catalogo '
      + 'desde arriba con 236 x 4306 px. .lienzo pasa a position: relative y cada lateral queda en su lienzo, como el '
      + 'cajon dentro de la pantalla de un telefono. Ademas la maqueta desplegada marcaba Dashboard y Fichas con '
      + 'aria-current a la vez; ahora solo Fichas, como emite el componente. Ya ocurria en la v1.154.0. En escritorio '
      + 'las maquetas miden y se colocan igual que antes. .lienzo es solo del catalogo: componentes.css no cambia.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.155.0', fecha: '2026-12-11',
    que: 'Los grupos del menu lateral se muestran y se ocultan SOLO con un clic, y se quedan asi hasta el siguiente; pueden estar varios abiertos (R176). Por omision; abrirGrupos="cursor" conserva el gesto anterior',
    porque:
      'R176 (Control Administrativos V2.0): al cruzar el menu con el raton para ir a otra parte de la pantalla, '
      + 'los grupos se abrian y se cerraban solos. El responsable lo cerro el 2026-12-11: el hover no hace nada a '
      + 'los menus, solo el clic los muestra o los oculta, permanecen asi hasta el nuevo clic y pueden estar dos '
      + 'desplegados. MarcoApp acepta `abrirGrupos` (clic o cursor) y por omision es clic. Un clic en el titulo '
      + '(boton con aria-expanded; tambien Intro y Espacio) abre o cierra SU grupo sin tocar los demas. Nada mas '
      + 'los mueve: ni cursor, ni foco, ni elegir, ni cambiar de pantalla, ni pulsar fuera, ni Escape. Al cargar '
      + 'llega abierto el de la pantalla en curso; el acento (.fijo) marca siempre la pantalla en curso. Plegado, '
      + 'un panel flotante a la vez, porque se taparian. Plegar '
      + 'cierra los paneles flotantes y desplegar devuelve lo que estaba abierto. Escape con el riel extendido '
      + 'sigue plegandolo. La barra del propio catalogo sigue la misma regla. Sin HTML ni CSS nuevos (regla 15 del '
      + 'marco). Medido en Chromium, no en Safari ni en Firefox.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Cambia el GESTO por omision sin cambiar ninguna API: un producto que no pase `abrirGrupos` deja de abrir '
      + 'los grupos al pasar el raton o al enfocar, y los grupos que abra la persona se quedan abiertos (varios a '
      + 'la vez) hasta que ella los cierre. Quien quiera el gesto anterior pasa `abrirGrupos="cursor"`.',
    ],
  },
  {
    v: '1.154.1', fecha: '2026-12-05',
    que: 'El paquete compila con el tsconfig de un modulo nuevo (plantilla oficial de Vite), con TypeScript 5 y 7, sin pedirle nada (parche, sin requerimiento nuevo)',
    porque:
      'PARCHE SOBRE LA 1.154.0, SIN REQUERIMIENTO NUEVO. El paquete entrega TypeScript sin compilar y cada '
      + 'modulo lo comprueba con SU tsconfig. Instalada desde su etiqueta y compilada con la configuracion de '
      + '`create-vite/template-react-ts` (lib ES2023+DOM, sin tipos de Node, noUnusedLocals y '
      + 'noUnusedParameters), la v1.154.0 daba 20 errores con TypeScript 5.9.3 y 17 con 7.0.2: 15 TS2591 por '
      + '`process.env.NODE_ENV` sin @types/node, 3 TS2488 por `[...NodeList]` sin DOM.Iterable y 2 TS6133 por '
      + '`setAbierto` sin usar en PanelBarra y RangoFecha. El manual lo pedia al modulo desde septiembre (anadir '
      + '`types: ["node"]` y DOM.Iterable): era trabajar el defecto en tres sitios en vez de en uno. Ahora '
      + 'los ocho archivos que leen `process.env.NODE_ENV` lo declaran con alcance de modulo (no global: '
      + 'chocaria con @types/node) y lo dejan LITERAL, que es lo que Vite y Next sustituyen al compilar; '
      + '`Array.from` en lugar de `[...x]`; y fuera las dos variables sin usar. Sin cambio de comportamiento, '
      + 'de HTML ni de CSS. NACE EL CANDADO `compilar-como-modulo.sh` (paso 26, dentro del contenedor y en el '
      + 'publicador): compila `componentes/src` con esa configuracion en TypeScript 5 y 7, y antes comprueba '
      + 'que un archivo con los tres defectos NO compila. Visto en rojo quitando la declaracion de Boton.tsx.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.154.0', fecha: '2026-11-28',
    que: 'VistaPreviaCorreo: un correo ya armado tal como lo recibe la familia, aislado en un iframe (R172)',
    porque:
      'R172 (Admision, pantallas «Plantillas de correo» y «Pie de los correos»): el producto necesitaba mostrar '
      + 'el correo que arma el servidor al lado del formulario que lo edita, y no podia hacerlo sin CSS propio ni '
      + 'sin aislar HTML ajeno. La pieza recibe `de`, `asunto`, `html` (ya saneado por el servidor) y `estado`, '
      + 'y no arma ni sanea nada. El cuerpo va en un iframe con `srcdoc` y `sandbox="allow-same-origin"`, SIN '
      + '`allow-scripts`, y con una CSP `default-src \'none\'`: el correo no ejecuta nada. El mismo origen es lo '
      + 'que deja a la pantalla medir el alto del correo (para leerlo entero sin un segundo desplazamiento dentro '
      + 'de la pagina; el alto es el atributo `height`, no un estilo) y cancelar los clics en enlaces. Si un clic '
      + 'llega antes, `<base target="_blank">` pide una ventana que el sandbox no abre. El papel es blanco tambien '
      + 'en modo oscuro: dentro del marco no cruzan las variables de la pantalla, asi que el documento usa '
      + '`color-scheme: light` con `Canvas` y `CanvasText`, los colores por omision de un cliente de correo, y '
      + 'no se escribe ningun color. La cabecera (De, Asunto) sigue el tema con tokens existentes. Ancho maximo de '
      + '600 px; cargando y error se muestran con `EstadoPantalla`. Sin tokens nuevos ni cambio en las cifras de '
      + 'contraste.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.153.1', fecha: '2026-11-02',
    que: 'GraficoTendencia: la etiqueta de la referencia ya no se solapa con el trazo ni con los puntos (parche, sin requerimiento nuevo)',
    porque:
      'PARCHE SOBRE LA 1.153.0, SIN REQUERIMIENTO NUEVO. Medido en navegador a 360, 390 y 1280 px, en claro y '
      + 'oscuro: la etiqueta de la referencia («Promedio: 603», «Promedio: 44:02») iba siempre al extremo derecho '
      + 'de la linea punteada y justo encima, y se solapaba con la linea de datos y con los puntos 5 y 6; a 1280 el '
      + 'valor «631» quedaba pegado a ella. El mockup aprobado hacia lo mismo y el responsable pidio corregirlo. '
      + 'Ahora una funcion pura exportada, `posicionEtiquetaReferencia`, prueba derecha-encima, derecha-debajo, '
      + 'izquierda-encima e izquierda-debajo de la linea y elige el primer lugar que no toca el trazo, un punto ni '
      + 'el valor de un punto; si ninguno esta libre añade aire y, si aun asi todos chocan, el de menor solape. '
      + 'Solo sobresale del area del grafico si, por larga, la etiqueta no cabe entre el eje y el margen; no cae '
      + 'sobre el rotulo del eje. Solo depende de la geometria. Sin `referencia` no cambia nada. El catalogo '
      + 'repite la funcion y una prueba compara su SVG con el del componente a 280, 360, 390 y 520 px. Sin '
      + 'tokens nuevos ni cambio de cifras de contraste. TAMBIEN: `PanelPrivilegios` anota el tipo de `elPriv` '
      + '(`Privilegio | undefined`) porque TypeScript 7 daba TS7022 («implicitly has type any, referenced in its own '
      + 'initializer») en un consumidor estricto; sin cambio de comportamiento ni de HTML.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.153.0', fecha: '2026-11-02',
    que: 'Piezas del tablero: FranjaCifras con CifraConDiferencia, ListaRanking, MapaCalor y GraficoTendencia, y nivel y cuenta en SelectorBusqueda (R169)',
    porque:
      'LO PIDIO EL EQUIPO (R169, SPEC 07): el tablero general de asistencia necesita piezas que el sistema no '
      + 'tenia, y armarlas en cada app las haria divergir. Cuatro piezas nuevas, sueltas: `FranjaCifras` '
      + '(dos columnas en movil, la ultima a ancho completo si el total es impar; cinco desde escritorio) con '
      + '`CifraConDiferencia` (flecha, signo y nombre accesible en las seis combinaciones de direccion y sentido: '
      + 'se entiende en escala de grises); `ListaRanking` (sobre `Avatar`, barra proporcional al primero dibujada '
      + 'como atributo SVG, sin `style`); `MapaCalor` (tabla accesible de cinco pasos de un solo tono, celda de '
      + '«Pocos datos» con borde punteado y celda vacia sin paso, en un contenedor desplazable y con nombre); y '
      + '`GraficoTendencia` (SVG medido en JavaScript, ventana, guia y punto activo por raton, toque y teclado con '
      + '`aria-live`, tabla desplegable, `base`, `referencia` y animacion unica de entrada que respeta '
      + '`prefers-reduced-motion`). `SelectorBusqueda` gana dos campos opcionales por opcion: `nivel` '
      + '(sangrado de cuatro niveles; la jerarquia se lee del orden, y al buscar se conservan los ancestros como '
      + 'contexto) y `cuenta` (a la derecha, tabular). Es una ADICION: sin los campos nuevos el HTML del '
      + 'selector es identico al de la 1.152.0, y `Tarjeta`, `TablaDatos`, `Chip` y `Avatar` no se tocan. '
      + 'Veinte tokens semanticos nuevos, todos sobre primitivos YA autorizados (ningun color nuevo en '
      + '`autorizados.lock.json`): trece `grafico-*`, dos `barra-*` y cinco `mapa-*`. El contrato de contraste '
      + 'pasa de 198 pares (158 bloqueantes, 79 por modo) a 242 pares (184 bloqueantes, 92 por modo), con 0 '
      + 'fallos. Un ajuste de color nacido de la medicion: en claro el foco del grafico es `ambar_700`, porque '
      + '`ambar_600` (el foco general) daba 2,86:1 sobre el panel. DIFERENCIAS CON EL MOCKUP aprobado, por la '
      + 'escala de tipografia que vigila `auditar-cascaron`: la cifra de la franja sale a 34 px, y en el grafico '
      + 'la cifra a 56 px y el titulo a 28/34 px, los pasos mas cercanos de la escala. FUERA: armar el tablero, '
      + 'los calculos (promedios, diferencias, redondeos del eje) y el formato de numeros, que son de la app.',
    tokens: {
      alta: [
        'grafico-fondo', 'grafico-texto', 'grafico-texto-tenue', 'grafico-linea', 'grafico-rejilla',
        'grafico-base', 'grafico-ref', 'grafico-guia', 'grafico-halo', 'grafico-punto0',
        'grafico-ventana-fondo', 'grafico-ventana-texto', 'grafico-foco',
        'barra-relleno', 'barra-pista',
        'mapa-1', 'mapa-2', 'mapa-3', 'mapa-4', 'mapa-5',
      ],
      baja: [],
    },
    rompe: [],
  },
  {
    v: '1.152.0', fecha: '2026-11-02',
    que: 'PanelPrivilegios (R168, SPEC 06) publicado con el numero 1.152.0: mismo codigo que la 1.151.0',
    porque:
      'NO HAY NINGUN CAMBIO DE CODIGO NI DE COMPORTAMIENTO respecto a la 1.151.0. Esa version ya estaba '
      + 'publicada con este mismo PanelPrivilegios —`plegable`, `resumen`, `icono` por columna y por fila, '
      + '`posicionIconoFila`— y su etiqueta y su publicacion no se tocan: un `npm install` de la 1.151.0 tiene '
      + 'que seguir funcionando. El responsable pidio que la SPEC 06 viaje como 1.152.0 («corresponde la 152»), '
      + 'y como una etiqueta no se mueve, se sube de version. Quien tenga la 1.151.0 no necesita pasar a la '
      + '1.152.0; quien parta de la 1.150.0 puede ir directo a la 1.152.0. El detalle de lo que trae la pieza '
      + 'esta en la entrada de la 1.151.0, justo debajo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.151.0', fecha: '2026-11-02',
    que: 'PanelPrivilegios: modulos plegables en matriz y lista, titulo sin privilegios, resumen limpio e icono por columna (R168)',
    porque:
      'LO PIDIO EL EQUIPO (R168, que absorbe a R167): una pantalla de privilegios sigue la estructura del '
      + 'menu, con titulos que todavia no tienen opciones debajo. La matriz no plegaba —`abiertos` no hacia '
      + 'nada con `presentacion="matriz"`— y un modulo vacio salia con el titulo dos veces y seis celdas '
      + '«Sin declarar», o con «sin permisos» y «0 de 0» en la lista, que dicen algo falso. Tres props '
      + 'opcionales y un campo: `plegable` (la banda es el control, en matriz y lista, sale tambien con un '
      + 'solo modulo; todo empieza cerrado; las filas plegadas llevan `hidden`), `resumen="ninguno"` (la banda '
      + 'no resume nada, ni chips ni «n de n») e `icono` en cada columna (encabezado '
      + 'blanco, y el cursor o el foco sobre un interruptor ilumina su columna y su fila). Con `plegable` un '
      + 'modulo sin privilegios es solo un titulo, sin linea explicativa, y cada modulo lleva su propia cabecera de columnas encima de sus filas. Una fila admite `icono` a un lado u otro de su nombre (`posicionIconoFila`). Es una ADICION: sin ninguna prop '
      + 'nueva el marcado es identico (regla 38). No se anade ningun color ni token: la banda baja al '
      + 'escalon siguiente de sus grises. FUERA: iconos nuevos —«Dar alta» y «Desactivar» no tienen uno '
      + 'obvio en el juego—, plegar por omision y la pantalla del equipo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.150.0', fecha: '2026-11-01',
    que: 'RangoFecha: la prop opcional fechaMaxima, el ultimo dia elegible (R166)',
    porque:
      'LO PIDIO EL EQUIPO (R166): las consultas sobre hechos ya ocurridos no tienen respuesta para el '
      + 'futuro, y un dia futuro con horario y sin marcas sale como falta, que es una afirmacion falsa. '
      + 'El calendario IMPIDE elegirlos en vez de avisar despues: los posteriores salen apagados '
      + '(`aria-disabled`) en «Desde» y en «Hasta», y la propia maxima se elige, de modo que inicio y '
      + 'final pueden ser los dos hoy. Acepta cadena ISO o `Date`. Se combina con `maxDias`: valen los '
      + 'dos y el techo de «Hasta» es el menor. Los periodos que terminan despues de la maxima no se '
      + 'pintan —con la maxima en hoy casi desaparecen los cuatro de omision y la app pasa los suyos '
      + 'con `atajosDeDias`—. Un rango que llega ya puesto con fecha posterior se AVISA y no se '
      + 'reescribe. «Mes siguiente» se apaga (`aria-disabled`, no `disabled`) en el ultimo mes permitido '
      + 'y el teclado no sale de el. `deIso` no valida —`2026-02-31` pasaba a ser el 3 de marzo—, asi '
      + 'que el argumento tiene su propio validador. Es una ADICION: sin la prop nada cambia. '
      + 'FUERA: `fechaMinima`, que el componente conozca «hoy», y la pantalla del equipo; el componente '
      + 'impide ELEGIR, no que el producto consulte un rango futuro por otro camino.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.149.0', fecha: '2026-11-01',
    que: 'Componente nuevo: CuadroEstado, un cuadrado de una letra con tono (R165)',
    porque:
      'LO PIDIO EL EQUIPO (R165): siete dias por trabajador, a 390 px, con P presente, T tardanza, '
      + 'I incompleto, F falta y un guion para el dia que no cuenta. Es un componente aparte y no una '
      + 'variante de `Chip`: el filete de la pildora es estructural y esta pensado para texto. '
      + 'Cinco tonos de significado con los mismos tokens que el chip, y un sexto, `ninguno`, que se '
      + 'distingue por la FORMA (borde punteado, sin relleno) y no por el gris. Tamano por ventana, '
      + 'movil primero: 30 px de base y 28 px desde 641 px. Entra un token, `sin-estado` '
      + '(gris_700 en claro, negro_100 en oscuro), medido contra los cinco fondos donde cae: minimo '
      + '6,06:1 en claro y 6,82:1 en oscuro; los pares pasan de 186 a 196. Sin colores nuevos. '
      + 'LA LETRA SOLA NO INFORMA EN UN TELEFONO: el contrato prohibe usarlo sin una leyenda visible '
      + 'en la misma pantalla, y el catalogo la lleva. Es una ADICION: nada existente cambia. '
      + 'FUERA: la fila apilada de `TablaDatos` (hoy no existe; el equipo la pide aparte) y la '
      + 'pantalla del equipo. SIN VERIFICAR EN NAVEGADOR cuando se escribio esta entrada: las medidas '
      + '(30x30 y 28x28, siete cuadros bajo 360 px, leyenda sin texto cortado) se miden aparte.',
    tokens: { alta: ['sin-estado'], baja: [] },
    rompe: [],
  },
  {
    v: '1.148.3', fecha: '2026-10-30',
    que: 'El detalle del bloque del Horario va en negrita, y detalleEnfasis={false} lo quita',
    porque:
      'LO PIDIO EL EQUIPO (R163). En un contrato hibrido, «Remoto» es lo unico que distingue '
      + 'un tramo sin reloj de uno presencial, y al acortarlo de «Remoto · no marca reloj» para '
      + 'que no ensanchara la rejilla pesaba lo mismo que la franja. Por omision el detalle '
      + 'pasa a 600; con `detalleEnfasis={false}` emite `hor-det-normal` y vuelve a 400. '
      + 'LA REGLA NO PUEDE IR EN `.hor-b span`: el rango es tambien un `span` y quedaria en '
      + 'negrita; va en `.hor-b span:not(.hor-rango)`, y el modificador gana por especificidad '
      + '(0,3,1 contra 0,2,1), no por orden, porque el extractor reordena. El titulo, el rango '
      + 'y el tamano del detalle no cambian. CAMBIA EL ASPECTO POR OMISION de todo consumidor '
      + 'que use `detalle`, y se declara: quien lo quiera como antes pone `detalleEnfasis={false}`. '
      + 'SIN VERIFICAR EN NAVEGADOR cuando se escribio esta entrada: el peso resuelto y el '
      + 'ancho de las siete columnas se miden aparte.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.148.2', fecha: '2026-09-24',
    que: 'El camino que la v1.148.0 publicaba como RECOMENDADO rompia la pantalla',
    porque:
      'LO REPORTO EL EQUIPO Y ES EL PEOR DEFECTO QUE HA TENIDO ESTE GANCHO, porque no rompia '
      + 'un caso raro: rompia EXACTAMENTE lo que esta version les dijo que usaran. '
      + '`TypeError: Cannot read properties of undefined (reading \'current\')` dentro de '
      + '`medir`, en el efecto de montaje, y solo con la forma sin argumento. '
      + 'Su diagnostico fue impecable y hay que decirlo: un A/B en el MISMO archivo, misma '
      + 'version, mismo navegador y misma sesion —`useCapacidadTablero()` con el `ref` de '
      + 'retorno cae; `useCapacidadTablero(caja)` con `RefObject` funciona, caja de 564x433—, '
      + 'probado ademas con y sin desestructurar por si el fallo era suyo, y con la cache '
      + 'descartada por el camino largo: contenedor reiniciado, recargas con parametro distinto '
      + 'y el paquete servido comprobado —trae `enganchar` y `observado`—. No era suyo. '
      + 'LA CAUSA: `const el = nodo.current ?? externa.current?.current ?? null`. Sin argumento '
      + '`caja` es `undefined`, asi que la BASE del encadenamiento opcional era `undefined`; '
      + 'con `RefObject` no lo era NUNCA. Es la unica lectura que difiere entre los dos '
      + 'caminos, y explica por si sola que uno caiga y el otro no. '
      + 'Y LA LECCION NO ES «ESE `?.` ESTABA MAL». Este paquete VIAJA SIN COMPILAR —decision '
      + 'del sistema, no descuido—, asi que quien transforma ese `?.` es la cadena de '
      + 'herramientas del consumidor. Lo que no se puede es jugarse el camino que uno mismo '
      + 'recomienda a que otro compile como uno supone. Se quitan TODOS los encadenamientos '
      + 'opcionales y las fusiones de nulos del gancho —se escriben con `if` y con `&&`, que '
      + 'no dependen de nadie— y el espejo del `RefObject` guarda `null` y nunca `undefined`, '
      + 'que es lo que quita el filo. Lo vigilan tres pruebas sobre el propio archivo. '
      + 'NO SE PUDO REPRODUCIR AQUI y se dice: en jsdom, con nuestra cadena, las seis formas '
      + 'montan sin tirar nada —se probo—. Por eso la prueba no mira el sintoma sino la causa: '
      + 'que no quede ninguna forma sintactica de la que dependa. Si tras esto sigue cayendo, '
      + 'el diagnostico estaba incompleto y hay que volver con su traza.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.148.1', fecha: '2026-09-24',
    que: 'La guia de actualizacion avisa de la caché de npm, que sirvio la version vieja',
    porque:
      'PASO EL MISMO DIA DE PUBLICAR LA v1.148.0: `npm install` con la etiqueta nueva y llego la '
      + 'ANTERIOR. La guia cubria la cache del servidor de desarrollo —el §1bis, que nacio de un '
      + 'reporte en falso del 2026-09-13— y no cubria la de npm, que es ANTES y es otra cosa: '
      + 'alli el paquete esta bien en el disco y el navegador recibe lo viejo; aqui el paquete '
      + 'QUE HAY EN EL DISCO no es el que pide la etiqueta. '
      + 'La razon es que una dependencia de GitHub se fija POR COMMIT y no por etiqueta: '
      + '`package-lock.json` guarda el commit que se resolvio la primera vez y, mientras esa '
      + 'entrada siga ahi, npm no vuelve a preguntarle al remoto. La etiqueta que el equipo '
      + 'escribe no es lo que npm mira. '
      + 'Entra el §1ante con los comandos y, sobre todo, con LA COMPROBACION, que es lo que de '
      + 'verdad garantiza: `require(\'sistema-diseno-ae/package.json\').version` responde por el '
      + 'DISCO y `--mmi-version`/`--mmi-componentes` responden por LO SERVIDO. Si la primera '
      + 'acierta y las otras no, es el servidor; si la primera ya falla, es npm. Dos preguntas '
      + 'distintas, y hasta hoy la guia solo ensenaba a hacer la segunda. '
      + 'LO QUE NO SE PUDO PROBAR SE DICE: los comandos no se ejecutaron contra el repositorio '
      + 'desde esta maquina —el contenedor no tiene `git` ni credenciales—, asi que quien '
      + 'garantiza el resultado es el paso de comprobacion y no la receta. Lo que SI esta '
      + 'verificado de punta a punta es la etiqueta: `v1.148.0` en el remoto apunta al commit '
      + '`4ddb33f`, el mismo de `main`, y ahi `package.json`, `--mmi-version` y '
      + '`--mmi-componentes` dicen 1.148.0. La entrega estaba bien. '
      + 'Y LA GUIA TENIA DOS SECCIONES «1bis», una de ellas citada por el historial de la '
      + 'v1.109.0: un indice que repite un numero manda al lector al sitio equivocado. La '
      + 'segunda pasa a «1quater».',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.148.0', fecha: '2026-09-24',
    que: 'El gancho que mide la caja deja de depender de que la caja ya exista: R162',
    porque:
      'LO ENCONTRO EL EQUIPO, NO LOS CANDADOS. `useCapacidadTablero` recibia un `RefObject` y lo '
      + 'miraba UNA VEZ, dentro del efecto: `const el = caja.current; if (!el) return;`. Cuando la '
      + 'caja se monta detras de una condicion —un cargador, una consulta, un `Suspense`—, en ese '
      + 'instante `caja.current` es null, el efecto se rinde y el observador NO SE SUSCRIBE NUNCA. '
      + 'El tablero se queda con la capacidad de una caja de 0x0. SI volvia a medirse —en cada '
      + '`resize` de ventana—, y ese matiz es del equipo y hay que respetarlo: por eso el '
      + 'defecto se cura en escritorio con el gesto de ir a mirarlo y sobrevive entero en un '
      + 'telefono, donde no se redimensiona nunca. Lo que no ocurria era SUSCRIBIRSE. '
      + 'LA v1.147.0 LO ARREGLO A MEDIAS Y ESO ES LO QUE HAY QUE DECIR: aquella version hizo que '
      + '`medir` reintentara, pero dejo el `observe` detras del mismo guardia. Medir una vez mas no '
      + 'es suscribirse: sin observador, la caja podia cambiar de tamaño cuantas veces quisiera y '
      + 'nadie se enteraba. Media correccion se lee en verde igual que una entera. '
      + 'LA CAUSA DE FONDO ES DE ORDEN, NO DE CODIGO. Un `RefObject` solo tiene nodo DESPUES de '
      + 'pintar, asi que cualquier gancho que lo reciba tiene que adivinar cuando mirarlo, y esa '
      + 'adivinanza falla siempre en el mismo sitio: cuando el nodo llega tarde. La forma que no '
      + 'tiene que adivinar es la contraria: que el gancho DEVUELVA el `ref` y sea React quien lo '
      + 'llame, con el nodo en la mano, cada vez que cambia. Es lo que ahora devuelve '
      + '`useCapacidadTablero()`: `{ ...capacidad, ref }`. '
      + 'LA FIRMA VIEJA SIGUE FUNCIONANDO, y no por cortesia: quien ya pasa un `RefObject` no tiene '
      + 'por que enterarse de esto para dejar de estar roto. Para esa forma —y SOLO para ella— el '
      + 'gancho mantiene un `MutationObserver` sobre el documento MIENTRAS VIVE, no una sola vez, y '
      + 'en desarrollo avisa. Hace falta mirar el documento porque un `RefObject` no avisa cuando se '
      + 'llena. Se intento sustituirlo por «reconciliar despues de cada render» y el razonamiento '
      + 'parecia impecable y era falso: el efecto corre despues de cada render DEL COMPONENTE QUE '
      + 'LLAMA AL GANCHO, no del arbol, asi que con la caja montada por otro —un `Suspense`, un hijo '
      + '`memo`— nadie reconcilia nada. Medido: la caja existe, cero observadores, capacidad 1x1. Lo '
      + 'encontro una SEGUNDA auditoria despues de darlo por cerrado, y las pruebas no lo veian '
      + 'porque todas cambiaban el estado en el mismo componente del gancho: un fixture comodo es un '
      + 'fixture que miente. '
      + 'El catalogo pasa a usar el `ref` de retorno: lo que se enseña es lo que se recomienda. '
      + 'LA PRUEBA SE ATO AL INVARIANTE, NO AL NUMERO. En jsdom no hay maquetado y la capacidad sale '
      + 'siempre 1x1, asi que una prueba que mirara la cifra habria salido en verde con el defecto '
      + 'puesto. Se espia el observador y se pregunta lo unico que importa: ¿llego a observar ESE '
      + 'nodo? Con el codigo de la v1.147.0 devuelto a su sitio caen ONCE pruebas — medido, no '
      + 'estimado; esta entrada dijo «dos», luego «seis», y las dos eran cifras sin contar. Se deja escrito el recorrido en vez de borrarlo: es el mismo defecto que se le reporta al equipo, en pequeño, y la de «seis» viajo ya en un commit. '
      + 'Y LA PRIMERA VERSION DE ESTE ARREGLO TAMPOCO ESTABA BIEN. Salio en verde con 39 pruebas y una auditoria la tumbo por tres sitios: en `StrictMode` React vuelve a correr el efecto pero NO vuelve a llamar la retrollamada del `ref`, asi que anular el nodo en la limpieza dejaba sordo justo al camino recomendado —y el equipo usa modo estricto—; si la caja se desmontaba y volvia se seguia midiendo el nodo viejo, ya desprendido, que mide cero; y al pasar `medir` a leer solo el nodo propio se PERDIO el rescate por `resize` que la v1.147.0 si tenia, que es una regresion. Los tres son el mismo error: tratar el enganche como un SUCESO que ocurrio una vez en vez de como un ESTADO que hay que mantener. Ahora el gancho se reconcilia despues de cada render —una comparacion de referencias, sin maquetado forzado— y el vigilante del documento queda SOLO para la forma con `RefObject`, que es la unica que lo necesita. Y lo que devuelve se memoriza: envolver la capacidad para anadirle el `ref` hacia que cambiara de identidad en cada render, y eso dispara los efectos del consumidor que dependan de ella. '
      + 'Y MEDIR TODAS LAS PANTALLAS TRAJO CINCO DEFECTOS QUE NADIE BUSCABA. (1) `.sr-solo` es `position: absolute` con desplazamientos `auto` y padre estatico, asi que su bloque contenedor queda FUERA de los contenedores que desplazan y el recorte no le alcanza: medido, la pagina entera se desplazaba 554 px en horizontal a 1024 —scrollWidth 1579 contra 1024— por el texto que solo ve un lector. Ningun elemento «se salia»: todos estaban dentro de algo que recorta y el recorte no les llegaba. La hoja que viaja declara desplazamiento en QUINCE selectores; dos ya eran bloque contenedor —`.sel-lista` y `.app-lista`— y a los TRECE restantes se les anade `position: relative`: una linea cada uno y ningun cambio visual. Dos mas, solo del catalogo, van con ellos. Y una prueba barre la hoja entera regla a regla, para que no vuelva a entrar uno sin el. Se verifico que NO recorta el panel flotante de la lateral plegada: se sigue pintando 20 px mas alla del borde del carril, igual que antes. '
      + '(2) La demo de PADRE HOSTIL era marcado escrito a mano —seis celdas fijas en una caja fija—, asi que a 360 px la caja daba para 2x2 y las seis seguian ahi: la demostracion de la regla 16 incumplia la regla 16. Ahora monta el gancho. '
      + '(3) La barra del catalogo se salia 22 px a 768 porque envolvia solo bajo 700 px. Envuelve siempre: un umbral elegido a ojo acierta en el ancho en que se miro y falla en el siguiente. '
      + '(4) EL INDICE DE PARADA SE DESVIO 301 PX, Y LO CAUSO EL ARREGLO (1). Al hacer el carril '
      + 'bloque contenedor, el carril paso a ser el `offsetParent` de sus paradas, y la cuenta del '
      + 'indice restaba ademas el sitio del carril: lo que antes compensaba se volvio sesgo puro. '
      + 'Medido en el catalogo: 301 px sobre un paso de 543 —mas de MEDIA PAGINA—, asi que EN '
      + 'REPOSO en la pagina 1 la tira decia «Pantalla 2 de 4», dentro de un `aria-live` que lo '
      + 'anuncia. La regla 17(b) decia que `offsetLeft` «no se puede equivocar»; si puede, y ya no '
      + 'lo dice. Un arreglo puede abrir un defecto en otro sitio. '
      + '(5) EL AVISO DE CAJA CORTA CALLABA EN DIEZ PIXELES. Su umbral eran 114 —la celda— y la rejilla reserva 10 por arriba, asi que una fila pide 124. Lo encontro el propio catalogo con el flujo en vivo corriendo: caja de 121, fila de 124, 3 px fuera y el carril desplazandose en vertical —lo que el sistema promete que no pasa— en silencio. Un umbral que ignora la reserva que la propia cuenta descuenta miente justo en el margen donde hace falta. '
      + 'Y EL TABLERO CON LOS DATOS CAMBIANDO DEBAJO, que lo pidio el responsable. El sistema no trae socket.io —el transporte es del producto—; lo que garantiza es que la pieza no mienta cuando la lista se mueve. El catalogo monta un flujo simulado que completa el turno y vuelve a empezar, que es cuando la lista ENCOGE de 24 a 18 y el carril podria quedarse senalando una parada que ya no existe. Medido en vivo: las paradas bajan de 5 a 4 y la tira las sigue. Salieron tres cosas mas: la clave de celda tiene que ser el nombre y no el indice —con el indice la foto de una persona se queda puesta en otra—, el rotulo tiene que decir la hora REAL del ultimo dato y no una escrita a mano, y el reloj no puede retroceder.',

    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.147.0', fecha: '2026-09-23',
    que: 'Cuatro defectos que solo se ven midiendo, y dos declarados: la auditoria de 28 tamaños',
    porque:
      'UNA AUDITORIA EN NAVEGADOR midio el tablero a 28 tamaños, llegando a cada uno DESDE ARRIBA Y '
      + 'DESDE ABAJO, y se cazo a si misma antes que nada: su primera pasada dio valores no '
      + 'convergidos —llego a reportar 455 px de area util dentro de una caja de 412— y la descarto '
      + 'entera. Esa honestidad es la que hace utiles las otras cifras. '
      + 'LA MISMA CAJA DABA DOS TABLEROS DISTINTOS. A 768x500, llegando desde una caja mayor salia '
      + '7x3 en una pagina; llegando desde una menor, 7x2 en dos. Las dos estables. La causa es un '
      + 'lazo mas fino que el del R161: LA TIRA DE PUNTOS VIVE DENTRO DE LA COLUMNA QUE SE MIDE, asi '
      + 'que aparecer o no cambia el alto disponible → que decide la capacidad → que decide el '
      + 'numero de paginas → que decide si la tira aparece. Dos puntos fijos, y se cae en uno u otro '
      + 'segun de donde vengas. Los 54 px de diferencia eran exactamente esa tira. Ahora ocupa '
      + 'SIEMPRE y se esconde con `visibility`, nunca con `display`. '
      + 'EL INDICE DE PARADA SE DESFASABA POR EL HUECO DEL CARRIL. Se calculaba dividiendo '
      + '`scrollLeft` por el ancho, y el carril tiene `gap: 12px`: cada parada empieza en '
      + '`i*(ancho+hueco)`. El error se acumula — medido con 18 paradas, desde la SEXTA decia una de '
      + 'mas, y en la ultima decia «Pantalla 20 de 18» SIN ENCENDER NINGUN PUNTO. Es la condicion '
      + '(b) de la politica —«dice donde estas»— incumplida en las ultimas paradas. Ahora se busca '
      + 'la parada mas cercana por su `offsetLeft`, que no se puede equivocar. '
      + 'Y EL INDICE NO SE ACOTABA: al pasar de 18 paradas a 2, seguia diciendo «Pantalla 20 de 2» y '
      + 'sin ningun punto, dentro de un `aria-live` que ademas lo anuncia. '
      + 'LA BURBUJA DE LA PRIMERA FILA SE RECORTABA. Se apoya en el borde del disco y se empuja '
      + 'hacia fuera, asi que su borde superior queda 9,47 px por encima de la foto con el mayor que '
      + 'el sistema produce. En la primera fila eso cae FUERA del carril, y el carril no se puede '
      + 'desplazar hasta ahi porque su `scrollHeight` es igual a su `clientHeight`: se cortaba en '
      + 'plano. La auditoria midio 3,71 px a 412x915; la geometria da 3,70. Se reservan 10 px con el '
      + 'relleno de la rejilla, Y LA CUENTA LOS DESCUENTA: si una reserva y la otra no, la cuenta '
      + 'cree que cabe una fila mas de la que se puede pintar. '
      + 'DOS QUEDAN DECLARADOS Y SIN ARREGLAR, con su medicion. El hueco muerto cuando hay menos '
      + 'gente que capacidad —410,4 px, el 61 % de la rejilla a 1280x800— NO se arregla con '
      + '`auto-fit`, que era lo obvio: colapsa las pistas vacias y reparte todo entre las usadas, '
      + 'asi que dos filas sobre 800 px dan celdas de 400 con un avatar de 48 flotando en medio. Y '
      + 'un nombre compuesto de TRES raices pierde una linea sin rescate alcanzable sin puntero: los '
      + 'dos apellidos que el sistema probaba si caben, los de tres no. Las dos salidas cuestan '
      + 'densidad o treinta paradas de tabulador, y eso no es una decision de implementacion. '
      + 'Y LA RESERVA DE LA BURBUJA NO SE APLICABA, lo cazo el candado del empate el mismo dia que '
      + 'se escribio: «.tn-densa-llena» iba ANTES de «.tn-densa» en el archivo, empatan en '
      + 'especificidad, y la base pisaba su «padding-top». La regla estaba escrita y no hacia NADA '
      + '— el defecto que este repositorio persigue desde el candado de la declaracion muerta, esta '
      + 'vez entre dos clases distintas. Las variantes van ahora detras de su base.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La tira de paradas ocupa ahora tambien con una sola pantalla: son ~28 px de alto que antes no '
      + 'estaban, y a cambio la capacidad deja de depender de por donde vengas. Y la rejilla reserva '
      + '10 px arriba, que la cuenta descuenta: donde antes cabian justo N filas puede caber N-1.',
    ],
  },
  {
    v: '1.146.0', fecha: '2026-09-23',
    que: 'R161 · la pieza dependia de que su padre fuera flex, y se estaba validando en el unico sitio donde funciona',
    porque:
      'LO DIAGNOSTICO EL EQUIPO QUE LA USA, y el diagnostico era mejor que el nuestro. '
      + '`tbl-lleno` y `tbl-crece` declaraban solo `flex: 1 1 auto`, que NO HACE NADA si el padre no '
      + 'es un contenedor flex. Cuando la cadena se rompe, la caja mide su propio CONTENIDO y '
      + '`useCapacidadTablero` entra en un LAZO CIRCULAR: capacidad de una fila → se pinta una fila '
      + '→ el contenido sigue midiendo una fila. Estable, silencioso, y en pantalla un tablero de '
      + 'UNA SOLA FILA con el resto en blanco. '
      + 'REPRODUCIDO ANTES DE DARLO POR BUENO: en un padre de 420 px de alto SIN flex, la caja medía '
      + '139,3 y daba 7x1 en tres paginas; poniendole `display: flex; flex-direction: column` al '
      + 'padre, 416 y 7x3 en UNA. Ellos midieron 100 → 220,7 y 7x1 → 7x2 con otro contenedor: el '
      + 'mismo mecanismo. '
      + 'Y LO QUE DE VERDAD DUELE, que es lo que ellos escribieron: «su auditoria no puede encontrar '
      + 'esto midiendo el catalogo, porque el defecto solo aparece cuando el padre del `tbl-crece` '
      + 'no es flex». Tienen razon. En el catalogo el padre SIEMPRE es `tbl-marco`, que es flex, asi '
      + 'que TODAS las mediciones de las ultimas siete versiones —doce tamaños, tres auditorias en '
      + 'navegador— pasaron sin poder ver esto. LA PIEZA SE ESTABA VALIDANDO EN EL UNICO SITIO DONDE '
      + 'FUNCIONA. '
      + 'EL ARREGLO son dos declaraciones: `height: 100%`, que la salva cuando el padre no es flex '
      + 'pero SI tiene alto; y la base de flex a CERO en vez de `auto`, para que en un padre flex '
      + 'ese alto no entre en el reparto y encoja al encabezado y al pie. '
      + 'CUANDO NINGUN ANTEPASADO DA ALTO NO HAY ARREGLO POSIBLE EN CSS —una caja no puede saber el '
      + 'sitio disponible si nadie lo define—, asi que el gancho AVISA POR CONSOLA en desarrollo '
      + 'cuando la caja no da ni para una celda: el defecto pasa de silencioso a ruidoso, que es lo '
      + 'unico honesto que se puede hacer con lo que no tiene arreglo. '
      + 'Y LA LECCION GENERAL ENTRA COMO REGLA: una pieza que depende de su padre SE DEMUESTRA EN UN '
      + 'PADRE QUE NO COOPERA. El catalogo monta ahora el tablero DOS VECES —dentro de `tbl-marco`, '
      + 'que es el montaje recomendado, y dentro de un contenedor liso sin flex, que es como lo '
      + 'monta quien no leyo el contrato—. Demostrar una pieza solo donde funciona no es '
      + 'demostrarla, y esto vale para todo el sistema, no para el tablero. '
      + 'Su linea provisional, marcada y con fecha, es lo correcto: nadie tiene que dejar produccion '
      + 'con el tablero de una fila esperando cuatro versiones. Con esta ya se puede quitar.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA que rompa. `tbl-lleno` y `tbl-crece` pasan a funcionar donde antes no funcionaban; donde '
      + 'ya funcionaban se comportan igual —comprobado en el catalogo, misma capacidad antes y '
      + 'despues—. Quien tenga una linea provisional forzando flex en el padre la puede quitar.',
    ],
  },
  {
    v: '1.145.0', fecha: '2026-09-23',
    que: 'El contrato decia dos cosas que la hoja no entrega, y nace el candado que mira si lo que el contrato CITA es cierto',
    porque:
      'EL CONTRATO VIAJA EN EL PAQUETE: el consumidor lo lee para saber que le entregan. Dos '
      + 'auditorias encontraron el mismo dia DOS CITAS SUYAS QUE LA HOJA NO CUMPLE, y ninguna la '
      + 'veia un candado. '
      + 'LA PRIMERA: la regla 13 titulaba «`.avatar img` encuadra a `50% 30%`» cuando la hoja '
      + 'entregaba `50% 10%` — y el CUERPO de la propia regla decia 10 doce palabras mas abajo. La '
      + 'v1.144.0 bajo el valor y no toco el titular. `verificar-contrato` no podia verlo: comprueba '
      + 'que toda regla Obligatorio TENGA prueba, no que lo que dice sea cierto. Y la prueba de esa '
      + 'regla se habia aflojado A PROPOSITO en el valor —para poder afinarlo sin falsos rojos—, que '
      + 'es exactamente lo que dejo pasar el 30 %. '
      + 'LA SEGUNDA LA ENCONTRO LA PROPIA SONDA con la que se media si el candado era viable: una '
      + 'regla de RangoFecha afirmaba «declara su propio `line-height: 20px`: con sus 16 de relleno '
      + 'son los 36 px de un campo», y NINGUNO DE LOS DOS NUMEROS EXISTE — la hoja dice 18 de '
      + 'interlineado y 8 de relleno, y el alto lo cierra `min-height: var(--alto-control)`. Una '
      + 'cuenta redonda escrita sin comprobarla, que es como se cuelan. '
      + 'NACE `verificar-citas`: toda declaracion de CSS que el contrato cite entre comillas tiene '
      + 'que existir en la hoja que se entrega. Se mira una LISTA CERRADA de propiedades —tamaño, '
      + 'recorte y maquetacion, donde una cifra equivocada cambia lo que el consumidor construye— y '
      + 'no «toda cadena con dos puntos», porque el contrato esta lleno de prosa que se le parece. '
      + 'De 34 declaraciones citadas, 33 casan. La que no es la RETRACTACION de la segunda: el '
      + 'contrato repite el valor falso para contar que lo era, y sustituirlo borraria la '
      + 'correccion. Va en deuda declarada, por la misma regla que este repositorio ya tiene escrita '
      + 'para los hexadecimales probados y rechazados. '
      + 'Y SE SANEO `cuentaBurbuja`, que prometia tres caracteres y no los cumplia si alguien pasaba '
      + 'su propio tope: con 2,5 daba «2.5+» y con un tope no finito el corte se desactivaba entero. '
      + 'La prueba solo barria `n` y el prefijo. Ahora barre tambien el tope —diez valores, incluidos '
      + 'NaN, negativos y decimales— y caza hasta el arreglo a medias: se acoto a 999 pensando que '
      + 'sin prefijo cabia mas, y «999+» son CUATRO caracteres porque el signo del corte tambien '
      + 'ocupa.',
    tokens: { alta: [], baja: [] },
    rompe: ['NADA de codigo. Un candado mas, dos frases del contrato corregidas y `cuentaBurbuja` acotada a dos cifras.'],
  },
  {
    v: '1.144.0', fecha: '2026-09-23',
    que: 'La foto deja de cortar la cabeza DE VERDAD, y la burbuja deja de comerse la cara que viene a anotar',
    porque:
      'LAS DOS SE ARREGLARON EN LA v1.140.0 Y LAS DOS SEGUIAN MAL, y el responsable las volvio a ver '
      + 'en su telefono. Aqui se dijo entonces que el 30 % «lo reduce a la mitad y NO lo elimina»: '
      + 'era cierto y no bastaba. Reducir a la mitad un defecto que se ve es seguir teniendo un '
      + 'defecto que se ve. '
      + 'EL ENCUADRE PASA AL 10 %. Medido con la cabeza empezando al 5 % del alto y una caja de 48: '
      + 'al 50 % corta 4,8 px en un 3:4, 8,4 en un 2:3 y 14,4 en una vertical de movil; al 30 %, '
      + '1,6 · 3,6 · 6,9; AL 10 % NO CORTA EN NINGUNA DE LAS TRES. Y bajar no tiene coste: en una '
      + 'foto cuadrada o apaisada no hay recorte vertical que repartir, asi que este valor SOLO '
      + 'ACTUA DONDE HAY UN PROBLEMA. La prueba dejo de fijar el numero —lo fijaba en 30 y por eso '
      + 'bajarlo la ponia en rojo por el motivo equivocado— y ahora REHACE LA CUENTA: si alguien '
      + 'sube el porcentaje hasta que corte, cae. '
      + 'Y LA BURBUJA CRECE CON SU CONTENIDO, que es lo que no se habia visto. Con «+120» medía '
      + '32,4 px sobre un avatar de 48 —el 67 %— y tapaba la cara que viene a anotar. El responsable '
      + 'lo dijo exacto: «el espacio que tiene es muy poco y los numeros son mas extensos». El '
      + 'numero llega ahora ACORTADO A TRES CARACTERES con `cuentaBurbuja`, que publica el sistema '
      + 'por lo de siempre —si cada pantalla elige su tope, el mismo tablero muestra 99+ en una y '
      + '120 en la de al lado—. (Este asiento decia aqui que la hoja ponia «un tope de 26 px como '
      + 'red», y se contradecia a si mismo doce lineas mas abajo: ese tope se puso y SE QUITO en la '
      + 'misma version, porque un tope de ancho es un circulo fijo dentro del cual meter el numero, '
      + 'que es lo contrario de lo que se pedia. No hay tope. Lo cazo una auditoria.) '
      + 'NO RECORTA EL DATO, LO RESUME: el valor exacto vive en el texto accesible de la celda, que '
      + 'el contrato ya exige. '
      + 'Y AL COLOCARLA SALIO LO QUE DE VERDAD LA HACIA ESTORBAR, que no era el tamaño: LA POSICION. '
      + 'Estaba en «top: 1px; right: 1px», la esquina de la CAJA — y el avatar es un circulo '
      + 'INSCRITO en esa caja, asi que el CENTRO de la burbuja caía DENTRO del disco: a 14,1 px del '
      + 'centro contra 24 de radio. Por eso se comia la foto por mucho que se encogiera. Ahora va al '
      + 'punto de 45 grados del borde —el 14,64 %, que es donde el circulo cruza la diagonal— y se '
      + 'empuja un 25 % mas por esa misma diagonal: el solape queda en 0,15 de su diametro, '
      + 'PROPORCIONAL, asi que toca sin morder lleve el numero que lleve. Medido: 2,3 px con «1», '
      + '3,2 con «+26» y 4,1 con «+120», y nada se sale del contenedor. '
      + 'Y SE QUITO EL TOPE DE ANCHO que se habia puesto un momento antes, porque era justo lo '
      + 'contrario de lo que toca: un circulo fijo dentro del cual meter el numero. El responsable '
      + 'lo dijo asi: «la burbuja debe depender del contenido del texto y sobre ese contenido '
      + 'dibujar el circulo, y no al reves». El ancho sale del CONTENIDO y «aspect-ratio: 1» lo '
      + 'copia al alto — el circulo se dibuja ALREDEDOR del texto. Medido: 16 px con «1», 22 con '
      + '«+26», 28 con «+120». El «min-width» se queda porque es un SUELO para que una sola cifra no '
      + 'salga diminuta, no un techo. Y que crezca ya no molesta, porque vive FUERA del disco.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Cambia lo que se VE sin cambiar ninguna API: las fotos se encuadran mas arriba y las burbujas '
      + 'con numeros de mas de dos cifras pasan a decir «+99» o «99+». Quien quiera el numero exacto '
      + 'lo tiene en el texto accesible de la celda.',
    ],
  },
  {
    v: '1.143.0', fecha: '2026-09-23',
    que: 'El tablero medía la caja equivocada y se quedaba clavado en TRES tarjetas con la pantalla entera vacía debajo',
    porque:
      'LO VIO EL RESPONSABLE EN SU TELEFONO: tres tarjetas arriba, el resto del contenedor en '
      + 'blanco, y OCHO puntos de pagina debajo. La capacidad decia 3 —tres columnas por UNA fila— '
      + 'en una caja de mas de mil pixeles de alto. '
      + 'LA CAUSA ES UN PUNTO FIJO EN EL SITIO EQUIVOCADO, y es el tipo de defecto que se '
      + 'autoconfirma: el gancho medía el CARRIL con `getBoundingClientRect`, y el carril es '
      + '`height: 100%`. Cuando su padre no tiene alto definido, ese 100 % resuelve al alto del '
      + 'CONTENIDO. Entonces: capacidad de una fila → se pintan tres personas → el contenido sigue '
      + 'midiendo una fila → la capacidad sigue siendo una. Estable, y estable en el peor sitio. '
      + 'SE MIDE `tbl-lleno`, QUE NO PUEDE CAER EN ESO porque lleva `overflow: hidden`: su tamaño '
      + 'nunca lo decide lo que hay dentro. Y se mide su CAJA DE CONTENIDO —restando el relleno a '
      + 'mano, porque `clientWidth` lo incluye y la rejilla vive dentro de el—, que es lo que en la '
      + 'v1.139.0 obligo a mover la referencia al carril para no cortar la ultima fila. Las dos '
      + 'cosas se arreglan a la vez y ninguna obliga a la otra. '
      + 'MEDIDO DESPUES: 360x760 da 12+6 donde daba 3; 390x844 da 15+3; 768x500 da 14+4; y en una '
      + 'caja de 252 de ancho, 2x2 por pantalla sin un hueco muerto. En ninguna hay desplazamiento '
      + 'vertical ni celda cortada. '
      + 'El contrato dice ahora DONDE va la referencia, y hay prueba que lo vigila: devolverla al '
      + 'carril la pone en rojo.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA de API, pero quien ya monte el tablero tiene que poner la referencia de '
      + '`useCapacidadTablero` en el `tbl-lleno` y no en el carril. Si la tiene en el carril, esta '
      + 'viendo el defecto: tres tarjetas y el resto vacio.',
    ],
  },
  {
    v: '1.142.0', fecha: '2026-09-23',
    que: 'El ultimo defecto del tablero: el suelo de fila cabe por fin lo que la celda puede producir',
    porque:
      'QUEDABA UNO DECLARADO Y SIN ARREGLAR, y el responsable pidio arreglarlo todo. El suelo de '
      + 'fila estaba en 100 px —lo que mide la celda con todo a una linea— y una auditoria en '
      + 'navegador reprodujo lo que eso hace: con un apellido de dos lineas el contenido pide 113, '
      + 'la fila se queda en 100 y los hijos de flex SE ENCOGEN. Medido: `.tbl-ape` pintado a 13,02 '
      + 'px donde pide 27,5 — UNA LINEA ENTERA DESAPARECIDA, y `scrollHeight` NO LO DENUNCIA. Un '
      + 'recorte que ni siquiera se ve como recorte, sin rescate alcanzable sin puntero. '
      + 'EL SUELO SON 114: 48 de foto + 10 de separacion + UNA linea de nombre + DOS de apellido + '
      + 'una de hora. Y EL NOMBRE VA A UNA SOLA LINEA en este modo, que es lo que hace el peor caso '
      + 'determinista — sin eso la celda llega a 126,75 y el suelo vuelve a mentir. No es un recorte '
      + 'disfrazado: ese hueco recibe el nombre CORTO, y el completo vive en el `sr-solo` que el '
      + 'contrato ya exige. Una celda que puede crecer un 27 % rompe la cuenta que el sistema '
      + 'publica, y una rejilla de capacidad calculada necesita un alto determinista. '
      + 'CUESTA DENSIDAD Y SE DICE, con las cifras: en un telefono de 360 se pasa de 12 personas por '
      + 'pantalla a 9, y en un panel estrecho de 16 a 12. En un telefono de 390, en una tablet '
      + 'apaisada y en un escritorio no cuesta NADA. Se midieron tambien los 128 px que cubririan el '
      + 'nombre a dos lineas y se descartaron: bajaban el escritorio de 40 personas a 30, un cuarto '
      + 'de la pantalla, para cubrir un caso que el nombre CORTO no produce. '
      + 'Con esto el tablero no tiene ningun defecto conocido abierto.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Cambia la densidad del tablero que LLENA el area en pantallas estrechas: donde antes entraban '
      + '12 personas ahora entran 9. No es una regresion: es lo que costaba no perder un apellido '
      + 'sin avisar. `tn-densa` a secas no cambia.',
    ],
  },
  {
    v: '1.141.0', fecha: '2026-09-23',
    que: 'El candado que faltaba: un defecto que vuelve TRES veces no es un descuido, es un candado que falta',
    porque:
      'TERCERA VEZ QUE SE ABRE EL MISMO AGUJERO, y esta vez se cierra con un candado en vez de a '
      + 'mano. Una clase que VIAJA en el paquete y que el catalogo pinta SOLO desde el guion '
      + '`data-vivo` no la compara NADIE: `verificar-empate`, `verificar-omision` y '
      + '`verificar-elemento` CORTAN el documento en ese guion, y `verificar-promesa` lee una lista '
      + 'CASOS escrita A MANO. Sale en la hoja de todos los productos sin que ningun candado haya '
      + 'comprobado nunca que se entrega igual que se enseña. '
      + 'Paso en la v1.133.0 —el carril entero, tres tonos de burbuja, dos de superficie—, se arreglo '
      + 'a mano en la v1.134.0. Volvio a pasar en la v1.136.0 —`tbl-marco` y `tbl-crece`—, se arreglo '
      + 'a mano en la v1.137.0. Y volvio en la v1.139.0 con `tbl-lleno`, `tn-densa-llena` y '
      + '`car-pagina`. Las tres veces lo encontro una auditoria CON TODOS LOS CANDADOS EN VERDE. '
      + 'Y EL DIA QUE NACIO ENCONTRO ALGO PEOR QUE LO QUE VENIA A BUSCAR: la CELDA del tablero '
      + '—`tbl-persona`, `tbl-nom`, `tbl-ape`, `tbl-hora`— y la propia `tn-densa` llevaban ciegas '
      + 'DESDE QUE NACIERON. El arreglo de la v1.134.0 añadio marcado estatico para la superficie, la '
      + 'burbuja, el carril y el avatar, y se dejo justo lo que va DENTRO. Ocho versiones entregando '
      + 'la pieza central del tablero sin que nadie comparara las dos hojas sobre ella. Comprobado '
      + 'rompiendolo: sacar la celda de la hoja que viaja da 378 diferencias donde antes daba verde. '
      + 'El candado se escribio estrecho a proposito —solo mira lo que el guion pinta, que es el '
      + 'punto ciego exacto— en vez de barrer las 793 clases del paquete: una lista de excepciones de '
      + 'doscientas lineas no se lee, se ignora, y eso ya esta escrito en este repositorio. '
      + 'Y TRES AUDITORIAS EN PARALELO ENCONTRARON SIETE DEFECTOS MAS EN LA PIEZA RECIEN PUBLICADA, '
      + 'todos en codigo escrito ese mismo dia. EL PEOR: `capacidadDeRejilla` elegia el hueco con el '
      + 'ancho de la CAJA y la hoja lo sube con un `@media` que mide la VENTANA, asi que con ventana '
      + 'ancha y caja estrecha la cuenta usaba 8 donde la hoja usa 12 y se pasaba de UNA COLUMNA. '
      + 'Reproducido en navegador a 432x654: el carril se desplazaba 233 px en VERTICAL —lo que esta '
      + 'version vino a eliminar—, siete celdas sobresalian y CUATRO quedaban enteras fuera. 112 '
      + 'anchos de caja afectados, y entre ellos el 753 que el registro cita como medido. '
      + '`enPaginas` PODIA PERDER A TODO EL MUNDO: `Math.max(1, NaN)` es NaN, `NaN < 1` es false, el '
      + 'bucle se cortaba al primer paso y devolvia una pagina vacia con la lista entera '
      + 'desaparecida Y SIN ERROR. El gancho NO TENIA NI UNA PRUEBA pese a que la regla 12 lo '
      + 'promete, y se salia con `if (!el) return` sin volver a intentarlo nunca: quien montara el '
      + 'carril de forma condicional se quedaba en 1x1 de por vida. LA PARADA EN CURSO estaba fijada '
      + 'a la primera —«Pantalla 1 de 6» despues de deslizar hasta el final—, asi que de las tres '
      + 'condiciones de la regla 7 la (b) entregaba la mitad. LA BURBUJA se anclaba al borde de la '
      + 'CELDA y no al de la foto: hasta 12,7 px de aire, flotando. Y `.tbl-hora` no declaraba '
      + 'interlineado, heredaba 1,45 y la celda medía 101,45 con el suelo en 100. '
      + 'Queda UNO declarado y sin arreglar, con su medicion: un apellido de dos lineas se recorta '
      + 'en silencio cuando su fila cae justo en el suelo. Las dos salidas cuestan densidad o '
      + 'contradicen el tope de dos lineas, y esa no es una decision de implementacion.',
    tokens: { alta: [], baja: [] },
    rompe: ['NADA. Marcado nuevo en el catalogo, cuatro casos nuevos en un candado y un candado mas.'],
  },
  {
    v: '1.140.0', fecha: '2026-09-23',
    que: 'R160 · el numero de la burbuja se lee, y la foto del avatar deja de cortar la cabeza',
    porque:
      'DOS DEFECTOS VISTOS EN LA MISMA PANTALLA POR EL RESPONSABLE, y los dos llevaban ahi desde '
      + 'que la pieza nacio. '
      + 'LA BURBUJA HEREDABA `line-height: 0`. Lo declara `.tbl-foto` para matar el hueco de linea '
      + 'del avatar, y la burbuja se lo comia: su caja de texto medía CERO de alto, asi que '
      + '`place-items: center` centraba una linea vacia y el numero quedaba descolocado dentro del '
      + 'circulo. Medido antes del arreglo: `line-height: 0px` en el `.badge`. Con una cifra casi no '
      + 'se nota; con dos —«+26», «+91»— si, y asi se reporto. Ahora lo declara ELLA, porque la '
      + 'burbuja se pone sobre CUALQUIER contenedor posicionado y no puede depender de lo que ese '
      + 'contenedor le herede. Y gana anillo del color de la tarjeta: un circulo rojo sobre una '
      + 'fotografia con pelo oscuro detras se confunde con el borde, y es el mismo recurso que ya '
      + 'usa el anillo de estado. '
      + 'Y LA FOTO SE RECORTABA POR EL CENTRO, QUE ES DONDE NO ESTA LA CARA. `object-fit: cover` '
      + 'recorta, y con el punto por omision una foto vertical de carnet pierde la parte de ARRIBA: '
      + 'se corta la cabeza y sobra pecho. Se vio en la PRIMERA FILA de un tablero, que es donde se '
      + 'mira primero. Pasa a `50% 30%`, que es donde cae la cara en un retrato de medio cuerpo. '
      + 'MEDIDO, Y SE DICE ENTERO: lo reduce a la mitad y NO lo elimina. En un carnet 3:4 el centro '
      + 'corta 5,4 px de cabeza y el 30 % corta 2,2; en una vertical de movil, 15,2 contra 7,8. '
      + 'Ninguna cifra sirve para todas las proporciones —para no cortar nunca en un 3:4 haria falta '
      + 'el 16 %, y en una vertical de movil el 9 %, y con eso una foto ya ajustada pierde la '
      + 'barbilla—. EL ARREGLO DE RAIZ NO ES ESTE: es recortar AL SUBIR con `CargaImagen '
      + 'formato="foto"`, que ya existe y recorta 1:1. Lo que llega sin pasar por ahi se encuadra lo '
      + 'mejor que se puede, y eso es lo que hace esta regla.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Cambia lo que se VE sin cambiar ninguna API: las burbujas centran bien su numero y llevan un '
      + 'anillo claro alrededor, y las fotos de los avatares se encuadran mas arriba. Las dos son '
      + 'correcciones de defectos reportados, no preferencias.',
    ],
  },
  {
    v: '1.139.0', fecha: '2026-09-23',
    que: 'R159 · el tablero llena el area PRIMERO, y solo despues se desliza — y la capacidad la calcula el sistema',
    porque:
      'LO CORTO EL RESPONSABLE MIRANDO UNA TABLET: «si se ocupa todo el espacio y no queda mas, '
      + 'recien se hace scroll horizontal». Y no es una preferencia: un tablero que deja media '
      + 'pantalla en blanco y aun asi obliga a deslizar convierte la PAGINACION POR GESTO en '
      + 'DESBORDAMIENTO CON OTRO NOMBRE — la distincion que el R157 establecio dos versiones antes y '
      + 'que este defecto rompia en silencio. Se veia en la captura: tres filas de gente y medio '
      + 'alto de blanco debajo, con el carril pidiendo que deslizaras. '
      + 'ENTRAN TRES CLASES Y CADA UNA HACE UNA COSA: `tbl-lleno` —el cuerpo llena y NO se desplaza '
      + 'en vertical—, `tn-densa-llena` —la rejilla reparte FILAS ademas de columnas, asi que las '
      + 'celdas se estiran hasta llenar— y `car-pagina` —cada parada ocupa el alto completo—. '
      + 'Y NO HAY DESPLAZAMIENTO VERTICAL A PROPOSITO. Lo pidio asi —«elimina el scroll vertical '
      + 'para en-vivo»— y el motivo lo sostiene: con los dos gestos en la misma superficie, en un '
      + 'telefono se intenta pasar de pagina y la rejilla baja. Lo que no cabe va a la SIGUIENTE '
      + 'PANTALLA, no mas abajo. '
      + 'Y LA CAPACIDAD LA CALCULA EL SISTEMA, que es la parte que hace que esto sea una pieza y no '
      + 'un truco. `capacidadDeRejilla` y `useCapacidadTablero` se publican porque el sistema declara '
      + 'el suelo de la celda y el hueco de la rejilla: si cada pantalla los mide por su cuenta, la '
      + 'misma rejilla acaba con tres respuestas. Es el mismo argumento con el que el relieve salio a '
      + 'un token, y lo pidio el equipo con esas palabras: LA PIEZA, NO EL VALOR. '
      + 'SE PUBLICA EL GANCHO Y NO SOLO LA CUENTA. Publicar la mitad dejaba a cada producto '
      + 'escribiendo su `ResizeObserver`, que es EXACTAMENTE el `useEffect` que ellos retiraron de su '
      + 'pantalla por ser «codigo del producto decidiendo maquetacion». Mide con TRES fuentes '
      + '—observador de caja, `resize` de ventana y `visualViewport`— porque ninguna sola las cubre: '
      + 'el observador coge la caja sin que la ventana cambie, y el evento coge el giro del telefono '
      + 'y sigue funcionando donde el observador no existe. Con la caja sin medir devuelve 1x1 y '
      + 'NUNCA 0: un cero hace dividir por cero a quien trocee la lista. '
      + 'NO SE USA `grid-auto-flow: column`, que habria sido UNA LINEA y resolvia el desbordamiento '
      + 'solo: cambia el orden de lectura a columnas, el segundo cae DEBAJO del primero y no a su '
      + 'lado, y en una lista ordenada por hora eso es ilegible. Lo aviso el equipo que la usa. El '
      + 'orden se lee por filas, asi que las paginas son bloques de verdad y alguien tiene que '
      + 'decidir cuantos caben — y ese alguien es el sistema. '
      + 'Y SE MIDE EL CARRIL, NO LA SUPERFICIE DE FUERA. La primera version media la caja exterior y '
      + 'la cuenta salia para 566x156 cuando la rejilla vivia en 541x131: la ultima fila quedaba '
      + 'CORTADA. La superficie le quita su relleno y su borde —26 px medidos—, asi que se mide donde '
      + 'la rejilla vive de verdad. '
      + 'MEDIDO EN CUATRO AREAS: 541x131 da 4 paginas de 5+5+5+3; 293x477 —un telefono— da 2 de '
      + '12+6; 753x391 y 1133x591 dan UNA sola de 18. En las cuatro, nada cortado y CERO '
      + 'desplazamiento vertical.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA. `tbl-lleno`, `tn-densa-llena` y `car-pagina` son clases NUEVAS, y `tn-densa` sola se '
      + 'comporta igual que antes. Quien quiera el tablero que llena la pantalla compone las tres; '
      + 'quien no, no toca nada.',
    ],
  },
  {
    v: '1.138.0', fecha: '2026-09-23',
    que: 'R158 · el encabezado vuelve a ser UNA fila, y el sistema publica por fin el padre que «tbl-marco» necesitaba',
    porque:
      'R158.1 · EL ENCABEZADO SE PARTIA EN DOS FILAS, y de las dos declaraciones que lo hacian, UNA '
      + 'NO SE APLICABA NUNCA. `.top` llevaba `flex-wrap: wrap; height: auto` bajo 640 px; la regla '
      + 'base `.top{…height: 64px}` va DESPUES en el archivo, empata en especificidad y gana por '
      + 'orden. Asi que la barra envolvia y seguia midiendo 64 px: la segunda fila quedaba CATORCE '
      + 'PIXELES FUERA. Y el `wrap` sobraba: medido en la pantalla del producto a 333 px, los hijos '
      + 'ocupan 302 px contra 301,3 de sitio — ENVOLVIA POR SIETE DECIMAS. Sin envolver, y con '
      + '`min-width: 0` donde toca —en la regla BASE de `.top-acciones`, no dentro de una consulta de '
      + 'ancho: un hijo de flex no encoge salvo que se le diga, y eso vale a cualquier ancho—, la '
      + 'barra cabe en una fila y el selector de sede queda en 111,3 px sin cortarse. Verificado '
      + 'sobre la pantalla que lo reporto. '
      + 'SU SEGUNDO PUNTO NO SE SOSTIENE Y SE LES DICE: no existe ningun `@media` que oculte '
      + '`.top-plegar`. Lo que hay es `.app-marco .top-plegar`, que lo oculta solo cuando la barra '
      + 'inferior sustituye al lateral, y eso es coherente. Lo que si es cierto es lo que les hizo '
      + 'pensar eso — las reglas base van DESPUES de los `@media` en este archivo. '
      + 'R158.2 · TENIAN RAZON, Y ERA UN DEFECTO NUESTRO. El sistema publico `tbl-marco` diciendo «el '
      + 'alto lo pone el padre» y NO PUBLICO NINGUN PADRE QUE LO DIERA: `.app` solo declara '
      + '`min-height`, asi que un `height: 100%` dentro no resuelve y el tablero degrada a bloque '
      + 'normal. La consecuencia no es estetica: sin cuerpo que se desplace por dentro, el rotulo que '
      + 'sostiene el color se va de pantalla al deslizar, y eso ROMPE LA REGLA 2 que escribimos '
      + 'nosotros. Entra `MarcoApp altoCompleto` → `.app-alto{ height: 100dvh }` con `100vh` de '
      + 'respaldo, y anulando el `min-height` de toda la cadena. `dvh` y no `vh` porque en un '
      + 'telefono la barra del navegador aparece y desaparece. VA COMO OPCION Y NO POR OMISION: '
      + 'cambia el modelo de desplazamiento de toda la aplicacion, e imponerlo romperia cualquier '
      + 'pantalla larga que hoy funciona. '
      + 'Y HICIERON BIEN RETIRANDO SU PARCHE. Tenian un gancho que medía la barra y funcionaba, y lo '
      + 'quitaron porque «es codigo del producto decidiendo maquetacion». Es el mismo argumento con '
      + 'el que el relieve salio a un token, y prefirieron la pantalla con el defecto DECLARADO a la '
      + 'pantalla parcheada. Pidieron la pieza y no el valor. '
      + 'Y BUSCANDO ESTO NACIO EL CANDADO VEINTIDOS, QUE CAZO TRES DEFECTOS QUE NADIE BUSCABA. '
      + '`verificar-muerta` mira una cosa que ninguno miraba: una declaracion dentro de un `@media` '
      + 'que una regla POSTERIOR con el mismo selector mata por orden. No es una regla que falte ni '
      + 'una que sobre: es una que esta escrita, que se lee como intencion, y que no se aplica jamas '
      + '— y ademas TAPA el defecto, porque quien lea la hoja concluye lo contrario de lo que pasa. '
      + 'El dia que nacio saco tres: el `height: auto` del encabezado, los dos `min-width: 0` de '
      + '`.top-filtros .campo` —por eso el campo no podia encoger— y, el peor, EL MOVIMIENTO '
      + 'REDUCIDO DE `.av` ROTO EN TODOS LOS PRODUCTOS. El extractor izaba esa regla al principio del '
      + 'archivo porque su condicion buscaba `--dur-` sin distinguir un USO de una DECLARACION, y '
      + '`.av` usa `var(--dur-rapida)`. En el catalogo funcionaba; en el paquete, no. Un `--dur-x:` '
      + 'con dos puntos es una declaracion; `var(--dur-x)` es un uso.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA de API. `altoCompleto` es opcional y por omision la aplicacion se comporta igual que '
      + 'antes. Lo que SI cambia de aspecto es el encabezado bajo 640 px: deja de partirse en dos '
      + 'filas, que es el defecto reportado. Y en cualquier producto, el movimiento reducido de los '
      + 'avisos pasa a funcionar de verdad — antes no se aplicaba.',
    ],
  },
  {
    v: '1.137.0', fecha: '2026-09-22',
    que: 'El agujero de la v1.133.0, reabierto y cerrado otra vez — y lo que se INVITA A COPIAR deja de contradecir al contrato',
    porque:
      'LA MISMA AUDITORIA, EL MISMO AGUJERO, DOS VERSIONES DESPUES. `tbl-marco` y `tbl-crece` '
      + 'entraron en la v1.136.0 pintandose SOLO desde el guion `data-vivo` — exactamente lo que la '
      + 'v1.134.0 arreglo para las otras clases del R157 y dejo escrito en `vivo.tsx`. Con los 18 '
      + 'candados en verde: los del empate, la omision y el elemento cortan el documento en ese '
      + 'guion, y la lista CASOS de `verificar-promesa` esta escrita A MANO, asi que una pieza nueva '
      + 'que no se añada ahi no se compara nunca. No habia divergencia entregada —se comprobaron las '
      + 'declaraciones a mano y son identicas— pero el agujero estaba abierto. Entra la demo '
      + 'ESTATICA y entran los dos casos. '
      + 'Y LO QUE EL CATALOGO INVITA A COPIAR CONTRADECIA AL CONTRATO QUE DICE COPIAR. El bloque se '
      + 'titula «El marcado, que es el contrato» y emitia la celda SIN el `sr-solo` y sin el '
      + '`aria-hidden` que el contrato declara obligatorios: quien lo copiara se llevaba el recorte '
      + 'de dos lineas SIN el rescate, que es justo lo que la politica de movil primero prohibe. '
      + 'Ningun candado podia verlo: `verificar-copia` comprueba que COMPILE, y un `className` de mas '
      + 'o de menos no es un error de tipos. Ahora hay prueba, y se vio caer — la primera version no '
      + 'caia porque miraba el bloque entero, donde hay otro `sr-solo` del carril; se acoto a la '
      + 'celda. Es la SEGUNDA vez en dos versiones que una prueba de rescate pasa por mirar demasiado '
      + 'ancho. '
      + 'Y DOS CIFRAS PROPIAS MAS, FALSAS. El asiento de la v1.135.0 decia «2 px entre lineas y 6 de '
      + 'separacion: 8 contra 2» y lo entregado es `gap: 0` con `margin-top: 10px` — el mismo asiento '
      + 'se corregia treinta lineas mas abajo y conservaba las dos versiones. La regla 1 del contrato '
      + 'tenia la misma contradiccion dentro de la MISMA celda. '
      + 'Y EL MANUAL SE ENTERA POR FIN. El equipo pregunto por el §5.4 —«si cubre tambien a los '
      + 'tableros, diganlo»— y la distincion entre desbordamiento y paginacion por gesto se habia '
      + 'escrito en la politica y en el contrato, pero NO donde ellos fueron a mirar. Tres versiones '
      + 'diciendo lo contrario en el manual. '
      + 'Ninguna de estas cinco cosas la encontro un candado. Las encontro preguntar, con agentes, si '
      + 'la entrega era igual a la promesa.',
    tokens: { alta: [], baja: [] },
    rompe: ['NADA. Marcado nuevo en el catalogo, dos casos nuevos en un candado y texto corregido.'],
  },
  {
    v: '1.136.0', fecha: '2026-09-22',
    que: 'El tablero ocupa el alto que le den, y el rotulo se esconde A LA VISTA sin perderse',
    porque:
      'UN TABLERO NO SE CONSULTA, SE VIGILA, y de ahi sale todo lo de esta version: cada pixel que '
      + 'no sea rejilla es una persona menos que se ve. Lo pidio el responsable: «que ocupe el mayor '
      + 'espacio posible respetando los padding del diseño». '
      + 'ENTRAN DOS CLASES Y NO UNA, y esa es la decision. `tbl-marco` apila encabezado, cuerpo y '
      + 'pie y toma el alto de su padre; `tbl-crece` marca CUAL de los tres se estira y se desplaza '
      + 'por dentro. Juntarlas obligaria a que el que crece fuera siempre la superficie tonal, y en '
      + 'la siguiente pantalla el que crece sera otra cosa. '
      + 'LAS DOS LLEVAN `min-height: 0` Y NO ES ADORNO: sin el, un hijo de flex no baja de su tamaño '
      + 'de contenido, asi que la rejilla EMPUJA EL PIE FUERA DE LA PANTALLA en vez de desplazarse '
      + 'por dentro. Es el fallo clasico del flex vertical y no se ve hasta que hay datos de verdad '
      + '— con ocho personas de demo no aparece, con treinta si. Medido en el catalogo: el cuerpo se '
      + 'desplaza y el pie se queda dentro del bloque. '
      + 'Y EL ALTO LO PONE EL PADRE. Aqui dentro no hay ningun `100vh`, porque el sistema no decide '
      + 'el alto de una pantalla ajena; sin alto del padre se comporta como antes y crece con su '
      + 'contenido. La prueba que lo vigila salio en rojo al meterle un `100vh` a proposito. '
      + 'Y EL ROTULO SE ESCONDE A LA VISTA, NUNCA DEL LECTOR. `Segmentado` gana `etiquetaOculta`: el '
      + '`legend` SIGUE AHI y pasa a `sr-solo`. No se quita — un grupo de opciones sin nombre '
      + 'accesible deja al lector diciendo «Asistio 18, No asistio 6» sin decir de que. En un tablero '
      + '«Grupo» gasta una linea que son personas que dejan de verse, y las dos opciones ya dicen que '
      + 'son. NO ES DEL TABLERO: cualquier control dentro de una cabecera estrecha tiene el mismo '
      + 'problema, y por eso entra en el componente y no en la pantalla. '
      + 'Cuatro reglas con prueba. La de «el sistema no impone el alto» se vio caer con un `100vh`, y '
      + 'la del `min-height` con un valor distinto de cero.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA. `tbl-marco` y `tbl-crece` son clases NUEVAS y `etiquetaOculta` es opcional: un '
      + '`Segmentado` sin ella se comporta exactamente igual que antes.',
    ],
  },
  {
    v: '1.135.0', fecha: '2026-09-22',
    que: 'La celda de tablero se lee como UNA persona: la foto se separa, los datos se juntan, y la foto por fin se centra',
    porque:
      'LO PIDIO EL RESPONSABLE MIRANDO EL TABLERO: «el nombre de cada trabajador y el avatar '
      + 'separalos, pero los datos del nombre, apellidos y hora juntalas mas», y «coloca todos los '
      + 'datos centrados». Las dos frases son la misma idea: LA CELDA NO SON CUATRO COSAS, ES UNA '
      + 'PERSONA. Con el mismo hueco entre foto, nombre, apellido y hora —3 px para todo— el ojo lee '
      + 'cuatro elementos sueltos. El ritmo desigual es lo que agrupa. '
      + 'Y AL IR A CENTRARLO SALIO UN DEFECTO QUE NADIE HABIA VISTO: la foto NO estaba centrada. '
      + '`.tbl-foto` llevaba `display: block` y el avatar es `display: grid` —una caja de bloque—, '
      + 'asi que el `text-align: center` de la celda no lo alcanzaba. Medido: 0 px de margen a la '
      + 'izquierda y 60,3 a la derecha dentro de una celda de 108,3, con las TRES LINEAS DE TEXTO '
      + 'CENTRADAS Y LA FOTO NO. Es la clase de cosa que se ve como «descuadrado» sin saber por que, '
      + 'y llevaba ahi desde que la celda nacio. Con `flex` y `justify-content: center`, la caja se '
      + 'centra igual que el texto: 30,2 px a cada lado, medido. '
      + 'Y LA BURBUJA NO ERA UNA BURBUJA. `border-radius: 6px` sobre 15 px de alto y relleno '
      + 'lateral: con dos caracteres —«+5»— salia un rectangulo redondeado de 21x15. El responsable '
      + 'lo corto mirandolo: «las burbujas sobre el avatar no son burbujas, las veo media '
      + 'rectangulares». Ahora `aspect-ratio: 1` sin alto fijo — el ancho lo manda el numero y el '
      + 'alto lo COPIA, asi que «9», «+15» y «99+» siguen siendo circulos en vez de alargarse. '
      + 'Medido: 19,2 x 19,2. '
      + 'Y el ritmo se afino una vez mas: las tres lineas SIN hueco —su interlineado ya las respira— '
      + 'y la separacion en el `margin-top` del nombre, no en el hueco de la celda. El hueco separa '
      + 'a las cuatro por igual, y entonces la celda vuelve a leerse como cuatro cosas sueltas. '
      + 'Medido: 10 px de la foto al nombre, 0 entre las tres lineas. '
      + 'Y EL NOMBRE LARGO YA NO PUEDE ROMPER LA REJILLA. Se pidio recortarlo —«lo colocas '
      + 'pineda...»— y eso choca de frente con la politica de movil primero, que prohibe el recorte '
      + 'sin forma de leer el resto. Se midio antes de decidir: a 11 px, de catorce apellidos de la '
      + 'zona TRECE entran en una sola linea dentro del suelo de 84 px —«Huayllahuaman» mide 77,2—, '
      + 'y el unico que se sale es el compuesto, «Villanueva-Bustamante», 115,2. Asi que el caso '
      + 'normal no recorta nada. El raro ENVUELVE, que es lo que la politica manda hacer primero, '
      + 'CON TOPE DE DOS LINEAS — y el tope es lo que atiende la otra mitad de lo pedido, «que no '
      + 'rompa el diseño»: sin el, un apellido compuesto estira su fila y descuadra la rejilla '
      + 'entera. Medido con el peor caso real: dos apellidos encadenados envuelven sin recortarse y '
      + 'la celda crece 13,8 px; TRES si se recortan, y la celda se queda igual. 115,2 px es el '
      + 'techo en los tres casos. '
      + 'Y CUANDO RECORTA, EL NOMBRE COMPLETO SIGUE EN LA CELDA, en un `sr-solo` que ademas es lo que '
      + 'dice un lector en vez de deletrear «Rosa Quispe 06:48». La politica no prohibe recortar: '
      + 'prohibe recortar SIN FORMA DE LEER EL RESTO, y esa distincion es la que permite atender lo '
      + 'pedido sin incumplirla. '
      + 'Seis reglas con prueba, y las seis vistas caer con su mutacion. Una de ellas no caia a la '
      + 'primera: miraba `sr-solo` en el paquete COMPILADO, donde esa clase sale tambien de otros '
      + 'componentes, asi que pasaba con el rescate quitado. Se ato al archivo donde vive la celda y '
      + 'al contrato que lo exige.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA de API. Cambia el espaciado dentro de `.tbl-persona` y `.tbl-foto`: quien ya monte '
      + 'celdas de tablero vera la foto centrada —antes se iba a la izquierda— y los tres datos mas '
      + 'juntos. Las dos cosas son correcciones, no preferencias.',
    ],
  },
  {
    v: '1.134.0', fecha: '2026-09-22',
    que: 'R157 (cierre): lo que el R157 PROMETIO y no entregaba — y cinco afirmaciones falsas nuestras',
    porque:
      'NO LO ENCONTRO UN CANDADO: lo encontro una auditoria con los VEINTIUN PASOS EN VERDE, pedida '
      + 'por el responsable con tres palabras —«garantiza la entrega y la promesa»—. Es la cuarta vez '
      + 'que este repositorio aprende lo mismo y la primera que lo aprende sin que nadie se queje '
      + 'desde fuera. '
      + 'EL CARRIL VIAJABA MUERTO. `.car`, `.car-cuenta`, `.car-punto` y `.car-punto-aqui` salian en '
      + 'la hoja de TODOS los productos y no las emitia ningun componente, no las enseñaba el '
      + 'catalogo y no las nombraba el contrato. La pieza con la que el R157 CAMBIO LA POLITICA DE '
      + 'MOVIL PRIMERO no tenia ni un ejemplo que copiar. Y sus tres condiciones eran afirmaciones: '
      + 'la (a) —alcanzable con teclado— la delegaba un comentario a «quien lo use», asi que el '
      + 'sistema entregaba el anillo de foco de un elemento que nadie hacia enfocable; una regla '
      + '`:focus-visible` sobre algo no enfocable NO SE DISPARA JAMAS. La (b) la sostenian seis '
      + 'puntitos que solo se distinguen POR COLOR, contra la regla que este mismo sistema tiene '
      + 'escrita. Ahora el catalogo lo monta entero —`tabindex`, `role=region` con nombre, la parada '
      + 'en curso CAMBIA DE FORMA ademas de color, y la cuenta lleva su texto para lector— y el '
      + 'marcado esta en el contrato, no en un comentario. '
      + 'LO MISMO, MAS PEQUEÑO, CON OTRAS NUEVE CLASES: los tres tonos de burbuja y dos de los cuatro '
      + 'tonos de superficie viajaban sin que el catalogo los pintara ni una vez. '
      + 'Y LA CAUSA COMUN, que es lo que de verdad se arregla aqui: TODO el R157 se pintaba desde el '
      + 'guion `data-vivo`, y los candados del empate, la omision y el elemento CORTAN el documento '
      + 'en ese guion. Para ellos el tablero no existia. El de la promesa tampoco lo miraba: su lista '
      + 'de casos esta escrita a mano y tenia 63 entradas, NI UNA del R157 — la tercera vez que esa '
      + 'lista se queda corta delante de una pieza nueva. Entran 22 casos y la demo del catalogo pasa '
      + 'a ser ESTATICA ademas de viva: las 28 clases del R157 ya tienen marcado que los candados '
      + 'pueden leer. Comprobado rompiendolo: sacar la celda de tablero de la hoja que viaja da 138 '
      + 'diferencias donde antes daba verde. '
      + 'DOS PRUEBAS ESTABAN EN VERDE SOBRE MUTACIONES QUE ROMPEN SU REGLA. La del punto de «en vivo» '
      + 'comprobaba una lista de DOS tonos prohibidos habiendo CUATRO: puesto en `--aviso-acento` '
      + 'seguia verde. La del avatar fluido comprobaba que `max-width` EXISTIERA: puesta en 400 px '
      + '—el retrato que la regla dice evitar— seguia verde. Una prueba que mira si la propiedad esta '
      + 'no protege de lo que dice protegerse; ahora se comparan contra lo EXIGIDO: `--accion` y el '
      + 'mayor de la escala. '
      + 'Y CINCO AFIRMACIONES NUESTRAS ERAN FALSAS, las cinco escritas por el agente en la v1.133.0. '
      + '«Celdas de 21 px en un contenedor de 260» —son 36,7; los 21 salen con OCHO columnas mas la '
      + 'sangria—. «Dos columnas de 93 donde caben tres de 113» —mezclaba dos contenedores distintos: '
      + 'la ganancia real son VEINTE PIXELES por celda en el mismo contenedor, no una columna—. «La '
      + 'burbuja sale del marco» —seguia bajo «MARCO DE APLICACION» en la hoja entregada, porque '
      + '`badge` seguia entre los prefijos del marco; ahora tiene seccion propia—. «El pendiente de '
      + 'la elevacion ya no esta» —el auditor lo sigue imprimiendo, ahora por `.m-flotante`—. Y el '
      + 'comentario de `vivo.tsx` decia que la demo monta «el carril con su cuenta de paradas», que '
      + 'no monta. La regla de cero invencion no distingue entre inventar una cifra y mezclar dos '
      + 'medidas. '
      + 'Y EL CONTRATO DE MARCADO NO VIAJABA. Estas piezas no tienen componente —las compone la '
      + 'pantalla—, asi que el marcado ES la interfaz, y no estaba en ningun archivo del paquete: '
      + 'solo en una carta de `peticiones/`, que no entra ni en el ZIP ni en npm. Entra como tabla en '
      + '`comportamiento.md`. Y la cabecera de la hoja remitia ese contrato a `componentes.md`, UN '
      + 'ARCHIVO QUE NO EXISTE.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA que un producto pueda notar. `.car-punto-aqui` gana forma ademas de color —se alarga a '
      + '18 px— porque distinguir la parada en curso SOLO por color incumple la regla del propio '
      + 'sistema. Quien ya lo pintara ve un punto alargado donde antes veia uno redondo.',
    ],
  },
  {
    v: '1.133.0', fecha: '2026-09-22',
    que: 'R157 · las piezas de un tablero denso, y deslizar deja de ser siempre un defecto',
    porque:
      'LO PIDIO EL GRUPO «TABLEROS» PARA UNA PANTALLA QUE NO SE CONSULTA, SE VIGILA: se deja abierta '
      + 'en un telefono a las 7 de la mañana y dice quien marco y quien no. Entraron SIETE piezas y '
      + 'ninguna es de esa pantalla, que es la unica razon por la que entraron: una cuadricula densa '
      + 'sirve a cualquier selector de iconos o paleta; un anillo de estado, a «en linea» o «pagado»; '
      + 'una burbuja con tono, a cualquier contador; una superficie tonal, a cualquier bloque que '
      + 'pertenezca entero a un estado. '
      + 'LA CUADRICULA DENSA ES OTRO CASO, no la de siempre adaptada: la normal reparte en columnas '
      + 'de 230 px porque sus tarjetas SE LEEN, y a 375 px da una sola. Entro con SEIS COLUMNAS y '
      + 'seis columnas era un numero fijo disfrazado de calculo: con gap 8, un contenedor de 260 px '
      + 'da celdas de 36,7 px —30 restandole los 40 de sangria de la «ul»—, y ahi un apellido a 11 px '
      + 'no cabe. LO QUE SE FIJA ES EL SUELO DE LA CELDA, 84 px, y el numero de columnas es la '
      + 'CONSECUENCIA: las que quepan, repartiendo siempre todo el ancho, y bajando de columnas antes '
      + 'que apretar. Una rejilla densa no mejora estirando las piezas —mejora enseñando mas— pero '
      + 'una que no se lee no es densa: es ilegible. Lo corto el responsable mirando la pantalla: '
      + '«las veo muy apretadas que no se leen los datos». '
      + 'Y LA REJILLA SE PONE SOBRE UNA «ul», que trae 40 px de sangria del navegador. Medido en el '
      + 'catalogo a 333 px de ventana: con la sangria dentro, un contenedor de 234,7 px maquetaba en '
      + '194,7 y daba DOS celdas de 93,3; con el reset, el MISMO contenedor da dos de 113,3 — '
      + 'VEINTE PIXELES por celda, no una columna mas. No se ve como un fallo: se ve como un tablero '
      + 'apretado, que es peor, porque invita a arreglar lo que no esta roto. La clase anula margen, '
      + 'relleno y vinetas. '
      + 'ESTAS DOS CIFRAS ENTRARON MAL Y LAS CORRIGIO UNA AUDITORIA EL MISMO DIA. Decian «celdas de '
      + '21 px en un contenedor de 260» —eso sale con OCHO columnas mas la sangria, que es el corte '
      + 'de 480 px— y «dos columnas de 93 donde caben tres de 113», que mezclaba dos medidas de '
      + 'contenedores distintos. La regla de cero invencion no distingue entre inventar una cifra y '
      + 'mezclar dos medidas: las dos hacen que el registro diga algo que no se midio. '
      + 'EL ANILLO DE ESTADO USA LOS TONOS DEL SISTEMA Y NO LOS DEL DOMINIO. Se pidio como '
      + '`presente`/`ausente` y entra como exito/aviso/error/info: el anillo no sabe de asistencia, y '
      + 'el mismo verde sirve para «esta dentro», «en linea», «pagado» y «activo». Un tipo que dijera '
      + '`presente` obligaria al siguiente producto a llamar «presente» a una factura cobrada. Va por '
      + 'fuera con sombra y no con borde, que comeria del tamaño de la foto. '
      + 'Y LA FORMA NO SE TOCA: sigue circular. Se planteo el cuadrado redondeado —«asi como los '
      + 'iconos de las aplicaciones»— y se descarto en los dos lados a la vez: en una rejilla densa '
      + 'la forma es lo que distingue una persona de una entidad, y cambiarla ahi la habria roto en '
      + 'todo el sistema. Lo que daba la sensacion de icono de aplicacion era el RELIEVE. '
      + 'EL RELIEVE ENTRA COMO ESCALA, no como sombra: `--sombra-relieve` son TRES sombras actuando '
      + 'como una —contacto, difusa y luz interior—, y es un token y no tres valores en cada producto '
      + 'porque si cada pantalla inventa la suya, la misma rejilla acaba con tres profundidades. El '
      + 'auditor del cascaron dejo escrito «Elevacion — el sistema no define sombras» como pendiente. '
      + 'ESTA LINEA DIJO «ya no lo esta» Y ERA FALSA: el auditor lo sigue imprimiendo, ahora por '
      + '`.m-flotante`, que escribe su sombra a mano en vez de usar la escala. El pendiente no se '
      + 'cerro, se quedo con un ocupante menos. Lo corrigio una auditoria el mismo dia, corriendo el '
      + 'auditor en vez de creerse el texto. '
      + 'LA BURBUJA SALE DEL MARCO Y GANA TONO. Vivia dentro de la seccion del marco de aplicacion, '
      + 'atada al icono de notificaciones y fija a rojo — y es la pieza que hace falta sobre cualquier '
      + 'cosa que cuente algo. UN NUMERO NO ES MALO POR SER NUMERO: lo dice su tono. '
      + 'Y ENTRA LA SUPERFICIE TONAL, que era el hueco de verdad: el sistema publicaba el tono para '
      + 'el Chip y para el filete de TarjetaPersona, pero NO HABIA FORMA DE TEÑIR UN CONTENEDOR. '
      + 'Lleva borde ademas del fondo, porque sobre una pantalla en oscuro un fondo tenue se pierde. '
      + 'DESLIZAR DEJA DE SER SIEMPRE UN DEFECTO, y esta es la parte que cambia el sistema y no solo '
      + 'lo amplia. La politica de movil primero decia «nada se lee deslizando en horizontal», y el '
      + 'R157 traia un tablero que se pasa como las paginas de iconos de un telefono. No se esquiva '
      + 'la politica: se distingue. DESBORDAMIENTO es «el contenido no cupo y se sale»; PAGINACION '
      + 'POR GESTO es «cada parada es una vista entera y no se pierde nada por no deslizar mas». Y '
      + 'para que valga lo segundo, TRES condiciones: se alcanza con teclado, dice donde estas y '
      + 'cuantas paradas hay, y nada queda SOLO ahi. Sin las tres, es desbordamiento con otro nombre. '
      + '«EN VIVO» NO ES UN Chip, y lo preguntaron dudando. Un Chip dice el estado de un DATO; esto '
      + 'dice el estado de LA CONEXION — no habla de lo que se mira, habla de si lo que se mira sigue '
      + 'siendo cierto. Usa el acento de accion y no un tono de estado, que en un tablero estan '
      + 'ocupados por lo que se vigila. Y LA HORA ES LA PIEZA: un punto latiendo solo dice «creo que '
      + 'estoy conectado»; con la hora del ultimo dato, si son las 7:15 y el dato es de las 6:40, el '
      + 'tablero esta colgado aunque el punto siga latiendo. '
      + 'Y ENTRA UNA PIEZA QUE NO PIDIERON: la celda de tablero. La descartaron de pasada —«lo que '
      + 'hace falta es vertical y diminuto, icono arriba, nombre y hora debajo»— y sin ella se '
      + 'publicaba el contenedor y no lo que va dentro, que es como se publican los huecos. '
      + 'DOS PREGUNTAS DE NORMA, respondidas. La del color sin texto: su razonamiento se sostiene '
      + '—el color REFUERZA una distincion dicha con texto en el segmentado, en la hora y en la '
      + 'superficie— pero se les corrige un argumento: «nunca se ven los dos grupos a la vez» es el '
      + 'debil de los cuatro, porque depende de que la pantalla siga teniendo un segmentado mañana. '
      + 'Y LA EXCEPCION DE CABECERA SE CONFIRMA Y SE ESCRIBE en el manual: un tablero puede no llevar '
      + 'h1 ni migas —cada linea de cabecera es una fila de datos que deja de verse— pero NO puede '
      + 'quedarse sin nombre accesible ni fiar al color lo que se vigila. '
      + 'Dos candados salieron en rojo durante el trabajo y los dos tenian razon: una sombra partida '
      + 'en dos lineas le parecia al candado de color un `rgba()` suelto, y un `animation: 2s` '
      + 'escrito a mano no pasaba por ningun token de duracion. Entra `--dur-latido`. '
      + 'Y EL PUBLICADOR DABA VERDE EN FALSO POR TERCERA VEZ, con un disfraz nuevo: un worker de '
      + 'vitest murio por memoria a mitad del barrido y vitest imprimio «Test Files 58 passed (59)», '
      + '«Tests 1198 passed (1213)» y salio con CODIGO 0. El paso mira el codigo de salida —lo '
      + 'aprendido el 2026-09-11— y habria dicho «1198 en verde» con un archivo entero SIN CORRER. '
      + 'Ahora compara los archivos que corrieron con los que vitest se propuso correr: lo que no '
      + 'corrio no protege nada, y una comprobacion que mide lo que paso sin mirar lo que FALTABA es '
      + 'la misma ceguera de la lista de candados incompleta. Y al mirar QUE archivo faltaba salio '
      + 'la causa: `marco-catalogo.test.tsx` abria un JSDOM del catalogo entero —2,8 MB— en CADA una '
      + 'de sus siete llamadas y no cerraba ninguna. Es el mismo agotamiento que ya estaba '
      + 'documentado y arreglado en ese mismo archivo para las ventanas que SI ejecutan guiones; la '
      + 'mitad que solo lee el marcado se quedo fuera del arreglo. Con un unico arbol compartido, de '
      + '58 s a 18 s.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA. Las siete piezas son clases y props NUEVAS: `Avatar` sin `estado` ni `elevacion` se '
      + 'comporta exactamente igual que antes, y las clases nuevas no tocan ninguna existente. La '
      + 'burbuja conserva su rojo por omision.',
    ],
  },
  {
    v: '1.132.0', fecha: '2026-09-19',
    que: 'R156 · la fila de totales es DE la tabla · el candado que compila lo que el catalogo invita a copiar · y la politica de movil primero, corregida',
    porque:
      'R156 · LA FILA DE TOTALES VA EN `tfoot`, Y ESA DECISION HACE EL RESTO SOLO. No la toca el '
      + 'orden, ni el filtro, ni la paginacion —no por una excepcion, sino porque no esta donde se '
      + 'aplican— y un lector la anuncia como RESUMEN sin que nadie se lo explique. Lo pidio Control '
      + 'Administrativos tras cortarlo el dueño con una frase que vale como regla del sistema: '
      + '«colocarlo dentro de la tabla pero no como una fila de la tabla es romper el componente '
      + 'tabla». Y no es de una pantalla: el historial de contratos, los tres reportes de asistencia '
      + 'y pagos la usan igual — es lo que permite VER QUE LAS FILAS CUADRAN SIN REPASARLAS UNA A '
      + 'UNA. La aporta la pantalla y no la calcula el componente: un «1 a 6 m 12 d» de tiempo '
      + 'laborado no es la suma de una columna, es una cuenta de calendario. Dos decisiones que no '
      + 'se pidieron: una columna sin total se pinta VACIA en vez de descuadrar la fila, y un '
      + '`totales` que no toca ninguna columna visible no pinta NADA —un pie vacio es un cuadro mas '
      + 'y una fila que no dice nada—. Se alinea tambien con la columna de indice o se desplaza '
      + 'medio cuadro, y con `anclarColumnas` su celda se congela CON la columna y con el fondo del '
      + 'pie: heredar el de `.tb-ancla` pintaria una celda blanca en mitad de una fila gris justo al '
      + 'desplazar. '
      + 'Y NACE EL CANDADO QUE FALTABA: `verificar-copia`, que COMPILA lo que el catalogo invita a '
      + 'copiar. CLAUDE.md §7 regla 3 dice que lo unico que se copia de un componente compartido es '
      + '«la importacion y las props», y esa superficie NO LA MIRABA NADIE: los diecisiete comparan '
      + 'CSS resuelto, elementos, atributos, orden de cascada e iconos, y ninguno pasa un compilador. '
      + 'Se declaro abierto TRES VERSIONES SEGUIDAS. Al escribirlo salio el daño acumulado: los '
      + 'DIECIOCHO bloques importaban de `@ae/sistema`, un paquete QUE NO EXISTE —el real es '
      + '`sistema-diseno-ae`— y que no estaba documentado en ninguna parte; y DIECISIETE de dieciocho '
      + 'no compilan contra lo que se entrega. Se arregla el import —que era lo que hacia que NINGUNO '
      + 'resolviera— y el resto entra como DEUDA DECLARADA con su motivo, que obliga a podar: '
      + 'arreglar uno es quitar su linea, y si se arregla y no se poda el candado tambien falla. '
      + 'Escribiendolo se descubrio algo que ninguna auditoria pudo ver: `tsc` NO EMITE NI UN ERROR '
      + 'DE TIPOS si algun archivo no parsea, asi que dos bloques mal envueltos TAPABAN los errores '
      + 'semanticos de los otros dieciseis — el candado salia casi verde escondiendo justo lo que '
      + 'venia a mirar. Ahora compila uno a uno. Visto en rojo por sus dos lados. '
      + 'Y LA POLITICA DE MOVIL PRIMERO ESTABA MAL ESCRITA, lo cual es peor que no tenerla. Decia que '
      + 'un texto recortado cumple «si esta en `title`», y `memoria/06-cobertura.md` (C-08) lleva '
      + 'escrito desde hace versiones que «hoy solo hay title, QUE NO SE VE EN MOVIL NI CON TECLADO». '
      + 'La politica prescribia para el telefono un remedio que este repositorio ya tenia registrado '
      + 'como inservible en el telefono. Ahora dice el orden: PRIMERO NO RECORTAR —envolver, apilar, '
      + 'presentacion estrecha— y si hay que recortar, el texto entero ALCANZABLE SIN PUNTERO; '
      + '`title` es el suelo para raton y lector, no el techo. '
      + 'Y 360 px ENTRA EN `verificar-promesa`, LO PRIMERO: la lista de anchos empezaba en 390, asi '
      + 'que EL ANCHO QUE LA POLITICA EXIGE ERA EL UNICO QUE NO MIRABA NINGUN CANDADO. Iba de ancho a '
      + 'estrecho: escritorio primero hasta en el verificador. '
      + 'Y SE RESTAURA UNA REGLA OBLIGATORIA QUE YO MISMO BORRE hace dos versiones. Al reescribir la '
      + 'regla 21 del panel, el reemplazo cogio LA PRIMERA COINCIDENCIA DEL ARCHIVO — que era la '
      + 'regla 21 de TablaDatos, «la tabla vacia dice por que y da la salida». Se perdio sin que nada '
      + 'protestara, porque `verificar-contrato` solo mira que el numero tenga una prueba detras y el '
      + 'numero seguia ahi. Recuperada de la v1.127.0.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA DEL R156: `totales` es una prop nueva y opcional. Sin ella la tabla se ve exactamente '
      + 'como hoy — no se emite ningun `tfoot`.',
      'LOS BLOQUES DE «COPIA ESTO» DEL CATALOGO CAMBIAN DE IMPORT: importaban de `@ae/sistema`, que '
      + 'no existe, y ahora de `sistema-diseno-ae/componentes`, que es el nombre real. Si alguien '
      + 'copio uno tal cual y le añadio un alias en su `tsconfig` para que resolviera, ese alias '
      + 'sobra.',
    ],
  },
  {
    v: '1.131.0', fecha: '2026-09-19',
    que: 'R153 · la matriz cae a lista en movil, y MOVIL PRIMERO pasa a politica del sistema',
    porque:
      'LO FIJO EL RESPONSABLE COMO POLITICA, NO COMO PREFERENCIA, y entra en CLAUDE.md §4bis y en '
      + 'la POLITICA-DE-CREACION §5 con lo que significa en concreto: lo estrecho es el caso por '
      + 'omision y no la excepcion; nada se lee deslizando en horizontal; ningun texto queda '
      + 'cortado sin forma de leerlo entero; y SE VERIFICA MIDIENDO, a 360 px como minimo y en '
      + 'navegador. Lo que no la cumpla no entra en la entrega, igual que las cuatro reglas de la '
      + 'politica de creacion. '
      + 'HIZO FALTA ESCRIBIRLA PORQUE EL SISTEMA LA ESTABA INCUMPLIENDO SIN DARSE CUENTA. El R151 '
      + 'trajo la matriz y su responsive quedo fuera de alcance porque el equipo que la pidio lo '
      + 'dejo como DESEABLE y no como requisito —«caer al acordeon bajo cierto ancho nos parece la '
      + 'respuesta correcta», escrito por ellos—. Se declaro abierto dos veces, nunca se midio, y '
      + 'al medirlo: a 360 px la tabla ocupaba 687 px y seguia siendo tabla, con el nombre de fila '
      + 'recortado a 44vw Y SIN `title`. El nombre completo no estaba EN NINGUNA PARTE: ni a la '
      + 'vista, ni en un globito, ni para un lector. Tres versiones diciendo «pendiente de medir» '
      + 'sobre algo que, medido, no servia en un telefono. Que el equipo no lo pidiera no lo saca '
      + 'de la politica: un requisito de producto puede faltar, una politica del sistema no. '
      + 'LA MATRIZ CAE A LISTA BAJO 640 px DE CONTENEDOR. Se mide EL CONTENEDOR y no la ventana: '
      + 'una matriz puede vivir en un panel estrecho dentro de una pantalla ancha, y lo que decide '
      + 'si cabe es el sitio que tiene — asi lo midio tambien el equipo, «estrechando el contenedor '
      + 'a 380 px». El corte son los mismos 640 px que la hoja ya usa para apilar el filtro de '
      + 'fechas: un umbral en el sistema, no uno por componente. Y NO HAY PROP PARA DESACTIVARLO, '
      + 'porque no es un requisito de producto. '
      + 'SE PARTE DE LO ESTRECHO. El estado del que arranca el componente es «no cabe» y la matriz '
      + 'entra al COMPROBAR que cabe; empezar ancho y encoger al medir es escritorio primero con un '
      + 'parche, y se ve en el primer pintado. La correccion se aplica en un efecto de DISEÑO para '
      + 'no enseñar el paso intermedio. '
      + 'Y SE MIDE A MANO ADEMAS DE OBSERVAR, que salio de intentar verificarlo en el navegador: '
      + '`ResizeObserver` entrega sus avisos dentro del ciclo de pintado, y se comprobo con uno '
      + 'NATIVO puesto a mano que hay situaciones en que ese ciclo NO CORRE —cero disparos en 600 '
      + 'ms sobre un elemento visible—. Con solo el observador, el panel se habria quedado en LISTA '
      + 'PARA SIEMPRE en una pantalla ancha. `getBoundingClientRect()` no depende de ese ciclo. '
      + 'Un ancho de CERO no es un ancho estrecho: es «aqui no hay maquetado» —render en servidor, '
      + 'entorno sin layout— y ahi se respeta lo que el producto pidio en vez de inventar una '
      + 'medida y cambiarle la pantalla por ella. '
      + 'EL NOMBRE DE FILA RECORTADO GANA `title`. Lo vio el equipo en su pantalla y nosotros no: '
      + '«Fijar sobre que sedes alcanza u…» sin forma de leerlo entero. El recorte es presentacion; '
      + 'la informacion no se recorta. '
      + 'Regla 33 del contrato, con ocho pruebas. Dos mutaciones sobrevivieron y las dos eran '
      + 'huecos de la PRUEBA, no del codigo: el observador simulado entregaba su disparador en el '
      + 'constructor en vez de en `observe()` —una sonda que funciona sin estar conectada no prueba '
      + 'la conexion— y faltaba el caso de observador presente SIN maquetado. '
      + 'LO QUE NO SE PUDO VERIFICAR, y la propia politica lo exige: la medicion EN NAVEGADOR a '
      + '360 px. La pestaña de la sesion no ejecuta el ciclo de pintado —es lo mismo que dejaba las '
      + 'capturas en blanco—, asi que la caida a lista esta verificada en pruebas con anchos reales '
      + 'simulados y NO en navegador. Queda declarado.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'LA MATRIZ YA NO SE PINTA SIEMPRE. Con `presentacion="matriz"`, por debajo de 640 px de '
      + 'ANCHO DE CONTENEDOR el panel pinta la LISTA. Si su producto daba por hecho que habria un '
      + '`table.pm` en cualquier ancho —para medirlo, para estilarlo o para recorrerlo en una '
      + 'prueba—, por debajo de ese corte encontrara `.pp-lista`. No hay forma de desactivarlo: es '
      + 'politica del sistema, no una opcion.',
    ],
  },
  {
    v: '1.130.0', fecha: '2026-09-18',
    que: 'R152 · una llave que abre dos puertas: `claveGlobal` cruza modulos',
    porque:
      'LO PIDIO CONTROL ADMINISTRATIVOS V2.0 Y EL ARGUMENTO ES DE SEGURIDAD, NO DE COMODIDAD: '
      + '«dar de alta enciende Contrato → Puesto → Cargo → PrivilegioCargo: quien puede hacerlo '
      + 'puede sentar a alguien en un cargo de RRHH y concederle sus facultades. Ese daño es '
      + 'identico se pulse el boton donde se pulse, y UN ACTO IRREVERSIBLE MERECE UNA SOLA LLAVE. '
      + 'Con dos, quitar una da la sensacion de haber cerrado sin haber cerrado». '
      + 'ENTRA PORQUE NO ES SUYO: la misma accion peligrosa alcanzable desde dos pantallas es el '
      + 'patron de cualquier sistema de permisos que crezca. Y porque la salida que les quedaba '
      + '—sincronizar las dos entradas en su `onCambio`— es REIMPLEMENTAR `clave` POR FUERA, que es '
      + 'de lo que venian huyendo desde el R151, con el aviso «va con» compuesto aparte: dos sitios '
      + 'explicando lo mismo y uno de los dos envejeciendo. '
      + 'ENTRA `claveGlobal` Y NO SE AMPLIA `clave`, que era la otra salida que ofrecian y la de '
      + 'menos conceptos. Las claves son cadenas cortas y genericas —`editar`, `alta`— y hacerlas '
      + 'cruzar por omision FUNDIRIA EN UN PERMISO DOS QUE SOLO COINCIDEN DE NOMBRE, en silencio, '
      + 'en productos que ya usan `clave` dentro de un modulo: es el daño del R152 al reves, una '
      + 'llave para dos puertas que no tenian por que compartirla. El ambito va en el nombre y se '
      + 'elige a proposito. Las dos se pueden usar a la vez. '
      + 'EL AVISO NOMBRA EL MODULO DEL COMPAÑERO. «va con Dar alta (Contrato)» no dice lo mismo que '
      + '«va con Dar alta»: quien reparte tiene que ver que esta abriendo tambien otra puerta, y lo '
      + 'pidieron con esas palabras — «sin eso, el aviso diria la verdad a medias, que en una '
      + 'pantalla de permisos es peor que no decir nada». '
      + 'EL GEMELO DE OTRO MODULO ARRASTRA EL BASE DE SU MODULO —si no, viaja encendido en pantalla '
      + 'y vacio en lo efectivo, que es el defecto que el R151 cerro dentro de un modulo y que aqui '
      + 'reaparecia entre modulos— y no se enciende de rebote si esta `cerrado` o `deshabilitado`, '
      + 'que es R148 entre modulos: si una mitad de la llave no es suya, el permiso no es suyo. '
      + 'Y SU PREGUNTA SE RESPONDE EN CODIGO, NO EN PROSA. Preguntaron que debe devolver '
      + '`privilegiosEfectivos` para una llave compartida cuyo modulo A sobrevive y cuyo B se '
      + 'vacia, y pidieron que lo decidieramos nosotros «porque si lo decidimos nosotros '
      + 'acertaremos hoy y divergeremos en la proxima version». La decision: `privilegiosEfectivos` '
      + 'NO CAMBIA —«el modulo B no aplica nada» es una verdad sobre B, y falsearla para acertar '
      + 'sobre la llave seria mentir sobre B— y entra `clavesEfectivas()`, que responde la otra '
      + 'pregunta: UNA LLAVE ESTA CONCEDIDA SI SOBREVIVE EN AL MENOS UN MODULO donde esta '
      + 'declarada. Porque es UNA llave: si en alguna puerta abre de verdad, esta dada. Exigir que '
      + 'sobreviva en todos convertiria un modulo sin su `base` en un REVOCADOR SILENCIOSO de '
      + 'permisos concedidos en otra pantalla, que es el borrado que el R150 cerro. '
      + 'Y una `claveGlobal` repetida DENTRO de un mismo modulo se avisa en desarrollo: ahi lo que '
      + 'describe el caso es `clave`, y el nombre mentiria sobre el alcance el dia que alguien use '
      + 'ese mismo nombre en otro modulo. '
      + 'Y UNA AUDITORIA ADVERSARIA SOBRE EL PROPIO R152 ENCONTRO SEIS DEFECTOS, cinco de ellos por '
      + 'la MISMA causa: el modulo pulsado se trataba de una forma y los demas de otra. '
      + 'UNO · EL GEMELO DE OTRO MODULO NO ARRASTRABA SU CADENA `depende`, asi que quedaba guardado '
      + 'en `true` e INVISIBLE y entraba en vigor el dia que alguien concediera su dependencia: un '
      + 'permiso colandose sin que nadie lo pulse. DOS · CON `filas`, el gemelo de otra fila no '
      + 'subia el base de SU fila —el registro de «tocados» filtraba por `clave` y no por la llave '
      + 'global—, asi que se veia encendido en la rejilla y no viajaba. TRES · «EL MISMO PERMISO» NO '
      + 'ERA TRANSITIVO: con `clave` uniendo A-B dentro de un modulo y `claveGlobal` uniendo B-C '
      + 'entre modulos, pulsar A encendia B y dejaba C APAGADO mientras la etiqueta anunciaba que '
      + 'iban juntos — el defecto del R152 reaparecido dentro del mecanismo que vino a cerrarlo. '
      + 'CUATRO · EL AVISO NOMBRABA A COMPAÑEROS QUE NO SE IBAN A MOVER, porque no filtraba '
      + '`cerrado`/`deshabilitado` como si hace `cambiar()`: prometia abrir una puerta de OTRA '
      + 'pantalla que no se abria. CINCO · Y EL BASE QUE SE ENCIENDE EN EL OTRO MODULO NO SE DECIA '
      + 'EN NINGUNA PARTE, que es la regla 16 —Obligatorio— incumplida cruzando modulos. Ahora hay '
      + 'UN SOLO CAMINO: se anota QUE se acaba de encender en cada modulo y sobre eso —y solo sobre '
      + 'eso— se sube el base y se arrastra la cadena, de el pulsado igual que de cualquier otro. '
      + 'Y UN SEXTO QUE SE REPORTO COMO DEFECTO Y NO LO ERA, que conviene contar igual: que subir el '
      + 'base del otro modulo DESPIERTE lo que ese modulo tuviera guardado y dormido. Se midio el '
      + 'mismo escenario DENTRO de un solo modulo y hace exactamente lo mismo, desde el R97: '
      + 'conceder el base concede el modulo, y R98 conserva lo repartido sin aplicarlo. Es la '
      + 'semantica del base, coherente en todo el componente. Lo que si faltaba era DECIRLO, y entre '
      + 'modulos importa mas que dentro de uno porque quien reparte esta mirando otra pantalla. '
      + 'EN EL CATALOGO, el ejemplo canonico que los productos copian ponia DOS privilegios en la '
      + 'MISMA CELDA —el anti-patron que la regla 24 existe para cazar, en el bloque que se enseña '
      + 'como modelo—, su comentario afirmaba que la llave cruzaba a un modulo que no existia en el '
      + 'ejemplo, y el encabezado «Copia esto» salia DUPLICADO. Ademas el R152 no se veia funcionar '
      + 'en ninguna parte: ahora la matriz viva del catalogo lleva una llave compartida de verdad '
      + 'entre «Personal» y «Reportes». '
      + 'Cuatro reglas de contrato —29 a 32— con veintitres pruebas. Dos mutaciones sobrevivieron a la '
      + 'primera bateria y las dos eran huecos reales: `clave` podia contagiarse de modulo por '
      + 'llevar al lado una global, y el aviso se comprobaba sobre el MONTON de avisos junto, asi '
      + 'que bastaba con que UNO nombrara su modulo. Una tercera resulto equivalente —mutaba una '
      + 'rama de un ternario cuya otra rama hacia lo mismo— y se dice, porque una superviviente que '
      + 'no es un hueco tambien hay que saber distinguirla.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA. `claveGlobal` es una prop nueva y opcional: quien no la pase no ve un solo cambio. '
      + '`clave` sigue significando exactamente lo que significaba —unir DENTRO de un modulo— y '
      + 'eso fue lo que decidio que entrara una prop nueva en vez de ampliar la que habia.',
    ],
  },
  {
    v: '1.129.0', fecha: '2026-09-18',
    que: 'Garantizar entrega y promesa del R151 — y tres candados que salian verdes delante del defecto',
    porque:
      'TRES AUDITORIAS ADVERSARIAS SOBRE LA v1.128.0 YA PUBLICADA, con los veinte pasos en verde y '
      + 'las 1125 pruebas pasando —hoy son 1142—. Lo que encontraron es lo que vale, porque ninguna lo '
      + 'mirando el codigo: lo encontraron mirando lo que NADIE miraba. '
      + 'UNO · TODA LA MATRIZ ESTABA FUERA DEL CANDADO QUE COMPARA LAS DOS HOJAS. Se rompio '
      + '`position: sticky` SOLO en la hoja entregada —la regla 22, la columna anclada— y los OCHO '
      + 'candados de comparacion salieron EN VERDE, y las 54 pruebas tambien. El catalogo no pinta '
      + 'ni un `pm-*` estatico —la matriz solo existe montada y viva— asi que el barrido no tiene '
      + 'nada que comparar, y nadie nombro sus casos a mano. El R142 SI los nombro, y su propio '
      + 'comentario lo explica; la regla 22 dice «es el patron del R142» y se repitio el patron del '
      + 'anclaje sin repetir lo unico que hacia falta para que se vigilara. Entran nueve casos. '
      + 'DOS · `verificar-contrato` NO VE UNA PRUEBA APAGADA. Con `describe.skip` sobre las dos '
      + 'suites de la regla 23 —el defecto mas caro de la version anterior— se quedaban CATORCE '
      + 'pruebas fuera y tanto el candado como la bateria salian en verde: el patron casa `describe` '
      + 'y los titulos de dentro siguen llevando el numero de la regla. Ahora `.skip`/`.only` '
      + 'bloquean. '
      + 'TRES · ESLINT LLEVABA CINCO VERSIONES EN ROJO Y NO ERA NINGUNO DE LOS VEINTE PASOS. '
      + 'CLAUDE.md §6 dice que el candado prohibe ocho cosas «con fallo de build» y no habia tal '
      + 'fallo: al correrlo salieron DIECIOCHO infracciones, dieciseis desde la v1.123.0. La causa '
      + 'es que `pruebas/**` en flat config casa solo el de la raiz, no `componentes/pruebas/`. Y su '
      + 'propio guion SALIA EN VERDE CUANDO ESLINT NO PODIA EJECUTARSE —contaba cero y daba por '
      + 'bueno—, que es el defecto que este repositorio persigue dentro del candado que comprueba el '
      + 'candado. Ahora ESLint es el paso veintiuno. '
      + 'Y EN EL COMPONENTE, CUATRO FORMAS DE MOVER PERMISOS QUE NADIE VEIA. Una es REGRESION '
      + 'PROPIA: `baseDe` preguntaba «hay privilegios con columna?» en vez de «existe una columna '
      + 'que se llame como el base?», asi que un modulo de ids `ver`/`editar` con columnas '
      + '`consultar`/`modificar` se VACIABA ENTERO —tambien en lista, donde antes del R151 '
      + 'funcionaba—. Otra la encontro una prueba escrita para otra cosa: LOS DOS PUNTOS FIJOS '
      + 'ESTABAN SEPARADOS Y NO SE REALIMENTABAN, y el comentario del segundo decia con estas '
      + 'palabras «va dentro del punto fijo y no despues» estando despues; con el base de un recurso '
      + 'cerrado, lo que dependia de un privilegio caido SOBREVIVIA. Las otras dos: una clave '
      + 'guardada que ya no es un privilegio declarado viajaba CONCEDIDA —sin interruptor, sin chip '
      + 'y sin contar, y se dispara justo al migrar de lista a matriz, que renombra los ids—, y una '
      + '`clave` repartida entre filas encendia al compañero en pantalla sin que viajara. '
      + 'Y LO QUE LA MATRIZ NO DECIA: una fila que no concede nada lo confiaba todo a un filete de '
      + 'color —SC 1.4.1— mientras la lista lleva su frase desde el R144; y con varios modulos, dos '
      + 'sedes con una fila «Contratos» daban cuatro interruptores con DOS PARES DE NOMBRES '
      + 'ACCESIBLES IDENTICOS, porque `headers` sustituye a la asociacion por `scope` y el modulo no '
      + 'entraba. La regla 25 se cumplia mirando la pantalla y no sin verla. '
      + 'CIFRAS QUE MENTIAN, todas verificadas con su comando: el catalogo decia «las 39 paginas» '
      + 'con SETENTA —desfasado desde la v1.14.0, ciento catorce versiones—, «los otros cuarenta y '
      + 'cinco» iconos con 55, y el alto del marco «hoy 54px» con 64 entregados y la lateral «58» '
      + 'con 56: las dos propuestas YA se habian aplicado y el catalogo seguia pidiendolas, con un '
      + 'titular que hablaba de «tres medidas» cuando queda una. AHORA SE MIDEN DE LA HOJA QUE '
      + 'VIAJA. `ACTUALIZAR.md` mandaba a DOS ETIQUETAS QUE NO EXISTEN —`v1.49.0` y `v1.50.0`, '
      + 'cuando el salto es de la v1.38.0 a la v1.51.0— contradiciendo a su propia linea anterior, '
      + 'daba «127 exportaciones» con 131 en una frase que presumia de que esas cifras «no estan '
      + 'escritas a mano», y decia «los TREINTA componentes» con 34. El LEEME del ZIP contaba 34 a '
      + 'mano ocho lineas debajo del aviso que explica como se descubrio que ese mismo §6 llevaba '
      + 'ochenta y siete versiones mintiendo: ahora se cuenta. Y `memoria/03-al-clonar.md`, EL '
      + 'PRIMER ARCHIVO QUE LEE UN CLON NUEVO, mandaba parar sobre un repositorio sano: «178 pares, '
      + '138 bloqueantes» con 186/146, «los ocho candados» con diecisiete, y «Docker requiere '
      + 'autorizacion expresa» con la autorizacion permanente desde el 2026-08-10. '
      + 'Tres reglas nuevas —26, 27 y 28— y 71 pruebas en el archivo de la matriz. Y los `describe` '
      + 'DEJAN DE LLEVAR NUMERO DE REGLA: el candado del contrato los contaba como respaldo, asi que '
      + 'las tres reglas nuevas salian «probadas» por el numero de un bloque. El numero va en cada '
      + 'prueba, que es donde se puede decir la verdad sobre que regla sostiene.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'LO QUE YA NO ES UN PRIVILEGIO DECLARADO DEJA DE APLICARSE. `privilegiosEfectivos` '
      + 'descartaba solo lo que conocia y copiaba el resto tal cual, asi que una clave de un '
      + 'permiso retirado hace versiones seguia viajando CONCEDIDA. Ahora no. Si su backend '
      + 'dependia de recibir claves que el panel ya no declara, las dejara de recibir — el mapa '
      + 'COMPLETO las sigue conservando, que es R98: lo que cambia es el segundo argumento de '
      + '`onCambio`.',
      'CON UN MODULO COLOCADO POR COLUMNAS, EL `base` SE RESUELVE POR COLUMNA. Si declara '
      + '`columna` en sus privilegios Y una de esas columnas se llama como su `base`, manda el '
      + 'privilegio de esa columna en cada fila, no el que tenga ese `id`. Antes se resolvia '
      + 'siempre por id. Si tiene un privilegio cuyo `id` coincide con el nombre de una columna y '
      + 'esperaba que mandara el, ahora manda el de la columna.',
      'LA CELDA DE LA MATRIZ EMITE MAS `headers` CUANDO HAY VARIOS MODULOS, y el encabezado de '
      + 'fila lleva una linea de texto para el lector cuando esa fila no concede nada. Si su '
      + 'producto leia `.pm-nom` esperando SOLO el nombre, use `.pm-nom-txt`.',
    ],
  },
  {
    v: '1.128.0', fecha: '2026-09-18',
    que: 'R151 · el panel de privilegios se presenta como MATRIZ, y es el mismo componente',
    porque:
      'NUNCA NOS LO PIDIERON, Y ESA ES LA PARTE QUE IMPORTA. Control Administrativos V2.0 fue a '
      + 'adoptar el panel y su pantalla de permisos es una REJILLA: recursos en filas, acciones en '
      + 'columnas. Lo escribieron con una honestidad que conviene dejar citada — «habeis hecho siete '
      + 'cosas sobre una premisa que no os aclaramos». La forma del componente era una decision de '
      + 'producto que no estaba escrita en ninguna parte, y las diecisiete reglas anteriores se '
      + 'construyeron encima de ella sin que nadie la pusiera por delante. '
      + 'ENTRA PORQUE NO ES SUYO. Filas = recursos y columnas = acciones es el patron estandar de '
      + 'una pantalla de permisos, y lo que la lista NO PUEDE HACER no es comodidad: la lista '
      + 'responde «que puede hacer este cargo con Contratos» y solo la matriz responde «QUIEN PUEDE '
      + 'EDITAR», que se lee hacia abajo y es la revision periodica que a ellos les exige la norma. '
      + 'ES EL MISMO COMPONENTE, NO UN HERMANO. `presentacion="matriz"` con `columnas`, y no un '
      + '`MatrizPrivilegios` al lado. Un hermano habria sido DOS VERDADES sobre quien puede que, y '
      + 'la primera vez que las reglas 1-17 cambiaran solo cambiaria una. Para garantizarlo, el '
      + 'estado de cada privilegio —dado, no repartible, falta un `depende`, arrastra el base, '
      + 'apagado— se resolvia dentro de la funcion que dibuja la fila y se SACO a un sitio unico: lo '
      + 'unico que cambia entre lista y matriz es donde se pinta. Ellos mismos pusieron el criterio: '
      + '«lo que no queremos es reimplementar `depende` y los cuatro estados por nuestra cuenta otra '
      + 'vez: eso es exactamente de lo que veniamos huyendo». '
      + 'SE EMITE UNA `<table>` DE VERDAD, con `<th scope="col">` y `<th scope="row">`. Doscientos '
      + 'interruptores en una rejilla de `<div>` son una pantalla que solo se puede usar mirandola. '
      + 'Y CADA INTERRUPTOR SE LLAMA POR SU CRUCE: `Interruptor` gana `etiquetaOculta`, asi que el '
      + 'lector dice «Contratos · Editar» en vez de anunciar doscientas veces «Editar». '
      + 'NACE `noAplica`, EL CUARTO MOTIVO, con motivo obligatorio. Omitir el privilegio no es lo '
      + 'mismo que decir que no aplica: omitiendo, quien reparte nunca se entera de que esa accion '
      + 'existe para otros recursos, y pregunta por que le falta. La celda SIN privilegio declarado '
      + 'se distingue de las cuatro y no dice nada. No se concede: `privilegiosEfectivos` lo limpia '
      + 'como a los otros tres, porque contar una accion que no existe haria que un cargo pareciera '
      + 'incompleto por algo que no depende de nadie. '
      + 'LAS FILAS LAS NOMBRA EL MODULO —`filas`—, que su propuesta no cubria: repartian los '
      + 'privilegios entre filas sin decir de donde salia el nombre de cada fila, y sin eso el '
      + 'encabezado de fila no tiene casa. '
      + 'LA PRIMERA COLUMNA SE ANCLA, que es el R142 otra vez y por eso se reusa el PATRON y no el '
      + 'codigo: fondo propio —una celda pegajosa transparente deja ver pasar el texto de debajo—, '
      + 'suelo Y TECHO —en una tabla mas ancha que su caja `width` es una sugerencia, y ahi se midio '
      + 'una rendija de 7 px en Chrome—, y el hover DESPUES del rayado, que empatan en especificidad '
      + 'y decide el orden. '
      + 'OCHO REGLAS NUEVAS DE CONTRATO —18 a 25— CON 54 PRUEBAS, y las tres ultimas las escribieron '
      + 'DOS AUDITORIAS ADVERSARIAS antes de publicar. Lo que encontraron es lo que mas sirve contar. '
      + 'UNO · CON `filas` Y EL `base` POR OMISION, EL MODULO ENTERO VIAJABA VACIO. `base` se buscaba '
      + 'por id literal, y con varios recursos por modulo los ids son unicos —`trab-ver`, `cont-ver`— '
      + 'asi que NUNCA existia uno llamado `ver`: `privilegiosEfectivos` devolvia `{}` pasara lo que '
      + 'pasara con los interruptores, y con un backend de juego completo eso BORRA permisos que nadie '
      + 'retiro. Es el daño exacto que el R150 cerro, reabierto por la puerta de al lado. Nadie lo veia '
      + 'porque las cuatro invocaciones de matriz que existian —tres pruebas y el catalogo— pasaban '
      + '`base={null}`: EL CAMINO POR OMISION NO LO EJERCIA NADIE. Ahora `base` nombra la COLUMNA base '
      + 'y manda sobre SU fila. '
      + 'DOS · «ES EL MISMO CODIGO» ERA CIERTO AL PIE DE LA LETRA Y FALSO EN SU PROPOSITO. La matriz '
      + 'consumia cuatro de los seis campos que el calculo devuelve y tiraba `conQuien` (R99) y '
      + '`arrastraElBase` (R149), y no pasaba `ayuda` (R148) a la celda: tres reglas ya escritas que la '
      + 'lista cumplia y la matriz no. No eran dos logicas — era una logica y DOS PANTALLAS DICIENDO '
      + 'COSAS DISTINTAS sobre quien puede que, que es justo lo que se queria evitar. Y de paso se vio '
      + 'que `Interruptor` NUNCA ato su `ayuda` al control: un lector leia «Editar, interruptor, '
      + 'desactivado» y se dejaba el porque, en la lista tambien, desde que R148 la puso ahi. '
      + 'TRES · CINCO FORMAS DE PERDER UN PRIVILEGIO SIN UN SOLO AVISO —sin `columna`, con una '
      + '`columna` o una `fila` que no existen, dos en la misma celda, o `fila` sin `filas`— y en dos '
      + 'de ellas EL PERMISO SEGUIA CONCEDIDO y viajando al backend: activo, y ausente de la pantalla '
      + 'donde se revisa. El componente gritaba cuando faltaban `columnas` y callaba cuando se evaporaba '
      + 'un permiso. '
      + 'CUATRO · «QUINCE MUTACIONES, QUINCE EN ROJO» ERA CIERTO Y NO ERA COBERTURA. Sobrevivian 23, y '
      + 'la peor dejaba la matriz SIN PODER RETIRAR UN PERMISO: ninguna de las trece pruebas pulsaba un '
      + 'interruptor ENCENDIDO. Se paso de 13 pruebas a 54 y se volvieron a mutar una a una. '
      + 'Y CIFRAS: la memoria decia «1071 pruebas en 54 archivos» con 1117 en 55, «177 unidades» con '
      + '178 y «60 trazos» con 62; y el catalogo decia «el contrato tiene diecisiete» con veinticinco '
      + 'escritas, en el mismo parrafo que advierte que «una lista cerrada con numero en el titulo es '
      + 'una lista que envejece». AHORA ESA CIFRA SE CUENTA DEL CONTRATO. El panel estrena ademas su '
      + 'bloque de «copia esto», que no tenia ninguno.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'EL TIPO `NoRepartible` GANA UN CUARTO MIEMBRO. Si su codigo hace un `switch` exhaustivo '
      + 'sobre `cerrado.tipo` con una rama `never`, deja de compilar hasta que contemple '
      + '`noAplica`. No afecta a quien solo pase los valores.',
      'LAS CLASES `.pm-*` SON NUEVAS EN LA HOJA. Si su producto ya usaba ese prefijo por su '
      + 'cuenta, ahora compite con reglas del sistema que antes no existian.',
      'Y LA LISTA TAMBIEN CAMBIA, aunque no usen la matriz. Aqui decia que la presentacion en '
      + 'lista es «byte a byte la de la v1.127.0» y DEJO DE SER CIERTO al arreglar el R151; se '
      + 'corrige antes de publicar. Son tres cosas, las tres a favor: `Interruptor` ata su `ayuda` '
      + 'al control con `aria-describedby` —hasta ahora el texto se pintaba al lado y NINGUN '
      + 'atributo lo unia al interruptor, asi que un lector decia «Editar, interruptor, '
      + 'desactivado» y se dejaba el porque, desde que R148 lo puso ahi—, y por eso `.sw-ayuda` '
      + 'gana un `id`: si su hoja la apuntaba por posicion, mirelo. `.pp-no-noAplica` estrena '
      + 'color: sin el, el icono de «no aplica» era el MAS destacado de los cuatro. Y el aviso de '
      + 'que encender arrastra el base (R149) vuelve a salir en modulos colocados por columnas, '
      + 'donde el calculo viejo lo perdia.',
    ],
  },
  {
    v: '1.127.0', fecha: '2026-09-18',
    que: 'Garantizar entrega contra promesa — y lo que el LEEME, la guia y el catalogo llevaban anos diciendo mal',
    porque:
      'ESTA VERSION NO ANADE NADA. Es lo que salio al preguntar en serio si lo que se ENTREGA es lo '
      + 'que se PROMETE, y la respuesta fue que en el codigo si y en los documentos no. Los veinte '
      + 'pasos estaban en verde todo el tiempo. '
      + 'EL LEEME DEL ZIP DECIA QUE LOS COMPONENTES DE REACT «TODAVIA NO EXISTEN». Es el PRIMER '
      + 'documento que abre quien recibe la entrega, y lo decia desde la v1.39.0: ochenta y siete '
      + 'versiones afirmando que lo mas grande del paquete no esta. Dentro van 34 componentes, su '
      + 'hoja y su contrato. Y arrastraba cuatro cosas mas: el inventario del §2 no listaba '
      + '`componentes/`, `componentes.css` ni `comportamiento.md`; el §3 «Como se implementa» no '
      + 'importaba la hoja EN NINGUN PASO —quien lo siguiera al pie de la letra montaba los '
      + 'componentes sin estilo—; la Ruta A del §5 mandaba reemplazar solo `tokens/` y `candado/`, '
      + 'dejando los componentes congelados en la version vieja, que es justo lo que cambia casi '
      + 'siempre; y decia «12 archivos, 35,4 kB» y «la instalacion completa no esta probada de punta '
      + 'a punta», las dos falsas. La cifra AHORA SE CUENTA: una cifra a mano dentro de un documento '
      + 'generado es la unica parte que envejece. '
      + 'ACTUALIZAR.md SE CONTRADECIA CONSIGO MISMO en la misma seccion: «Las dos vias NO entregan lo '
      + 'mismo» cuatro parrafos antes de «Las dos vias entregan lo mismo». Era el texto viejo que la '
      + 'correccion del 2026-09-11 no borro. Mas «79 archivos» cuando son 82, y «quince candados '
      + 'dentro de dieciocho pasos» cuando son diecisiete dentro de veinte — y el CLAUDE.md del '
      + 'MISMO paquete decia veinte: dos documentos de una version dando numeros distintos. '
      + 'Y DOS REQUISITOS DE COMPILACION SIN DOCUMENTAR, medidos con tsc sobre el paquete instalado: '
      + 'sin `@types/node` salen NUEVE errores —los avisos de desarrollo leen `process.env`— y sin '
      + '`DOM.Iterable` otros tres. Next los trae por omision, asi que nadie los habia visto; un '
      + 'proyecto Vite si choca. '
      + 'EL CATALOGO PUBLICABA COMO ABIERTOS DOS DEFECTOS YA CERRADOS, con sus cifras: que los cuatro '
      + 'bloqueados salen del tabulador (R146 lo resolvio) y que `.pp-sin-base` baja al 50 % de '
      + 'opacidad dejando el nombre a 2,07:1 (R144 lo quito). Los dos llevaban meses ahi escritos '
      + 'como «queda abierto» — y fue leyendo esa pagina como el equipo los encontro. '
      + 'Y LA MAQUETA DEL PANEL ENSENABA EL DEFECTO QUE R148 CERRO: un privilegio concedido y '
      + 'deshabilitado contado como «sin permisos» y «0 de 3», que es literalmente lo que la regla 15 '
      + 'prohibe. Mas un conteo que contaba lo cerrado, una cabecera sin `pp-tags` —con lo que la '
      + 'rejilla de cuatro columnas se descuadra—, chips que no correspondian a ninguna fila, el '
      + 'nombre accesible de la fila bloqueada con un solo id cuando el componente emite dos, un '
      + 'privilegio cerrado dibujado con el arbol del Interruptor en vez del suyo, los niveles '
      + 'colgando del cuerpo en vez de su privilegio, y `sg-tit`, una clase QUE NO EXISTE. '
      + 'LA TABLA DE REGLAS DEL PANEL ESTABA PARTIDA: un `---` suelto entre la 14 y la 15 cerraba la '
      + 'tabla en Markdown, asi que las tres reglas de la v1.126.0 se leian como texto con tuberias. '
      + '`verificar-contrato` no lo ve porque cuenta con una expresion regular. '
      + 'Y LA v1.125.0 NO EXISTE: se commiteo, una auditoria la paro y se corrigio antes de '
      + 'etiquetar. El informe que salio al equipo afirmaba que «existe y esta etiquetada» SIN '
      + 'HABERLO COMPROBADO, y la guia le dedicaba una fila como si fuera instalable. Corregido en '
      + 'los cuatro sitios. '
      + 'LO QUE SI SALIO LIMPIO, y conviene decirlo: se resolvieron las dos hojas sobre el MARCADO '
      + 'QUE LOS COMPONENTES EMITEN —no el del catalogo, que es lo que `verificar-promesa` ya hace— '
      + 'en el panel, la tabla anclada, el rango con tope y los diez chips: 227 elementos, 101.696 '
      + 'propiedades a cuatro anchos, CERO divergencias. Y la instalacion por las dos vias coincide '
      + 'byte a byte con la etiqueta.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'NADA DEL CODIGO CAMBIA. Esta version toca documentos y la maqueta del catalogo; los '
      + 'componentes, la hoja y los tokens salen identicos a los de la v1.126.0.',
      'EL LEEME DEL ZIP Y `ACTUALIZAR.md` DICEN AHORA COSAS DISTINTAS de las que decian, y varias '
      + 'son correcciones de afirmaciones falsas. Si su equipo se guio por el §3 del LEEME y no '
      + 'importa `componentes.css`, los componentes le estan saliendo SIN ESTILO: ese paso faltaba.',
      'SI ACTUALIZAN COPIANDO CARPETAS (Ruta A del LEEME), ahora son CUATRO y no dos: hay que '
      + 'reemplazar tambien `sistema/componentes/` y `componentes/`. Con dos, los componentes se '
      + 'quedaban en la version vieja.',
      'SU `tsconfig` NECESITA `@types/node` y `DOM.Iterable`. Si compila con Next ya los tiene; si '
      + 'no, son doce errores de tipos que hasta ahora no estaban documentados.',
    ],
  },
  {
    v: '1.126.0', fecha: '2026-09-17',
    que: 'R148, R149 y R150 — las tres que BLOQUEABAN la adopcion del panel, y lo que una auditoria encontro muerto en la 1.125.0',
    porque:
      'LAS TRES SE RESUMEN EN UNA FRASE SUYA: «con ellas abiertas, adoptar el panel significa repartir '
      + 'permisos que nadie concedio y borrar permisos que nadie retiro». Y las tres salieron de LEER, '
      + 'no de una pantalla rota. '
      + 'R148 · NO SE PODIA ENSENAR UN PRIVILEGIO CONCEDIDO QUE TU NO PUEDES REPARTIR. Lo unico por '
      + 'fila era `cerrado`, y `cerrado` SUSTITUYE EL INTERRUPTOR POR UN CHIP: el on/off desaparece. '
      + 'Un cargo con `personal.editar` concedido se veia como si no lo tuviera solo porque quien '
      + 'mira no puede repartirlo — la pantalla mentia sobre lo unico que existe para responder—, y '
      + 'ademas el «4 de 6» contaba de menos. Entra `deshabilitado` en `Privilegio`: es `soloLectura` '
      + 'por fila, SIGUE CONTANDO, y se apaga con `aria-disabled` y no con `disabled`, asi que se '
      + 'alcanza con teclado y su estado se lee. '
      + 'R149 · EL `base` CONCEDIA DE REBOTE Y NADIE LO DECIA. Su servidor no exige `leer` para nada, '
      + 'asi que el panel escribiria `personal.leer` cuando alguien solo toco «Editar». Y el dano no '
      + 'es «conceder de mas»: su PUT es de juego COMPLETO y tienen una regla anti-escalada, asi que '
      + 'un `ver` de rebote que el repartidor no posee hace que el servidor RECHACE EL GUARDADO '
      + 'ENTERO con 403 — se pierde tambien el interruptor que la persona si queria cambiar. Un '
      + 'efecto invisible convertia una accion legitima en un error. De sus dos salidas se toma la '
      + 'primera: se DICE en la etiqueta, que es lo que `clave` ya hacia con su «va con X y Y». El '
      + 'patron existia y a esto no se le habia aplicado. '
      + 'R150 · `privilegiosEfectivos` BORRABA EN SILENCIO Y SU `base` NO SEGUIA AL DEL PANEL. El '
      + 'tercer parametro era `= ver` e independiente del componente: montar el panel con '
      + '`base={null}` y llamarla sin tercer argumento VACIABA TODOS LOS MODULOS SIN `ver`, con las '
      + 'dos llamadas validas y sin que tipos ni contrato avisaran. Ahora `onCambio` entrega DOS '
      + 'cosas —el mapa y lo efectivo, calculado con el base que el panel tiene— y el parametro '
      + 'pierde su valor por omision: la combinacion pasa a ser un ERROR DE COMPILACION. Rompe en '
      + 'voz alta, que es lo contrario de como rompia antes. Y se dice lo que faltaba: LO EFECTIVO '
      + 'PUEDE SER UN BORRADO — un modulo sin su base sale como {} y con un PUT de juego completo '
      + 'eso borra sus filas—. '
      + 'Y LO QUE UNA AUDITORIA ADVERSARIA ENCONTRO EN LA v1.125.0 ANTES DE PUBLICARLA, que es la '
      + 'parte que mas ensena. EL ENTREGABLE DEL R145 ESTABA MUERTO: `:nth-child(n+3)` cuenta como '
      + 'CLASE, asi que la regla que oculta (0,3,0) le ganaba a la que ensena (0,2,0) y el «+N» —que '
      + 'siempre cae en posicion tercera o mas— NO SE VEIA EN NINGUN ANCHO. Medido en los siete. '
      + 'Y LOS VEINTE PASOS SALIAN EN VERDE por una razon que vale para todo el sistema: `casa()` '
      + 'descartaba TODO selector con un `+` o un `~` —«hermanos: no se soportan»— sin mirar si '
      + 'estaba dentro de un parentesis. El sistema estreno su primer `nth-child(n+…)` y lo metio '
      + 'justo en el punto ciego de CUATRO candados, porque verificar-promesa, -altura y '
      + '-tono importan ese motor. Ahora se enmascaran los parentesis antes de buscar el combinador, '
      + 'y lo que de verdad se salta SE CUENTA Y SE IMPRIME: un limite declarado en un comentario '
      + 'que nadie imprime es un limite que nadie conoce. '
      + 'Y DOS REGRESIONES DEL R144: al subir el aviso bajo la fila del base se colgo de que esa fila '
      + 'EXISTA, asi que un modulo que no declara el privilegio base se quedaba entero acarrilado en '
      + 'naranja SIN UNA LINEA que dijera por que; y un `base` declarado dentro de un GRUPO recibia '
      + 'el carril sobre si mismo, porque ahi `esBase` iba fijo en false. Mas el carril pegado a ras '
      + 'del borde de la tarjeta bajo 560px —medido a 0,00— y el chip «necesita otro permiso» fuera '
      + 'del nombre accesible, que con `aria-labelledby` presente deja de anunciarse (SC 2.5.3). '
      + 'Y UNA CIFRA QUE SOLO VIVIA EN UN MENSAJE DE COMMIT: el 14,33:1 del nombre tras quitar la '
      + 'opacidad no estaba en ningun archivo del repositorio. Ahora esta en la regla 11, con su par '
      + 'y su superficie. '
      + 'Y UNA SEGUNDA AUDITORIA SOBRE ESTA MISMA VERSION, porque encontro CUATRO DEFECTOS DE DATOS '
      + 'que habrian llegado a su base de datos. `privilegiosEfectivos` leia el mapa CRUDO para '
      + 'decidir el base, y el propio base puede caerse despues —por `cerrado` o por un `depende` '
      + 'sin resolver—: el modulo no se vaciaba y VIAJABA SIN SU BASE. El dependiente de un cerrado '
      + 'sobrevivia sin su dependencia, porque `faltaDepende` tampoco miraba lo ya limpiado: quitar '
      + 'una cosa puede tumbar a la siguiente, y eso es un PUNTO FIJO, no una pasada. `deshabilitado` '
      + 'apagaba SOLO el interruptor de su fila, y los cuatro caminos indirectos —la clave '
      + 'compartida, la cadena de `depende`, el arrastre del base y los NIVELES— lo ignoraban: el '
      + 'panel concedia por debajo lo que habia marcado como no concedible. Y el arrastre se escribia '
      + 'sobre un privilegio que el modulo NO DECLARA, porque `find(...)?.cerrado` sobre algo '
      + 'inexistente da undefined: el panel INVENTABA el permiso, y encima no lo anunciaba porque '
      + 'R149 si exigia que existiera — decia una cosa y hacia otra. '
      + 'Ademas, el arreglo de `casa()` habia cambiado «no se» por UNA RESPUESTA EQUIVOCADA: '
      + '`:nth-child` se borraba del selector en vez de evaluarse, asi que el motor afirmaba que los '
      + 'dos primeros chips tambien desaparecen en movil, lo contrario del contrato del R145. Ahora '
      + 'las pseudoclases que cuentan hermanos se descartan Y SE DICEN. Cuatro mutaciones sobrevivian '
      + 'a la bateria —el segundo argumento de onCambio entre ellas— y las cuatro tienen ya su '
      + 'prueba.',
    tokens: { alta: [], baja: [] },
    rompe: [
      '`privilegiosEfectivos` EXIGE SU TERCER PARAMETRO. Quien la llamaba con dos argumentos tiene '
      + 'ahora un error de compilacion. Es deliberado: el valor por omision `ver` era independiente '
      + 'del `base` del panel, y con `base={null}` la llamada corta VACIABA todos los modulos sin '
      + '`ver` EN SILENCIO. La migracion es escribir el mismo `base` que se le pasa al panel — o '
      + 'mejor, dejar de llamarla y usar el segundo argumento de `onCambio`.',
      '`onCambio` RECIBE UN SEGUNDO ARGUMENTO: lo efectivo. Quien declare un solo parametro no '
      + 'tiene que tocar nada.',
      'LA ETIQUETA DE UN PRIVILEGIO PUEDE LLEVAR AHORA «· enciende tambien «X»». Cambia el NOMBRE '
      + 'ACCESIBLE del interruptor, asi que una prueba que busque por igualdad exacta —`{ name: '
      + '"Editar" }`— deja de encontrarlo. Solo aparece cuando el arrastre va a ocurrir de verdad.',
      'AL SUBIR EL AVISO BAJO LA FILA DEL BASE, la ultima fila de un modulo sin grupos DEJA DE SER '
      + '`:last-child` —el aviso pasa a serlo— asi que `.pp-priv:last-child{border-bottom:0}` ya no '
      + 'la alcanza y GANA una linea inferior que antes no tenia. Cambia el dibujo de todos los '
      + 'modulos sin base, se pidiera o no. Esta lista lo decia AL REVES —«pierde su linea»— y lo '
      + 'cazo una auditoria midiendolo.',
      'EL NOMBRE ACCESIBLE DE LA FILA BLOQUEADA POR `depende` CAMBIA: pasa de «Carga masiva» a '
      + '«Carga masiva necesita otro permiso», porque el chip visible tenia que entrar en el nombre '
      + '(SC 2.5.3). Una prueba de accesibilidad o e2e que la busque por nombre EXACTO deja de '
      + 'encontrarla.',
      'BAJO 560 px LAS FILAS DE UN MODULO SIN BASE SE DESPLAZAN 6 px a la izquierda, para que el '
      + 'carril no quede a ras del borde de la tarjeta. El texto no se mueve.',
      'BAJO 900 px LA CABECERA ENSENA DOS CHIPS Y UN «+N», y la cabecera crece una linea. La '
      + 'v1.125.0 NO SE LLEGO A PUBLICAR —se commiteo con el «+N» muerto por especificidad y una '
      + 'auditoria lo caza antes de etiquetar—, asi que nadie pudo instalarla: lo del R144 al R147 '
      + 'entra con esta.',
      'LA FILA BLOQUEADA POR `depende` ANUNCIA AHORA TAMBIEN SU CHIP: el nombre accesible pasa de '
      + '«Carga masiva» a «Carga masiva necesita otro permiso».',
    ],
  },
  {
    v: '1.125.0', fecha: '2026-09-17',
    que: 'R144 a R147 — las cuatro que Control Administrativos encontro al ir a ADOPTAR el panel de privilegios',
    porque:
      'CUATRO DE LAS CUATRO SALIERON DE LEER EL CONTRATO, no de una pantalla rota. El panel nacio '
      + 'por peticion suya —R97, v1.72.0— y llego a su forma actual en la v1.91.0; NUNCA LO '
      + 'ADOPTARON. Su pantalla sigue siendo una tabla a medida de 27x7 con seis apanos, y cinco de '
      + 'los seis son cosas que el panel ya resuelve. Eso es lo que hay que leer de este '
      + 'requerimiento: un componente entregado y no adoptado durante dos meses es un componente '
      + 'que no se entrego del todo. '
      + 'Y DOS DE LAS CUATRO LAS LLEVABA DECLARADAS ABIERTAS EL PROPIO SISTEMA desde la v1.91.0, sin '
      + 'que nadie las cerrara. Declarar no es arreglar; declarar y no volver es una deuda que '
      + 'envejece sola. '
      + 'R144 · `.pp-sin-base` APAGABA A MEDIAS: opacidad al 50 % con el nombre a 2,07:1 y el icono '
      + 'a 2,03:1 Y LOS INTERRUPTORES AUN PULSABLES, asi que la excepcion de WCAG para controles '
      + 'inactivos no aplicaba. Las dos cifras son NUESTRAS, de la entrada de la v1.91.0. Lo que '
      + 'convierte la deuda en urgente es el dato que traen ellos: «sin base» NO ES UN CASO RARO, ES '
      + 'EL ESTADO INICIAL DE LA PANTALLA — repartir privilegios a un cargo empieza, por definicion, '
      + 'con los diez modulos sin su «ver» concedido, asi que abrir un cargo nuevo era abrirlo '
      + 'ENTERO a 2,07:1. La senal era correcta y el canal no: ahora es un CARRIL de 3px en '
      + 'aviso-acento, el mismo del aviso que hay encima, y ninguna relacion de contraste se toca. '
      + 'De las tres salidas que ofrecian, NO se toma la de bloquear las filas: encender algo antes '
      + 'de conceder el base es legitimo y bloquearlo le quitaria a quien reparte el orden en que '
      + 'quiere trabajar. Y el aviso pasa a ir JUSTO DEBAJO DEL BASE: estaba despues de las seis '
      + 'filas que describe, asi que se leian seis permisos antes de enterarse de que ninguno se '
      + 'aplica. Se intercala conservando el orden de la lista. '
      + 'R145 · BAJO 900 px SE IBA LA RESPUESTA Y SOBREVIVIA EL NUMERO. El comentario que lo '
      + 'justificaba —«el conteo 4 de 6 dice lo mismo en una linea»— era FALSO: dice CUANTOS, no '
      + 'CUALES. Y el argumento que lo vuelve grave es suyo: el acordeon plegado ES la vista de '
      + 'repaso, asi que en el telefono habia que abrir los diez modulos uno por uno para responder '
      + '«que puede hacer este cargo» — justo el trabajo que el plegado venia a ahorrar. De las dos '
      + 'cosas de la cabecera se conservaba la que no lleva informacion. Ahora bajan a una SEGUNDA '
      + 'LINEA con los dos primeros y un «+N». El resumen lo emite el componente SIEMPRE y lo ensena '
      + 'solo la hoja: un componente no puede preguntar cuanto mide la pantalla sin medir, y medir '
      + 'para decidir marcado es lo que hace que el servidor y el navegador pinten cosas distintas. '
      + 'R146 · LOS CUATRO BLOQUEADOS SALIAN DEL ORDEN DE TABULACION, y la v1.91.0 ya lo dejo '
      + 'escrito como «defendible en tres, DISCUTIBLE EN EL CUARTO». Ellos traen el dato que decide '
      + 'el cuarto: el bloqueado por `depende` es el unico TRANSITORIO — se desbloquea SIN RECARGAR '
      + 'en cuanto se enciende el otro—, asi que quien reparte con teclado veia aparecer en el '
      + 'recorrido una fila que un segundo antes no podia alcanzar, sin nada que lo anunciara, y no '
      + 'tenia forma de llegar a ella para saber que le falta. Se emite como `role=switch` con '
      + '`aria-disabled` Y NO `disabled` —la misma decision del calendario en el R139: apagado de '
      + 'verdad vuelve a salir del recorrido—, con su nombre, su motivo y su anillo de foco. Los '
      + 'otros tres son estables y son texto: quedarse fuera es correcto ahi. '
      + 'R147 · ACTUALIZAR.md DECIA LO CONTRARIO QUE EL CODIGO sobre `depende` y `base`. La '
      + 'correccion se registro en la v1.91.0 y la guia conservo el texto viejo dos meses. Iban a '
      + 'programar la cascada contra la frase equivocada, y el error habria sido SILENCIOSO: «a '
      + 'veces el ver se enciende y a veces no». '
      + 'Y DOS QUE MIRARON Y NO PIDIERON, que se anotan porque son ciertas: `modificados` compara '
      + 'solo booleanos —cambiar un nivel no marca el modulo—, y no hay prop de «cargando» ni estado '
      + 'vacio. Las dos quedan declaradas; la segunda se resuelve fuera con EstadoPantalla, que es '
      + 'donde va.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'LAS FILAS SIN BASE DEJAN DE ESTAR AL 50 % DE OPACIDAD y pasan a llevar un filete de 3px a la '
      + 'izquierda. Si su hoja contaba con la opacidad para distinguirlas —o la pisaba para '
      + 'recuperar contraste—, esa regla ya no hace falta. El sangrado del bloque cambia 3px por el '
      + 'filete; el ancho util no cambia.',
      'EL AVISO DE «sin este permiso» YA NO ES EL ULTIMO HIJO DE `.pp-mod-cuerpo`: va justo despues '
      + 'de la fila del base. Quien lo posicionara con `:last-child` o con un margen propio tiene '
      + 'que mirarlo.',
      'LA CABECERA DEL MODULO CRECE UNA LINEA BAJO 900 px: los chips bajan a una segunda fila en vez '
      + 'de ocultarse. Si median la altura de `.pp-mod-cab` en movil, ha cambiado.',
      '`.pp-tags` EMITE UN CHIP MAS, `.pp-tags-mas`, cuando hay mas de dos concedidos. Es invisible '
      + 'en escritorio. Quien recorriera los chips de la cabecera para contar concedidos ahora '
      + 'cuenta uno de mas: filtre por `:not(.pp-tags-mas)`.',
      'LA FILA BLOQUEADA POR `depende` ENTRA EN EL ORDEN DE TABULACION y se anuncia como '
      + 'interruptor deshabilitado. Quien contara paradas de tabulador en esa pantalla tiene una '
      + 'mas por cada dependencia sin resolver. Los otros tres bloqueados no cambian.',
    ],
  },
  {
    v: '1.124.0', fecha: '2026-09-16',
    que: 'R142 — la columna anclada, el nombre que enganaba, y el tope que guardaba un solo extremo',
    porque:
      'R142 · UNA FILA DESPLAZADA NO DICE DE QUIEN ES. Lo pidio Control Administrativos V2.0 con 31, '
      + '22 y 76 columnas sobre la mesa, y el responsable lo resumio: «es lo que haria el movil '
      + 'comodo en vez de solo usable». Con `anclarColumnas={1}` la primera columna VISIBLE se queda '
      + 'quieta al desplazar en horizontal y el resto pasa por debajo. No hizo falta contenedor '
      + 'nuevo: `.tb-envoltura` es el deslizador desde el R49, asi que media solucion llevaba dos '
      + 'anos puesta. '
      + 'EL TRABAJO DE VERDAD ES EL FONDO: una celda pegajosa transparente deja ver pasar el texto '
      + 'de las otras columnas, y como el rayado y el hover pintan el <tr>, sin reglas propias la '
      + 'columna anclada saldria LISA sobre una tabla rayada. Las dos reglas empatan en '
      + 'especificidad (0,3,2) y decide el ORDEN — es el defecto de `.tb-f` contra `.campo` que '
      + 'pario verificar-empate—. El separador es `::after` y no un borde, porque con '
      + '`border-collapse: collapse` los bordes los pinta LA TABLA y no viajarian con la celda; y '
      + '`border-collapse` NO se toca. El filete del hover SE MUDA a la primera anclada: en el borde '
      + 'izquierdo de la fila queda tapado en cuanto alguien desplaza. '
      + 'EL TIPO ES `0 | 1` Y NO `number`, a proposito: anclar la columna N necesita MEDIR lo que '
      + 'miden las N-1 de su izquierda, y el atributo `style` en linea esta prohibido por el candado. '
      + 'Prometer `number` hoy seria publicar una API que no existe, que es el defecto que la '
      + 'v1.122.0 acaba de cerrar en otro componente. '
      + 'Y EN EL TELEFONO TIENE TECHO —44vw con puntos suspensivos—: sin el, un nombre largo con '
      + '`nowrap` ocupa mas que la pantalla y no queda NADA que desplazar. El anclaje habria '
      + 'empeorado justo el caso que vino a arreglar. '
      + 'EL NOMBRE: `columnasFijas` PASA A `columnasSiempreVisibles`. Lo marcaron ellos y tenian '
      + 'razon — «fija» invita a suponer «fija al desplazar», que es lo que hace `anclarColumnas`, y '
      + 'con las dos props juntas la confusion no se queda igual, se DUPLICA. El alias sigue vivo y '
      + 'avisa; las dos con valores distintos fallan a proposito. '
      + 'EL CATALOGO MONTA LA TABLA DE VERDAD. El anclaje reparte TRES clases entre celdas segun '
      + '`numerada` y segun cual sea la ultima anclada: escrito a mano diverge a la primera, y la '
      + 'demo de carton YA divergia —pinta `.tb-orden` donde el componente emite `.tb-th-btn`—. '
      + 'Y AL MONTARLA SALIO UN DEFECTO QUE LLEVABA DESDE LA v1.117.0: el paquete de los componentes '
      + 'vivos es un <script>, React lleva dentro la cadena "<script><\\/script>", y con eso el '
      + 'candado del ELEMENTO daba por «pintada por el guion» —o sea, no comparable— cada clase que '
      + 'el paquete nombrara. Comparaba 148; ahora compara 199. Un candado que se apaga solo segun '
      + 'crece lo que vigila es peor que ninguno, porque el verde se lee igual. Se corta por '
      + 'posicion, no con una expresion regular. Lo delato la deuda de `.ms-ayuda`, que aparecio '
      + 'como «ya no diverge» cuando sigue divergiendo igual. '
      + 'Y `.tb-col-op` DEJA DE VIAJAR: tres reglas de mobiliario del catalogo entregandose como '
      + 'sistema, que ningun componente podia activar —el menu de columnas lo pinta '
      + 'SeleccionMultiple— y que se salvaban porque NINGUNA de las dos clases de `.tb-col-op.fija` '
      + 'se emitia. '
      + 'R139 (continuacion) · EL TOPE GUARDABA UN SOLO EXTREMO. Lo reprodujo el responsable: con '
      + '`maxDias={7}`, eligiendo primero «Hasta» y despues «Desde» salian TREINTA DIAS y el '
      + 'calendario no apagaba NI UN SOLO DIA. El tope miraba `modo === hasta`, asi que guardaba el '
      + 'final y dejaba el principio abierto; su producto tuvo que volver a poner la red que habia '
      + 'quitado para tapar lo que el componente prometia impedir. El argumento con el que nacio la '
      + 'asimetria —que un rango ya pasado no se podria arreglar moviendo su inicio— sigue en pie, y '
      + 'por eso el suelo se calcula CONTRA EL FINAL QUE HAY: los dias posteriores a `hasta` se '
      + 'eligen igual y reinician el rango. La prueba que decia «eligiendo el inicio no puede haber '
      + 'techo» ERA el defecto escrito como garantia: se ha rehecho para sostener lo que hay que '
      + 'sostener, que siempre quede salida, y no una forma concreta de conseguirlo. '
      + 'Y LO QUE ENCONTRARON LAS DOS AUDITORIAS Y EL NAVEGADOR. '
      + 'MIRANDOLO EN CHROME: la N.o anclada salia a 45,24 px con 26 columnas —en una tabla mas '
      + 'ancha que su contenedor, `width` en una celda de tabla ES UNA SUGERENCIA— y quedaba una '
      + 'RENDIJA de 7 px por la que se ve pasar el contenido. Y al reves, con la N.o de cuatro '
      + 'cifras la celda crecia a 55,21 y el nombre se montaba ENCIMA 3,21 px; con cinco, once. '
      + 'Ningun candado podia ver ninguno de los dos: todos miran declaraciones, no cajas. '
      + 'EL SEPARADOR SE PODIA MATAR EN SILENCIO: quitando solo `position: absolute` del `::after` '
      + 'los veinte candados y las once pruebas salian en verde —sin el, el pseudoelemento es una '
      + 'caja EN LINEA y `width: 1px` no aplica—. Lo mismo el `overflow: hidden` del techo movil, '
      + 'que es la propiedad que da efecto a las otras dos, y el `z-index`. '
      + 'Y LA PRUEBA DEL FONDO PASABA POR ACCIDENTE: su ayudante casaba con todo selector que '
      + 'TERMINARA en `.tb-ancla`, asi que se satisfacia con el fondo de otra regla. '
      + 'TODO EL MARCADO DEL R142 QUEDABA FUERA de los candados que comparan catalogo contra '
      + 'entrega —la unica demostracion vive dentro del paquete vivo, que se corta antes de leer—: '
      + 'entran cuatro casos nombrados en verificar-promesa, y se corrige el comentario de vivo.tsx '
      + 'que afirmaba lo contrario. `.tb-f-celda.tb-ancla` PERDIA EL EMPATE contra '
      + '`.tb-fila-filtros .tb-f-celda`: su background no ganaba nunca, que es la declaracion '
      + 'muerta del R87 repetida veinte lineas mas abajo de esa leccion. Y el bloque de «copia '
      + 'esto», el manual y la regla 17ter seguian diciendo `columnasFijas`. '
      + 'EN RangoFecha: la previsualizacion SE RECORTABA AL TECHO y eso era una mentira —con inicio '
      + 'el 1 y tope 7, sobrevolar el 20 pintaba 01→07 y pulsar el 20 no hacia NADA—; ahora un dia '
      + 'fuera de alcance no pinta nada. Y ELIGIENDO EL INICIO NO HABIA PREVISUALIZACION NINGUNA, '
      + 'que con el tope simetrico es un camino de primera clase. Abrir «Desde» con un final lejano '
      + 'dejaba los 61 dias visibles apagados sin una pista: la ventana va ahora al final que hay. '
      + 'El aviso de un periodo rechazado se quedaba pegado tras elegir un rango valido. Un rango '
      + 'INVERTIDO que llega se pintaba sin una palabra. Y el nombre accesible decia «fuera del '
      + 'maximo de 1 dias» y lo decia sobre el dia que uno mismo acababa de poner, sin decir que '
      + 'quien fija el limite es el OTRO extremo.',
    tokens: { alta: [], baja: [] },
    rompe: [
      '`columnasFijas` PASA A LLAMARSE `columnasSiempreVisibles`. NUNCA significo «fija al '
      + 'desplazar» — eso es `anclarColumnas`. La vieja sigue funcionando y avisa en desarrollo; '
      + 'QUIEN NO LA PASE NO TOCA NADA. Pasar las dos con valores DISTINTOS falla a proposito: dos '
      + 'verdades no son una migracion a medias.',
      'SIN `anclarColumnas` NO CAMBIA NI UNA CLASE NI UN PIXEL. Con el, `.tb td` y `.tb-th` admiten '
      + 'ahora `position: sticky` y `z-index`: si su hoja aprieta esas dos con `position` o '
      + '`z-index` propios, GANA LA SUYA y el anclaje no funciona. No es detectable desde aqui, por '
      + 'eso va escrito.',
      'LA COLUMNA ANCLADA LLEVA FONDO EN LA CELDA, no en la fila. Si su hoja pintaba el <tr> con '
      + 'reglas propias contando con que la celda fuera transparente, la anclada dejara de tenirse '
      + 'con ellas.',
      'EL ANCLAJE SE APAGA SOLO, EN SILENCIO, si hay `transform`, `filter`, `perspective`, '
      + '`backdrop-filter` o `contain` en cualquier antepasado entre la celda y `.tb-envoltura`: ese '
      + 'antepasado pasa a ser el bloque contenedor. No hay error y no hay consola. Si su tabla vive '
      + 'dentro de una tarjeta animada, esto les afecta.',
      '`--tb-indice` REEMPLAZA LOS DOS `52px` de `.tb-th-indice` y `.tb-indice`. Quien pisara ese '
      + 'ancho a mano ahora lo pisa UNA vez, en la variable.',
      '`.tb-col-op`, `.tb-col-op:hover` y `.tb-col-op.fija` DEJAN DE VIAJAR. Eran mobiliario del '
      + 'catalogo: el menu de columnas del componente lo pinta SeleccionMultiple, con sus propias '
      + 'clases. Si algun producto las habia copiado a mano, ahora tiene que traerselas.',
      'CON `maxDias`, ELEGIR EL INICIO YA TIENE SUELO cuando hay final puesto. Antes no apagaba '
      + 'ningun dia por ese lado — que es el agujero por el que se colaba un mes entero—. Los dias '
      + 'POSTERIORES al final se siguen eligiendo y reinician el rango, y «Limpiar» sigue vivo.',
    ],
  },
  {
    v: '1.123.0', fecha: '2026-09-16',
    que: 'R143, R141 y el anadido al R139 — el chip pinta el color que ya tenia, y nace el candado que lo vio',
    porque:
      'R143 · CINCO DE LOS DIEZ TONOS DE CHIP ERAN UNO SOLO. Control Administrativos V2.0 lo midio '
      + 'en el navegador: su registro diario clasifica cada fila con cinco estados a la vez y solo '
      + 'encontraban cuatro tonos que se distinguieran. Tenian razon, y era peor de lo que contaban: '
      + 'los cuatro `chip-identidad-N` y `chip-pend` pintaban EL MISMO relleno —`fondo-encabezado`—, '
      + 'a CERO de distancia perceptual. El arreglo del R95 habia pintado el FILETE de cada '
      + 'identidad y dejado el relleno comun, y la decision de «no macizo» es de la regla 3, que es '
      + 'DEL HORARIO: alli una rejilla entera de cajas decorativas ahoga a un bloque de error; en '
      + 'una columna de estado hay UN chip por fila. Se copio sin volver a pensarla. '
      + 'NO ENTRA NINGUN COLOR NUEVO: `identidad-1..4` con `identidad-texto` es el par que el avatar, '
      + 'el punto de leyenda y la portada de la landing ya usaban, verificado a 6,05 · 7,42 · 6,47 y '
      + '7,53:1. El chip era el unico sitio donde la identidad estaba y no se pintaba. Lo pregunto el '
      + 'responsable con estas palabras: «se puede usar un color ya definido?, para que crear otro '
      + 'color». El peor par pasa de 0,0 a 3,5. '
      + 'Y NACE EL CANDADO DEL TONO, que es la leccion de verdad. Los diecinueve anteriores comparan '
      + 'el sistema CONSIGO MISMO —que las dos hojas digan lo mismo, que el catalogo ensene lo que se '
      + 'entrega, que el orden no decida distinto— y los cuatro chips pasaban TODOS, porque los dos '
      + 'lados coincidian perfectamente en pintarlos iguales. Una divergencia no es la unica forma de '
      + 'estar mal: TAMBIEN SE PUEDE ESTAR MAL DE FORMA CONSISTENTE. El de contraste tampoco podia '
      + 'verlo: mide TEXTO SOBRE FONDO y los cuatro lo pasaban a 12,48:1 en claro y 12,19:1 en '
      + 'oscuro, precisamente por ser el '
      + 'mismo. Se mide en CIEDE2000, cuyo umbral de percepcion esta publicado en 2,3; los tonos se '
      + 'leen DEL PROPIO COMPONENTE para que uno nuevo entre vigilado el dia que nace, y el candado '
      + 'vuelve a calcular sobre el HTML entregado TODAS las cifras que el catalogo publica — una '
      + 'cifra publicada que nadie recalcula envejece sola, que es lo que le paso a «34 pruebas» y a '
      + '«los 17 candados». Visto en rojo con tres mutaciones. '
      + 'ANADIDO AL R139 · UN PERIODO QUE NO CABE EN EL TOPE NO SE PINTA. Los cuatro de omision van '
      + 'de un mes a un ano, asi que con `maxDias={7}` los cuatro eran botones que solo sabian dar un '
      + 'aviso. Lo reporto el responsable DESPUES DE QUITARLOS A MANO en su producto, que es la '
      + 'prueba de que sobraban: si hay que quitarlos fuera, es que el componente no los tenia que '
      + 'haber puesto. Y en sus palabras, «cualquiera que use maxDias se va a encontrar con lo '
      + 'mismo». Se ESCONDEN y no se apagan, al reves que los dias: un dia va `aria-disabled` porque '
      + 'su disponibilidad CAMBIA con el inicio elegido y eso hay que explicarlo; un periodo mide '
      + 'siempre lo mismo contra el mismo tope. Si no queda ninguno se va tambien el rotulo. Entra '
      + '`atajosDeDias`, exportada, para que cada producto con tope no reescriba la misma aritmetica '
      + 'de fechas — que es lo que la politica de creacion llama reconstruir. '
      + 'R141 · EL TOPE DE 172 px SE LEVANTA EN MOVIL. A 400 px los campos del filtro de fechas se '
      + 'apilan, el control se estira al ancho y la flecha de union desaparece. Se levanta EL TOPE '
      + 'DEL CONTROL y no solo el del contenedor, que era el arreglo a medias, y el campo de fecha '
      + 'suelto entra por `:not(.fc-campo)`. Resuelto a cuatro anchos y con tres mutaciones en rojo. '
      + 'Y LO QUE ENCONTRARON LAS DOS AUDITORIAS ADVERSARIAS, porque es lo que mas sirve contar. '
      + 'EL CANDADO NUEVO SALIA VERDE DELANTE DEL DEFECTO QUE NACIO PARA CAZAR: resolvia el relleno '
      + 'UNA vez y leia los dos modos DEL TOKEN, asi que una regla `[data-tema=oscuro] .chip…` '
      + '—forma que la hoja ya usa en cuatro sitios— devolvia el R143 entero en oscuro sin que nadie '
      + 'lo viera. Ahora cada modo se resuelve con su <html> colgando de la cadena. Y UN TONO NUEVO '
      + 'PODIA ENTRAR SIN VIGILAR: el mapa de Chip.tsx se leia con una expresion suelta, asi que un '
      + 'valor de dos clases se colaba y el candado seguia diciendo «10 nombres son 10 tonos». Ahora '
      + 'se leen las CLAVES y se exige una clase por tono. LA FORMULA NO TENIA NI UNA PRUEBA y su '
      + 'cabecera decia que si —«los datos de Sharma en probar-candado.mjs», que prueba ESLint y '
      + 'nada mas—: es lo que CLAUDE.md §9 llama fatal, cometido aqui. Entran los 32 pares '
      + 'publicados de Sharma, Wu y Dalal a 1e-4, la simetria sobre los 32 y los anclajes; el del '
      + 'blanco salio en rojo y tenia razon —daba L*=100,000004 con croma 0,014 porque el blanco de '
      + 'referencia no se sacaba de la propia matriz—. Y UNA CIFRA COPIADA DEL VECINO EQUIVOCADO: '
      + 'los cuatro chips pasaban el candado de contraste a 12,48:1 en claro y 12,19:1 en oscuro, '
      + 'no a 12,03:1, que es texto-principal sobre error-fondo y es de otro componente. '
      + 'EN RangoFecha: `atajosDeDias` devolvia el `hoy` recibido CON SU HORA y el redondeo subia a '
      + 'partir de las 12:00, asi que «Ultimos 7 dias» DESAPARECIA A MEDIODIA con maxDias={7} y el '
      + 'ejemplo de la documentacion dejaba el panel vacio media jornada. Las pruebas no podian '
      + 'verlo porque el reloj del banco es medianoche exacta. Arreglado en los dos sitios: la '
      + 'medicion cuenta DIAS y el origen sale a medianoche, cada mitad con su prueba. Un `rango` '
      + 'del producto que LANCE ya no tumba el campo al pintar. `atajosDeDias` sanea su argumento '
      + 'como hace maxDias —0 y negativos daban rangos INVERTIDOS que cabian en cualquier tope—. Y '
      + 'el panel de periodos GANA NOMBRE: el id de su rotulo llevaba desde que nacio sin que nadie lo '
      + 'referenciara. La afirmacion R141 sondeaba 400 y 1280 y nada mas, asi que el corte se podia '
      + 'mover de 640 a 401 CON EL CANDADO EN VERDE; ahora se mide en 640, en 641 y tambien el '
      + '`width`. Los dos bloques de «copia esto» de RangoFecha y TablaDatos NO COMPILABAN: '
      + 'corregidos, y queda declarado que ningun candado mira el texto de un bloque de codigo.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'EL CHIP DE IDENTIDAD DEJA DE SER GRIS. Pasa de `fondo-encabezado` con `texto-principal` a '
      + '`identidad-N` con `identidad-texto`: fondo macizo y texto blanco. La CAJA NO CAMBIA DE '
      + 'TAMANO —el filete se queda del mismo color y las medidas son las de siempre—, pero pesa mas '
      + 'en la pantalla que un chip de estado, y ese es el precio de que se distinga. Si su producto '
      + 'los mezcla en la misma columna con `exito`/`aviso`/`error`/`info` esperando que pesen igual, '
      + 'ahora no pesan igual. El del HORARIO no cambia: alli el color sigue en el filete, a 6 px.',
      'CON `maxDias`, LOS PERIODOS QUE NO CABEN DESAPARECEN DEL PANEL. Quien pase `maxDias` y no '
      + 'toque `atajos` se queda SIN panel de periodos, porque los cuatro de omision son imposibles '
      + 'bajo cualquier tope corto. Es lo que ya estaban haciendo a mano. Para recuperarlo: '
      + '`atajos={atajosDeDias(1, 3, 7)}`. Sin `maxDias` no cambia absolutamente nada.',
      'A 640 px Y POR DEBAJO, EL FILTRO DE FECHAS SE APILA Y OCUPA EL ANCHO. Si su hoja apretaba '
      + '`.fc-campos` o `.fc-campo` con anchos propios para movil, ahora compite con una regla del '
      + 'sistema que antes no existia.',
    ],
  },
  {
    v: '1.122.0', fecha: '2026-09-16',
    que: 'R139 y R140 — RangoFecha se comporta por fin como un campo del sistema',
    porque:
      'Tres huecos anotados del MISMO componente por Control Administrativos V2.0, y los tres son '
      + 'el mismo: RangoFecha era el unico campo del sistema que no se comportaba como un campo. '
      + 'R139 · NO ESTABA CONTROLADO. `useState(desdeProp)` leia la prop UNA VEZ: `desde` y `hasta` '
      + 'eran el valor inicial, no una atadura, asi que devolverle por onCambio un rango corregido '
      + 'NO LO MOVIA. En sus palabras: «esto pasa de avisar a impedir y las lineas se borran» — quien '
      + 'rechaza una seleccion no tenia forma de devolver el valor anterior y solo podia avisar '
      + 'DESPUES de que alguien ya eligio mal. El caso real: su reporte semanal existe por el tope de '
      + '48 h, que es SEMANAL; sobre nueve dias esa columna no significa nada. '
      + 'Ahora mandan, con el patron de plegado/onPlegar del marco: sin pasarlas el componente se '
      + 'gobierna solo. Y EL CALENDARIO SIGUE AL RANGO QUE QUEDA, no al que se pide —encadenar, mover '
      + 'la ventana y CERRAR LA CAPA cuelgan de que el cambio se aplique—: sin eso, controlado y con '
      + 'el producto rechazando, el calendario se cerraba y el valor volvia atras. '
      + 'ENTRA maxDias, que IMPIDE en vez de avisar. Es un numero cualquiera y SIN PASARLO NO HAY '
      + 'TOPE: lo pidio asi el responsable, «si la consulta es maximo 30 dias debe funcionar igual, '
      + 'si es libre sin limite debe funcionar igual». Eligiendo el final, los dias de mas van '
      + 'aria-disabled —y NO disabled: apagado de verdad sale del roving tabindex y quien navega con '
      + 'teclado se queda sin saber por que un dia no responde—. Un rango que LLEGA ya pasado se '
      + 'pinta y se dice, no se recorta: el componente no reescribe un valor que le dieron. Y el tope '
      + 'NUNCA bloquea el gesto que lo arregla. '
      + 'R140 · ENTRAN error Y deshabilitado. El equipo los rodeaba envolviendo el componente en un '
      + 'Campo y apagandolo con pointer-events y opacidad, y ELLOS MISMOS marcaron el problema: '
      + 'APAGAR CON CSS NO SACA EL CONTROL DEL TABULADOR. Quien navega con teclado llegaba a un '
      + 'calendario visualmente apagado, lo abria y elegia una fecha que la pantalla rechaza. Ahora '
      + 'es `disabled` nativo. El error es DEL PAR: marca los dos disparadores y sale una vez, con su '
      + 'icono. Usa `cg-mal`, que es la clase que verificar-altura ya media para este componente y '
      + 'que VIAJABA EN LA HOJA SIN QUE NINGUN COMPONENTE LA EMITIERA —invisible a '
      + 'verificar-promesa-muerta, que solo mira unidades de dos clases o mas—: emitirla PAGA esa '
      + 'deuda en vez de anadir otra. '
      + 'Y EL CATALOGO PUBLICABA UNA API QUE NO EXISTE: su bloque de «copia esto» decia RangoFechas '
      + 'en plural, con etiquetaInicio, etiquetaFin, valor y permitirAbierto. NO COMPILABA, y ningun '
      + 'candado lo miraba porque todos comparan marcado y clases, no el texto del bloque de codigo. '
      + 'Lo irónico es lo util: llevaba versiones prometiendo un `valor` CONTROLADO. R139 no anade API '
      + 'nueva, CIERRA LA QUE ESTA PAGINA YA HABIA PUBLICADO. Y el catalogo no ensenaba NI UN '
      + 'RangoFecha en error ni apagado; ahora ensena los dos.',
    tokens: { alta: [], baja: [] },
    rompe: [
      '`desde` Y `hasta` PASAN DE SEMBRAR A MANDAR. Un producto que hoy las pasa y NO guarda lo que '
      + 'llega por `onCambio` se encontrara el calendario CONGELADO: se pulsa un dia y no pasa nada. '
      + 'La migracion es de una linea —guardar y devolver— y es exactamente lo que el bloque de '
      + 'codigo del catalogo llevaba versiones prometiendo. QUIEN NO LAS PASA NO TIENE QUE TOCAR '
      + 'NADA: sigue gobernandose solo. En desarrollo sale un console.error si se pasan SIN '
      + '`onCambio`, que es el uso viejo detectable con certeza; al que las pasa y las ignora no hay '
      + 'forma de detectarlo, y por eso va escrito aqui.',
      'EL CALENDARIO SIGUE AL RANGO QUE QUEDA. Encadenar al segundo extremo, mover la ventana y '
      + 'CERRAR LA CAPA ocurren cuando el valor VUELVE con lo que se pidio. Si su producto aplica '
      + 'el cambio y lo devuelve, todo se comporta como siempre. Si NO lo aplica, el calendario se '
      + 'queda abierto con lo que habia — que es lo correcto: cerrar escondiendo un rechazo deja la '
      + 'pantalla sin hacer nada y sin decir por que. Y si aplica OTRA cosa —recorta el rango, lo '
      + 'ajusta— tampoco cierra, para que se vea lo que el producto decidio. Sin controlar, nada '
      + 'cambia: pedir es aplicar.',
      'LOS DOS DISPARADORES ADMITEN AHORA `cg-mal` y `disabled`. Si su hoja apretaba `.fc-campo` '
      + 'dando por hecho que nunca estarian en error, aparece un renglon de error bajo los campos '
      + 'que antes no existia.',
      'EL CALENDARIO PUEDE EMITIR DIAS `aria-disabled` cuando se pasa `maxDias`. Quien recorriera '
      + '`.fc-d` a mano dando por hecho que todos son pulsables tiene un estado mas.',
    ],
  },
  {
    v: '1.121.0', fecha: '2026-09-16',
    que: 'EL CANDADO DEL ATRIBUTO — y dos cosas que la entrega llevaba versiones sin dar',
    porque:
      'Lo pidio el responsable con dos palabras: «garantiza la entrega y la promesa». La respuesta '
      + 'honesta era que NO ESTABA GARANTIZADO: de 35 componentes publicados, solo 6 tenian una '
      + 'prueba que comparara el catalogo con el componente, y los seis la tenian porque PRIMERO SE '
      + 'REPORTO UN DEFECTO AHI. En esta misma sesion se cerraron siete divergencias de esa familia, '
      + 'una cada vez que alguien fue a mirar. Eso no es una garantia: es suerte dirigida. '
      + 'NACE verificar-atributo, el paso 19. Para cada clase que los componentes emiten deduce del '
      + 'JSX que atributos lleva SIEMPRE, y comprueba que el catalogo los pinte. No renderiza React '
      + '—un candado es un script suelto—: lee el JSX con un escaner que cuenta llaves y comillas. '
      + 'Tarda 0,1 s. Nacio con ONCE divergencias, todas verificadas a mano, cero falsos positivos, y '
      + 'las once se pagaron en este mismo commit: la paginacion paso de <span> a <button '
      + 'type="button">, las cabeceras de tabla recuperaron su scope, el chevron del selector se '
      + 'oculto al lector, los atajos del rango dejaron de ser submit, los estados de pantalla se '
      + 'anuncian, y el calendario recupero cuatro decisiones que el componente declara y el catalogo '
      + 'no repetia. Su lista de deuda queda VACIA, y falla tambien si alguien paga una y no poda su '
      + 'linea. La precision fue lo que costo: empezo con 26 avisos y 15 ERAN RUIDO; cada una de sus '
      + 'cinco reglas nacio de un falso positivo medido. '
      + 'Y UN BARRIDO DE LOS 35 COMPONENTES encontro dos cosas peores, donde LA ENTREGA ERA PEOR QUE '
      + 'LA PROMESA: LA PAGINACION NO DIBUJABA EL CHEVRON —el comentario del propio componente decia '
      + '«el texto acompana al chevron» y no habia chevron, mientras la hoja viajaba con '
      + '.pgn-flecha .ic que ningun producto podia activar y la variante «Movil» del catalogo era '
      + 'IMPOSIBLE—, y LOS ESTADOS DE PANTALLA SALIAN SIN ICONO: ep-ico aparecia 18 veces en el '
      + 'catalogo y CERO en los componentes, con cuatro reglas muertas en la hoja, dos de ellas la '
      + 'unica senal cromatica que distingue un error de un vacio. Los siete estados salian '
      + 'tipograficamente identicos en todos los productos. '
      + 'Para eso entran DOS ICONOS que el catalogo ya dibujaba a mano en SVG sueltos: `calendario` y '
      + '`suma`. Ahora son 62 en las dos superficies, mismo trazo. `suma` y no `mas` porque `mas` ya '
      + 'existe y son TRES PUNTOS —«mas opciones»—, no un signo de sumar: dos nombres que se leen '
      + 'igual y dibujan cosas distintas es como se acaba pintando el icono equivocado. '
      + 'Y el marcado de la paginacion en el catalogo estaba CRUZADO —<span>Siguiente</button>...'
      + '</span>— con el icono fuera del boton.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'LA PAGINACION DIBUJA AHORA SU CHEVRON. Si su hoja apretaba el ancho de «Anterior»/«Siguiente» '
      + 'contando con que fueran solo texto, ahora llevan un icono de 14px delante y detras. Es lo que '
      + 'el catalogo ensena desde siempre y lo que la hoja ya traia preparado.',
      'LOS ESTADOS DE PANTALLA LLEVAN ICONO. Los siete crecen por arriba lo que mide el glifo (32px '
      + 'mas su rejilla). Si tenian capturas de referencia de un estado vacio, cambian.',
      'EL JUEGO DE ICONOS PASA DE 60 A 62: entran `calendario` y `suma`. Si alguien contaba los '
      + 'nombres de NOMBRES_ICONO, la cifra cambia.',
    ],
  },
  {
    v: '1.120.0', fecha: '2026-09-15',
    que: 'R138 — una celda del horario lleva una PILA de bloques, no uno',
    porque:
      'Lo reporto Control Administrativos V2.0 con el horario de un profesor real: S3 de 09:00 a '
      + '12:20 y S1 de 12:20 a 13:55 NO COMPARTEN UN MINUTO, y el segundo se descartaba con «se '
      + 'solapa con otro bloque ya colocado». No se solapaban: COMPARTIAN FILA. Con franjas de dos '
      + 'horas, S3 acaba dentro de la fila 12:00–14:00 y S1 empieza en esa misma fila; el bucle '
      + 'reservaba FILAS ENTERAS —tapada[dia][fila] = true— asi que cualquiera que empezara ahi se '
      + 'caia. Reproducido con el componente: un bloque pintado y el aviso literal que ellos citan. '
      + 'UNA CORRECCION A SU DOCUMENTO, medida: dicen que pasa a 120, 60, 30 y 20 y que por eso no es '
      + 'cuestion de resolucion. A paso 20 SI se pinta —ahi el borde de fila cae exacto en 12:20 y '
      + 'dejan de compartirla—. La regla real es mas simple y peor: UN BLOQUE QUE ACABA A MEDIA FILA '
      + 'SE QUEDA LA FILA ENTERA. Que no dependa de la resolucion es cierto en lo que importa: '
      + 'cualquier hora que no caiga en un borde lo reproduce. '
      + 'AHORA EL CHOQUE SE MIDE EN CUARTOS, que es donde de verdad ocurre, y los bloques que '
      + 'comparten filas sin compartir minutos van EN LA MISMA CELDA, apilados con sus huecos. La '
      + 'celda abarca la UNION de las filas de todos sus bloques. El descarte no desaparece: cambia '
      + 'de criterio —antes por fila, que es geometria; ahora por tiempo, que es lo que de verdad no '
      + 'cabe— y el aviso dice CON CUAL se solapa. '
      + 'Y EL BLOQUE TAMBIEN SE MIDE EN CUARTOS. Llevaba «flex: 1 0 auto» —todo lo que sobre— y con '
      + 'UN bloque por celda bastaba; con VARIOS, «lo que sobra» es ambiguo y dos bloques de '
      + 'duraciones distintas se repartirian el sobrante a partes iguales. Es lo que el propio equipo '
      + 'anticipo al mandarlo: «si dejan que una celda lleve dos bloques, el hueco en cuartos tendra '
      + 'que contar todos los bloques de la pila, no uno». Tenian razon, y el R137 lo dejo MAS facil: '
      + 'con porcentajes, repartir una pila de varios habria sido el mismo defecto multiplicado. '
      + 'LAS CLASES CAMBIAN DE NOMBRE: hor-q{cuartos}-{celdas} pasa a hor-h{cuartos} para el hueco y '
      + 'hor-d{cuartos} para el bloque. El segundo numero dejo de significar nada en la v1.119.0 —un '
      + 'cuarto de hora es un cuarto de hora— y lo senalo una auditoria: eran 18 clases con TRES '
      + 'valores distintos, byte a byte iguales entre si. '
      + 'Y SE CIERRAN DOS COSAS QUE ESA MISMA AUDITORIA ENCONTRO EN EL R137: el hueco de ABAJO no '
      + 'tenia ni una prueba —ponerlo a cero dejaba 903 en verde, y es la mitad simetrica del '
      + 'defecto—, y la afirmacion R137 SOLO PROHIBIA: borrar todas las reglas del hueco, o declarar '
      + '--alto-franja aparte de height, dejaba los 18 candados en verde con el sombreado entero '
      + 'desaparecido. Ahora exige en positivo. '
      + 'EL CATALOGO ENSENA EL CASO: una celda con dos bloques, que es el que lo trajo. '
      + 'UNA AUDITORIA PARO LA PRIMERA VERSION, y tenia razon: pasado el tope de seis franjas '
      + 'descartaba a todos menos el primero, asi que EL CASO QUE TRAJO EL R138 SEGUIA ROTO A '
      + 'PASO 30 —el grupo abarca diez franjas— mientras cuatro superficies decian que estaba '
      + 'cerrado, sin salvedad. Ahora no se descarta a nadie: la pieza que no cabe en el juego de '
      + 'clases sale SIN clase de tamano y hereda flex: 1 0 auto, que es lo que «a celda entera» '
      + 'siempre quiso decir. Se pierde la proporcion, no el bloque, y se avisa. Tambien emitia '
      + 'hor-d40 con la hoja declarando hasta hor-d24: una clase que nadie atiende coloca el '
      + 'bloque donde caiga. Y EL SORT sostenia todo el agrupador CON COBERTURA CERO: quitarlo '
      + 'dejaba las 912 en verde y con la entrada invertida el bloque se pintaba TRES FRANJAS mas '
      + 'abajo de su hora. Ya tiene prueba. La afirmacion R137 se reforzo otras tres veces: la '
      + 'satisfacia la regla de densidad compacta —se podia quitar la variable de la que aplica '
      + 'siempre—, y comprobaba presencia y no VALOR, asi que las 48 reglas a 0px o todas al mismo '
      + 'cuarto pasaban en verde con el R137 de vuelta entero.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'LAS CLASES DEL HUECO CAMBIAN DE NOMBRE: hor-q{cuartos}-{celdas} ya no existe. Ahora son '
      + 'hor-h{cuartos} en el hueco y hor-d{cuartos} en el bloque. Son geometria interna del '
      + 'horario y no deberian estar en su hoja; si alguna lo esta, hay que cambiarla.',
      'DOS BLOQUES QUE ANTES SE DESCARTABAN AHORA SE PINTAN. Si su producto contaba el numero de '
      + 'bloques dibujados, o se apoyaba en el aviso «se solapa con otro bloque ya colocado» para '
      + 'detectar horarios raros, ese aviso ya no sale cuando no comparten minutos — y cuando sale, '
      + 'el texto cambia: dice «se solapa en el tiempo con «X»».',
    ],
  },
  {
    v: '1.119.0', fecha: '2026-09-15',
    que: 'R137 — el hueco del horario se medía contra lo que él mismo dimensionaba',
    porque:
      'Lo reporto Control Administrativos V2.0 y lo reprodujimos en su navegador, en el horario de '
      + 'un trabajador real: un bloque de 12:20 a 13:55 SE SALE 11,04 px de su celda por abajo y pisa '
      + 'la fila siguiente, asi que PARECE acabar mas tarde que otro que acaba a la misma hora. '
      + 'LA CAUSA ES CIRCULAR, y el diagnostico que mandaron era exacto: el alto de la pila lo decide '
      + 'su CONTENIDO —el bloque lleva flex: 1 0 auto y no puede encoger— y el hueco era un '
      + 'PORCENTAJE de ese mismo alto. Asi que el hueco se come su fraccion de lo que el bloque '
      + 'necesitaba y el bloque se sale por abajo exactamente esa fraccion: contenido 45,5 px, hueco '
      + '11,38 que es el 25% de 45,5. Tienen razon en que estirar la fila no sirve —el hueco crece '
      + 'con ella— y en que no hay altura que cumpla las dos condiciones. El de 10:35 a 13:55, con '
      + 'rowSpan 2, cabia y no se salia: POR ESO NADIE LO HABIA VISTO. '
      + 'Y el porcentaje no era un descuido: era el arreglo del R94 (v1.69.0), que venia a quitar una '
      + 'desviacion que cambiaba con el contenido. No llegaba a conseguirlo — con porcentaje, dos '
      + 'bloques que empiezan los dos «y cuarto» se desplazan distinto si sus filas miden distinto, '
      + 'que es la misma enfermedad que decia haber curado. El comentario del codigo decia ademas '
      + '«flex: 1 1 auto» mientras la regla dice «1 0 auto». '
      + 'AHORA EL HUECO ES UNA LONGITUD: tantos cuartos de --alto-franja, que es la altura de una '
      + 'franja y hasta hoy era un 32 literal aqui y un 28 literal alla. Deja de depender del '
      + 'contenido, y el largo del bloque deja de importar: un cuarto de hora es un cuarto de hora. '
      + 'VERIFICADO EN EL NAVEGADOR sobre su propia pantalla, inyectando la hoja nueva: los dos '
      + 'bloques pasan a desbordar CERO y los dos quedan dentro de su celda. '
      + 'NACE la afirmacion R137 en verificar-cascada, que ningun otro candado podia hacer: aqui no '
      + 'falta ninguna regla ni sobra —un porcentaje es una declaracion valida—, las dos hojas dicen '
      + 'lo mismo y el elemento emitido es el correcto. Lo que estaba mal es CONTRA QUE se mide. '
      + 'Y EL CATALOGO NO ENSENABA EL CASO: sus tres bloques con fraccion son todos rowSpan 2, que '
      + 'son justo los que caben. Ahora hay uno de UNA celda con fraccion y dos lineas de texto, que '
      + 'es el unico que se salia. '
      + 'Y AL IR A GARANTIZAR LA PROMESA —lo pidio el responsable con esas palabras— aparecio que '
      + 'de los cinco archivos que ejecutan el catalogo y lo comparan con los componentes, NINGUNO '
      + 'era el del horario: lo unico que lo cubria era verificar-promesa, que resuelve las dos '
      + 'hojas SOBRE EL MISMO MARCADO y por construccion no puede ver que el marcado del catalogo '
      + 'sea otro. Al mirarlo salieron dos divergencias: NUEVE DE DIEZ BLOQUES SIN title —que el '
      + 'componente emite siempre, R135c otra vez— y CINCO BLOQUES FUERA DE .hor-pila, que el '
      + 'componente emite SIEMPRE y sin la cual el bloque recibe height:100% en vez de '
      + 'flex:1 0 auto: una caja que el componente no produce jamas, en el componente cuyo defecto '
      + 'de altura acabamos de arreglar. Nace horario-catalogo.test.tsx.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'EL HUECO DEL HORARIO YA NO ESCALA CON LA FILA. Si un bloque de ustedes tenia el texto muy '
      + 'largo, su fila crecia y el hueco crecia con ella; ahora el hueco es fijo —un cuarto de '
      + 'franja— y el bloque empieza donde toca. Es el arreglo, pero cambia lo que se ve.',
      'Si su hoja fijaba .hor-c a otra altura con una regla propia, pongale tambien --alto-franja: '
      + 'el hueco sale de esa variable, no del alto real de la celda.',
    ],
  },
  {
    v: '1.118.0', fecha: '2026-09-15',
    que: 'UNA FILA DE CONTROLES ES UNA FILA (R136) — y el AVISO dura 2s y se va desvaneciendose',
    porque:
      'Lo reporto Control Administrativos V2.0 midiendo en su producto sobre la v1.117.0 '
      + 'instalada: una barra de filtros —una fecha, un selector y el boton que dispara la '
      + 'consulta, en una fila, que es de lo mas comun que monta nadie— entregaba los bordes '
      + 'superiores ESCALONADOS. Tienen razon en el diagnostico y en el remedio: «con tres '
      + 'alturas distintas, no hay alineacion que salve la fila», porque alinear por arriba '
      + 'solo mueve el escalon abajo. '
      + 'LA CAUSA NO ERA UNA DIFERENCIA DE PIXELES: ERA QUE .campo NO TENIA ALTURA PROPIA. '
      + '.btn declaraba su interlineado —18px, que es ademas el tamano del icono de interfaz, '
      + 'y por eso un boton mide lo mismo lleve icono o no—, y .campo NO DECLARABA NINGUNO: su '
      + 'altura era la que heredara la hoja del producto. En el catalogo, con interlinea 1,45, '
      + 'media 36,45 —hay una medicion en navegador escrita en FilaCarga desde la v1.102.0, que '
      + 'ademas avisaba: «la cifra exacta depende de la interlinea que herede el producto»— y en '
      + 'cada proyecto, otra cosa. Eso es lo que se acaba. Y el disparador de RangoFecha '
      + 'declaraba 20 CON EL RAZONAMIENTO ESCRITO AL LADO («con sus 16 de relleno son los 36 px '
      + 'de un campo, exactos»), una suma que se dejaba fuera el borde. '
      + 'LOS 2 px DE LA FECHA SON DEL RELOJ NATIVO y se quitan donde nacen: es el relleno que '
      + 'WebKit y Blink ponen en ::-webkit-datetime-edit, y cuadra exactamente con los 39 contra '
      + '37 que midio el equipo. Asi el campo de fecha sigue creciendo con el cuerpo de letra '
      + 'como cualquier otro. NO SE HA PODIDO MEDIR AQUI —en el contenedor no hay navegador— y '
      + 'por eso se elige la forma que no puede empeorar nada: si no bastara, la fecha se queda '
      + 'como estaba en vez de recortarse. '
      + 'Y EL ERROR DEJA DE MOVER LA FILA: el filete pasa de 1 a 2px —senal no cromatica, '
      + 'SC 1.4.1— y ahora se le devuelven al relleno, asi que un campo en error mide lo mismo '
      + 'que sus vecinos justo cuando mas se mira. '
      + 'NACE verificar-altura, el candado quince, y mide FILAS y no un numero: un sistema no '
      + 'tiene UNA altura de control, tiene filas, y lo que importa es que los que se ponen '
      + 'juntos midan igual. Comprueba tres —normal 36, en error 36, compacta 28— sobre la hoja '
      + 'QUE VIAJA, y lleva DEUDA DECLARADA de dos que hoy no cuadran, con sus numeros. '
      + 'LA FILA COMPACTA TAMPOCO CUADRABA y nadie lo habia mirado: el boton mini media 28 y el '
      + 'filtro de columna 29,5. Ahora los dos 28. '
      + 'DOS AUDITORIAS PARARON EL PRIMER ARREGLO, y tenian razon: ponia altura fija a todos los '
      + 'controles y minimo a todos los botones, y con eso APLASTABA LAS VARIANTES que existen a '
      + 'proposito —el boton mini de 28 a 36, la barra del editor +8px por fila, los filtros '
      + 'compactos de 28 a 36—, RECORTABA 2px el campo en error, y dejaba muerto el min-height:0 '
      + 'del area de texto. Una altura fija no arregla una altura mal calculada: la tapa. El '
      + 'candado nacio sin ver ninguna de esas tres cosas y ahora las caza. '
      + 'Y al escribirlo aparecio un defecto en el RESOLUTOR DE CASCADA compartido, que usan '
      + 'otros cuatro candados: aplicaba al elemento las reglas de sus PSEUDO-ELEMENTOS, asi que '
      + 'respondia que un campo de fecha tiene relleno 0 y altura 100% —los valores del iconito '
      + 'del reloj— y habria dado el color del texto de pista como color del campo. Corregido, y '
      + 'comprobado que los otros cuatro dan exactamente la misma salida que antes. '
      + 'EL CATALOGO ENSENA AHORA UNA BARRA DE FILTROS en «La entrega real», que es donde se '
      + 'pinta solo con la hoja que viaja: el caso exacto del R136 no estaba en ninguna pagina. '
      + 'Y APARTE, EL AVISO TEMPORAL. Lo pidio el responsable con el sistema delante: «maximo que '
      + 'permanezcan en 2seg, creo esta 5seg, es mucho, son muy intrusivas». Tenia razon en el '
      + 'numero: eran 5000 ms, y escritos DENTRO del componente. El token --permanencia-aviso '
      + 'existia, el catalogo lo publicaba en su tabla como «cuanto queda en pantalla un aviso '
      + 'temporal», y NO LO LEIA NADIE: cero usos en la hoja. Habia TRES fuentes y ninguna mandaba '
      + '—el token a 5s, el componente a 5000, y la demostracion del catalogo a 4, 5, 7 y 10 '
      + 'segundos—. Ahora son una: el token baja a 2s, el componente LO LEE al montar, el catalogo '
      + 'lee el mismo, y la prop `duracion` sigue mandando sobre los dos. '
      + 'Y SE VA DESVANECIENDOSE. Entraba animado y salia de un fotograma a otro: se llamaba a '
      + 'onCerrar y el producto lo desmontaba de golpe, que se lee como un fallo de pintado —el '
      + 'motivo exacto por el que se animo la entrada—. La salida es la entrada al reves, sin clase '
      + 'nueva: se quita .av-dentro y corre la transicion que .av ya declaraba. EL CATALOGO LO HACIA '
      + 'DESDE EL PRINCIPIO Y LA ENTREGA NO: otra promesa que el carton ensenaba y el componente no '
      + 'cumplia. Cerrar a mano usa el mismo camino. '
      + 'Y AL ARREGLARLO SALIO OTRA COSA: las pruebas del aviso llamaban a useRealTimers al FINAL '
      + 'sin try/finally, asi que una sola prueba rota se dejaba los temporizadores falsos puestos y '
      + 'envenenaba a las siguientes del archivo — seis de Tarjetas cayeron con «Test timed out» sin '
      + 'tener nada que ver. El diagnostico que se lee entonces es el equivocado.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'EL CAMPO YA NO HEREDA EL INTERLINEADO DE SU PRODUCTO: lo declara. Si la hoja de ustedes '
      + 'fijaba una interlinea distinta de 1,3846 y contaban con que los campos la siguieran, '
      + 'ahora miden 36 px fijos. En el catalogo la diferencia es de 0,45 px; en su producto, lo '
      + 'que dictara su hoja. Es el punto de todo el cambio: un control cuya altura depende de '
      + 'quien lo monte no tiene altura.',
      'EL DISPARADOR DE RangoFecha mide 2 px menos: de 38 a 36.',
      'UN CAMPO EN ERROR ya no crece 2 px al engrosar su filete: se los devuelve al relleno. '
      + 'Si tenian una anulacion propia para compensarlo, sobra.',
      'Un area de texto NO cambia: conserva su interlineado de lectura de 1,5.',
      'EL AVISO TEMPORAL DURA 2 SEGUNDOS, no 5. Si alguna pantalla necesita mas, la prop `duracion` '
      + 'manda; y si lo quieren para TODOS sus avisos, cambien --permanencia-aviso en su hoja, que '
      + 'ahora el componente si lo lee. El error no cambia: no se va solo.',
      'Y `onCerrar` LLEGA MAS TARDE: el aviso se desvanece primero y avisa al terminar la transicion '
      + '—unos 220 ms— o, si la transicion no corre (transition: none, el aviso oculto), a los 400 ms '
      + 'del plazo de respaldo, que esta para que un aviso no se quede NUNCA en pantalla. Si su '
      + 'producto medía el tiempo exacto entre mostrar y desmontar, cuenta esa cola.',
      'PULSAR LA ACCION («Deshacer») AHORA CIERRA EL AVISO. Deshacer deshace lo que el aviso anuncia, '
      + 'asi que dejarlo en pantalla es dejar escrito algo que ya no es verdad. El catalogo lo cerraba '
      + 'desde el principio y la entrega no.',
      'LA ✕ DEL AVISO PASA A SER EL ICONO DEL SISTEMA, no el caracter «×». La hoja llevaba '
      + '.av-x .ic{width:16px;height:16px} desde siempre y NINGUN PRODUCTO PODIA ACTIVARLA.',
    ],
  },
  {
    v: '1.117.0', fecha: '2026-09-15',
    que: 'UN MENU CORTO QUE ENSEÑA DONDE ESTAS — y el CATALOGO MONTA EL COMPONENTE DE VERDAD',
    porque:
      'Dos cosas, y la segunda es la que impide que la primera vuelva a pasar. '
      + 'CAMBIA EL CRITERIO DEL MENU, y lo decide el responsable con el menu delante: '
      + '«mostrar un menu corto y solo donde estoy ahora». Desplegado, los grupos llegaban '
      + 'TODOS ABIERTOS y el cursor no los tocaba: con cuatro grupos de cinco opciones son '
      + 'veinte renglones siempre a la vista, y ninguno dice donde estas mejor que los otros. '
      + 'Ahora llegan plegados; solo esta abierto el de la pantalla en curso, que lleva '
      + '`.fijo` y su titulo en el acento; el cursor revela cualquier otro y al salir se '
      + 'pliega; y elegir una opcion MUEVE el fijado, plegando el anterior. Plegado no cambia. '
      + 'ESTO DEROGA LA REGLA 9, que yo mismo escribi hace tres versiones —«desplegado el '
      + 'cursor NO abre los grupos»— y que el equipo consumidor RESPALDO POR ESCRITO en R135. '
      + 'Su argumento era que abrir al pasar por encima cuando ya se lee todo es ruido, y se '
      + 'apoyaba en que YA SE LEIA TODO. Con un menu corto deja de sostenerse. La regla vieja '
      + 'se queda escrita como derogada, con su motivo: una regla que desaparece sin rastro '
      + 'obliga a redescubrir por que se penso lo contrario. '
      + 'Y RESUCITA `.nav-grupo.fijo`, que la hoja estilizaba desde hacia versiones y que '
      + 'NINGUN PRODUCTO PODIA ACTIVAR — deuda declarada en `verificar-promesa-muerta`, podada '
      + 'hoy porque se diseño para exactamente esto. El modelo no es nuevo: es el que la barra '
      + 'del catalogo llevaba funcionando desde el principio, A MANO. '
      + 'EL CATALOGO MONTA AHORA EL COMPONENTE DE VERDAD. Lo pidio el responsable: «en el '
      + 'cascaron usa tus componentes, asi podre detectar algun cambio no solicitado». Es lo '
      + 'que MMI-DS §9.1 dice desde el principio —«el catalogo importa los componentes reales '
      + 'y NO PUEDE DIVERGIR»— y lo que no se estaba haciendo: habia un HTML escrito a mano '
      + 'que si puede divergir, y divergio CUATRO VERSIONES SEGUIDAS (el title que el catalogo '
      + 'pintaba y el componente no; el hover que el catalogo demostraba y el componente no '
      + 'hacia; la maqueta con enlaces y chevron que el componente no produce nunca; la regla '
      + '12 que entro en el componente y no en el catalogo). '
      + '`sistema/cascaron/marco-vivo.tsx` es codigo real que importa `MarcoApp`; el generador '
      + 'lo empaqueta con esbuild DENTRO DEL CONTENEDOR y lo incrusta: 162,9 KB minificados, y el '
      + 'catalogo pasa de 2 360 605 a 2 543 235 bytes (+178 KiB) — MEDIDO, porque la primera cifra '
      + 'que se escribio aqui, «de 2,30 a 2,38 MB», no la habia medido nadie y las dos estaban mal. '
      + 'Si el empaquetado falla EL GENERADOR PARA — un '
      + 'catalogo sin el componente vivo que no lo dijera seria la misma mentira que esto viene '
      + 'a cerrar. Esta en Maquetas, debajo de las tres de carton, con el aviso de cual manda. '
      + 'UNA AUDITORIA SOBRE ESTE MISMO TRABAJO encontro seis cosas mas, y entran aqui: con teclado, '
      + 'pulsar el titulo de un grupo NO LO CERRABA NUNCA y `aria-expanded` respondia «true» justo '
      + 'despues de pulsarlo para cerrar (WCAG 4.1.2), porque soltar el fijado dejaba vivo el cursor; '
      + 'la barra del catalogo no sincronizaba el atributo de ocultar de los hijos ni emitia '
      + '`aria-controls`, y marcaba el cursor con una clase `.hover` QUE NINGUNA REGLA DE LA HOJA '
      + 'ATIENDE y que ademas choca de nombre con `.s-tabla tbody tr.hover` — ahora es un atributo; '
      + 'las maquetas de carton pintaban la opcion activa sin `aria-current`; el empaquetado del marco '
      + 'vivo se tragaba el error real de esbuild con `>/dev/null 2>&1`, asi que un fallo de tipos se '
      + 'anunciaba como «levanta el contenedor»; el generador NO PODIA CORRERSE DENTRO DEL CONTENEDOR '
      + '—ahi no hay `docker-compose`— que es justo lo que manda `LEVANTAR-EN-WINDOWS.md`; y las notas '
      + 'de la publicacion de GitHub eran una plantilla fija en las 117 versiones, asi que esta misma '
      + 'lista de «Puede romperte» no llegaba a quien entra por ahi. '
      + 'UNA SEGUNDA AUDITORIA, con lo anterior ya corregido, encontro UN DEFECTO FUNCIONAL NUEVO '
      + 'que la primera no vio, y por eso esto no salio ese dia: EL RATON EXPULSABA EL FOCO DEL '
      + 'TECLADO. «Que grupo esta revelado» paso de ser un conjunto a UN SOLO VALOR, movido a la vez '
      + 'por el raton y por el foco, asi que pasar el cursor por un grupo desalojaba al anterior '
      + 'aunque ahi viviera el foco de alguien; y como el panel oculto es display:none, el navegador '
      + 'expulsa ese foco al body. Quien navega con teclado perdia el sitio porque otra persona movio '
      + 'el raton, con aria-expanded diciendo «false» sobre el grupo donde estaba. WCAG 2.4.3 y 4.1.2. '
      + 'Ninguna de las 870 pruebas lo miraba. Ahora son DOS SENALIZADORES: el raton esta en un sitio '
      + 'y el foco en otro, y ninguno desaloja al otro. SIETE MUTACIONES sobrevivian en verde y las '
      + 'siete son ahora rojo (aria-expanded, el onBlur entero, su guarda, la clase fijo, la rama '
      + 'controlada de sincronizarGrupos, los 220 ms y una rama inalcanzable que era codigo muerto). '
      + 'El catalogo tenia tres cosas mas del mismo patron —el catalogo incumpliendo lo que publica—: '
      + 'su barra NO EMITIA aria-current en ninguna parte, marcando la pagina en curso solo con el '
      + 'color, que es justo lo que su propia pagina de Paginacion prohibe; soltar un grupo con el '
      + 'cursor encima cerraba en el componente y dejaba abierto en el catalogo; y su HTML estatico '
      + 'nacia diciendo «todos abiertos», el criterio derogado, hasta que el guion lo corregia al '
      + 'cargar. Y LA SUITE DEJO DE CORRER ENTERA SIN DECIRLO: «Worker exited unexpectedly», 49 '
      + 'archivos de 50 y 857 pruebas de 870, sin una sola en rojo — cada catalogo vivo cuesta unos '
      + '150 MB y seis workers en paralelo agotan el contenedor. Lo cazo publicar.mjs por codigo de '
      + 'salida. Se serializan los archivos: 50 de 50 y todas las pruebas, 82 s en vez de 24. Y OCHO CIFRAS de la '
      + 'documentacion no coincidian con lo medido. '
      + 'Y UNA TERCERA AUDITORIA, sobre la correccion misma, encontro el defecto que este '
      + 'repositorio declara fatal: LA CORRECCION NO HABIA LLEGADO AL CATALOGO. Se arreglaron los dos '
      + 'senalizadores en MarcoApp y la barra propia del catalogo se quedo con uno, asi que el mismo '
      + 'gesto —foco dentro de un grupo, el raton pasando por otro— cerraba el panel en el catalogo y '
      + 'lo dejaba abierto en el componente: la divergencia carton/entrega SOBRE EL PUNTO EXACTO QUE '
      + 'DEFINE LA VERSION, en la version que se publica para cerrarla. Y encontro que PLEGAR EL RIEL '
      + 'EXPULSABA EL FOCO por las dos puertas que nadie miraba —la ventana cruzando los 900px sola y '
      + 'el producto plegando desde fuera—; es preexistente, y se cierra aqui: ahora el foco se va al '
      + 'boton de plegar, como ya hacia Escape. Tres mutaciones mas sobrevivian en verde con 90 '
      + 'pruebas y las tres estan en rojo. '
      + 'VERIFICADO CON EL RATON en el componente real, no en el cascaron: al cargar solo el '
      + 'grupo de la pantalla en curso abierto y fijo; pasar el raton revela otro; pulsar una '
      + 'opcion mueve el bloqueo y el anterior se pliega solo.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'EL MENU DESPLEGADO SE COMPORTA DISTINTO. Los grupos ya no llegan todos abiertos: llega '
      + 'abierto SOLO el de la pantalla en curso, y los demas se revelan al pasar el raton. '
      + 'Ninguna prop cambia y no hay nada que tocar en el codigo, pero **lo que ve quien usa '
      + 'la aplicacion cambia**, asi que conviene avisarlo antes de actualizar.',
      'Si un producto se apoyaba en que TODOS los grupos estuvieran abiertos al cargar —por '
      + 'ejemplo, una prueba propia que contara enlaces visibles, o una captura de referencia— '
      + 'deja de cumplirse.',
      'Si un producto ya usaba la clase `.fijo` para algo suyo, ahora la emite el componente: '
      + '`MarcoApp` la pone en el grupo de la pantalla en curso.',
    ],
  },
  {
    v: '1.116.0', fecha: '2026-09-15',
    que: 'La regla 12 entro SOLO en el componente: la barra del catalogo seguia contradiciendola',
    porque:
      'Se comprobo PASANDO EL RATON en Chrome, que es como se cazo R135b y como el equipo lo '
      + 'reprodujo. La v1.115.0 puso la regla 12 —plegado, las ramas del panel flotante '
      + 'llegan ABIERTAS— y la metio en `MarcoApp` y en la maqueta, pero NO en la barra propia '
      + 'del catalogo, que es la que la gente recorre y la que los pasos de reproduccion del '
      + 'equipo señalan. Medido con el raton el 2026-09-15, con la regla ya publicada: el '
      + 'panel abria y las CINCO ramas seguian cerradas, nietos a 0px y visibility hidden. '
      + 'Exactamente el defecto que R135b reporto, vivo despues de arreglarlo. '
      + 'Es el patron de esta casa en su forma mas pura: se arregla el componente, se escribe '
      + 'la regla, y la superficie que la gente toca se queda atras. Ahora `plegarLateral` '
      + 'abre las ramas al plegar y las cierra al desplegar —salvo la que lleva la pagina en '
      + 'curso, donde manda la regla 6—. '
      + 'Y LA PRUEBA NUEVA EJECUTA EL CATALOGO, no lee su marcado en reposo: el defecto no '
      + 'estaba en el HTML, estaba en lo que el HTML hace al plegarse. Vista en rojo. '
      + 'DE PASO, VERIFICADO EN NAVEGADOR lo de la v1.115.0, que hasta ahora era cascada '
      + 'resuelta y no pintado: el tercer nivel sale en `flex`, icono y rotulo en la MISMA '
      + 'linea —centros a 1px— y la fila mide 26px, una sola linea. El sangrado ahi es de '
      + '28px y no 56, '
      + 'por una regla del panel anterior a esto y correcta: dentro del flotante no hay carril '
      + 'que compensar. '
      + 'Y LA AUDITORIA CAZO UNA AFIRMACION FALSA: se dijo que el recorte con puntos '
      + 'suspensivos funcionaba dentro del panel, y NO funcionaba — `white-space: normal` '
      + 'ganaba la cascada, y con `normal` los puntos solo actuan sobre lo que no se puede '
      + 'partir, asi que un rotulo de varias palabras ENVUELVE en vez de recortarse. Con los '
      + 'rotulos cortos de hoy no se nota, y por eso se vio bien en Chrome. Arreglado en la '
      + 'hoja. '
      + 'Y LA BARRA DEL CATALOGO DIVERGIA EN CINCO ATRIBUTOS del componente: `aria-controls`, '
      + '`id` en los nietos, el atributo de ocultar, y `aria-hidden` en el chevron. Un boton '
      + 'que anuncia su estado plegado y no dice QUE controla deja al lector sin el otro '
      + 'extremo. Corregidos. Y dos pruebas apuntaban al sitio equivocado: `aside.lat` caza '
      + 'TAMBIEN la barra del catalogo, asi que «la maqueta extendida» resolvia a la barra.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.115.0', fecha: '2026-09-14',
    que: 'R135 del equipo: el tercer nivel del menu no podia llevar icono, y con el riel plegado no se llegaba a el',
    porque:
      'Tres cosas medidas por Control Administrativos V2.0 sobre la v1.114.0 ya instalada, y '
      + 'una de ellas la tenian desde el 11/09 sin mandar. '
      + '(a) EL ICONO CAIA ENCIMA DEL ROTULO. `.nav-nieto` era `display: block` mientras '
      + '`.nav-hijo` es `flex`, asi que cualquier icono en el TERCER nivel se apilaba sobre el '
      + 'texto y la fila media el doble. Lo descubrieron montando «Marcaciones > '
      + 'Configuracion» y TUVIERON QUE QUITAR EL ICONO: un menu con icono en los niveles 1 y 2 '
      + 'y sin el en el 3, sin que ninguna regla del sistema dijera que asi debia ser. Es el '
      + 'desvio promesa/entrega de siempre — la hoja admitia un tercer nivel que no podia '
      + 'llevar icono como los otros dos, y nada avisaba. Ahora es `flex` con '
      + '`align-items: center`; el sangrado de 56px y el cuerpo de 12px NO se tocan, que es '
      + 'lo que pidieron. El recorte con puntos suspensivos pasa al rotulo, que es quien '
      + 'desborda cuando la fila es flex. '
      + '(b) CON EL RIEL PLEGADO NO SE LLEGABA AL TERCER NIVEL. Dentro del panel flotante, una '
      + 'rama cerrada NO se abre al pasar por encima —solo el grupo lo hace—, asi que quedaba '
      + 'detras de un clic DENTRO DE UN PANEL QUE SOLO VIVE MIENTRAS EL PUNTERO ESTE ENCIMA. '
      + 'Pidieron una decision explicita entre tres, y se toma la segunda: EL PANEL LLEGA '
      + 'DESPLEGADO. El motivo es el mismo por el que el panel existe —ahi el rotulo no se ve, '
      + 'asi que se enseña todo— y uno mas: anidar un segundo «abrir al pasar» dentro de un '
      + 'panel que se cierra al salir es una TRAMPA DE TEMPORIZACION, no una funcion. Un '
      + 'resumen con secciones plegadas no resume. No contradice a R42a: aquella las cierra '
      + 'porque doce items seguidos no se leen, y eso vale para el riel EXTENDIDO, donde el '
      + 'menu es una columna larga; dentro del panel de UN grupo la lista es corta. El mando '
      + 'sigue vivo: se pueden cerrar a mano. '
      + '(c) LOS GLOBITOS QUE EL RESUMEN PROMETE NO ESTABAN EN EL CATALOGO, y este va al reves '
      + 'de lo habitual: su producto los tenia y el catalogo no. 16 de 86 elementos de la '
      + 'barra del catalogo sin rotulo para el raton, justo donde la entrega deberia '
      + 'demostrarlo. Ya los llevan los 86. '
      + 'Y EL CATALOGO NO ENSEÑABA EL TERCER NIVEL DEL MARCO EN NINGUNA PARTE, asi que (a) '
      + 'solo se descubria montandolo. La maqueta lo pinta ahora, con rama, nietos e ICONO EN '
      + 'LOS TRES NIVELES — que responde de paso a la divergencia que anunciaron: el sistema '
      + 'admite icono en los hijos (R17) y quien no lo quiera, no lo pasa. '
      + 'DOS REGLAS DE CONTRATO NUEVAS —11 y 12— y un candado nuevo, '
      + '`NIVELES-QUE-SE-COMPONEN-IGUAL` en `verificar-cascada`: la (a) es de la HOJA, y '
      + 'ninguna prueba de jsdom la ve con fiabilidad porque jsdom resuelve por orden de '
      + 'archivo e IGNORA LA ESPECIFICIDAD. Las dos vistas en rojo. '
      + 'Y LA AUDITORIA TUMBO LA PRIMERA VERSION DE ESTE ARREGLO, otra vez. Encontro '
      + 'CINCO cosas que no protegia nada, y la peor era LA RAZON DE SER DEL EFECTO: sus '
      + 'dependencias son solo `plegado`, y con `navegacion` dentro —un array literal en '
      + 'cada render del producto— se reabriria todo lo que el usuario cierre. Estaba '
      + 'escrito en el componente y al romperlo LAS 57 PRUEBAS SEGUIAN EN VERDE. Ademas: '
      + 'el tercer nivel de la maqueta estaba en el marcado y en display:none —se veia en '
      + 'el HTML y no en la pantalla, el mismo defecto un nivel mas abajo—; el recorte con '
      + 'puntos suspensivos se perdia DENTRO del panel flotante, porque la regla que '
      + 'devuelve el texto al panel gana a la del nieto y lo dejaba cortando en seco; y el '
      + '`aria-hidden` del icono estaba en la maqueta y NO en el componente, en los '
      + 'niveles 2 y 3, contra lo que su propio comentario dice.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.114.0', fecha: '2026-09-14',
    que: 'MARCO DE APLICACION: el menu plegado era una fila de iconos MUDOS, y el catalogo prometia un hover que la entrega no tenia',
    porque:
      'Lo pidio el responsable con una frase que es el metodo entero: «quiero que pases el '
      + 'mouse sobre el menu extendido y comprimido, y me digas si esa forma de prometer el '
      + 'funcionamiento del menu esta en la entrega». Se paso el raton en Chrome, en los dos '
      + 'estados, y la respuesta era NO en tres puntos. '
      + '(1) EL ICONO MUDO. Plegado, `.nav-txt` iba a `display:none` —que lo saca TAMBIEN del '
      + 'arbol de accesibilidad— y el `<svg>` va `aria-hidden`. Una opcion SIN HIJOS se '
      + 'quedaba sin rotulo de ninguna clase, y tampoco abre panel flotante, que es lo que '
      + 'identifica a las que si los tienen. EL CATALOGO LO ROTULABA CON `title` DESDE SIEMPRE '
      + 'Y EL COMPONENTE NO EMITIA NINGUNO: cero coincidencias de `title=` en `MarcoApp.tsx`. '
      + 'Ahora lo emite en los cinco sitios —opcion, titulo de grupo, hijo, rama y nieto— y el '
      + 'rotulo se ESCONDE A LA VISTA con el tratamiento de `.sr-solo` en vez de borrarse. '
      + 'Dentro del panel flotante vuelve entero, y hay que deshacer las SEIS declaraciones y '
      + 'no solo el display: una regla mas especifica solo gana en lo que declara. '
      + '(2) EL HOVER QUE NO EXISTE. La barra del catalogo abria los grupos AL PASAR EL RATON '
      + 'con el menu DESPLEGADO; el componente solo lo hace plegado, que es cuando hace falta '
      + 'porque el rotulo no se ve. Estaba decidido y probado, pero NO ESCRITO, asi que el '
      + 'catalogo podia contradecirlo sin que nada fallara. Ahora las dos superficies hacen lo '
      + 'mismo, y es regla de contrato. '
      + '(3) LA MAQUETA NO ENSEÑABA UN SOLO GRUPO. Pintaba ocho enlaces con un chevron dentro '
      + '—marcado que `MarcoApp` NO PRODUCE NUNCA— y con eso el panel flotante no se '
      + 'demostraba en ninguna parte del catalogo. Ahora emite grupos de verdad, con su '
      + '`.nav-grupo` > `.nav-grupo-tit` > `.nav-hijos` > `.nav-flot-tit`. '
      + 'Y EN CUANTO EMPEZO A EMITIRLOS, `verificar-cascada` DESTAPO UN CUARTO: `.nav-hijos` '
      + 'declara `display:grid`, que gana a la regla `[hidden]` del navegador, asi que el '
      + 'atributo que el componente emite NO OCULTABA NADA —la apertura la hacia solo '
      + '`.abierto` y el `hidden` MENTIA. El grupo si se cerraba —lo cierran '
      + '`grid-template-rows: 0fr` y el `visibility: hidden` de `.nav-hijos-in`—, asi que el '
      + 'daño no era «no se cierra»: era que quien se apoyara en el atributo para ocultarlo '
      + 'por su cuenta no obtenia nada. La hoja lleva ahora `.nav-hijos[hidden]` Y '
      + '`.nav-nietos[hidden]`, y el componente emite el atributo en LOS DOS NIVELES: sin eso '
      + 'la segunda era una regla que viaja y nadie puede activar. '
      + 'POR QUE NO LO VIO NINGUNO DE LOS CATORCE CANDADOS: dos cegueras que se cruzan justo '
      + 'aqui. `verificar-promesa` DESCARTA LOS ESTADOS —una linea salta CINCO pseudoclases: '
      + 'hover, focus, active, focus-visible y focus-within—, y NINGUN candado compara '
      + 'ATRIBUTOS de marcado entre catalogo y componente, y `title` es un atributo. '
      + 'Nace `CARRIL-CON-NOMBRE` en '
      + '`verificar-cascada`, que resuelve la hoja QUE VIAJA y falla si el rotulo del carril '
      + 'plegado sale del arbol; el `title` y el hover se atan con pruebas. '
      + 'TRES REGLAS DE CONTRATO NUEVAS —8, 9 y 10— con sus pruebas, vistas en rojo una a una. '
      + 'Y DOS AUDITORIAS TUMBARON LA PRIMERA VERSION DE ESTE ARREGLO, que es lo que mas '
      + 'enseña. (a) El guard del hover miraba EL ELEMENTO EQUIVOCADO —preguntaba por el '
      + 'lateral del CATALOGO y no por el de la maqueta—, asi que la maqueta plegada no abria '
      + 'panel y la desplegada si. (b) Los guiones del catalogo gobernaban las maquetas con '
      + 'selectores globales: las cerraban al cargar, las dejaban sin poder pulsar y con un '
      + 'estado que el componente no produce jamas. Ahora TODOS estan acotados al lateral del '
      + 'catalogo. (c) Las dos maquetas repetian cuatro id. (d) Dos de los cinco title no '
      + 'estaban protegidos: la prueba montaba un menu SIN TERCER NIVEL. (e) Y la prueba del '
      + 'arbol de accesibilidad NO PODIA VER NADA —jsdom no carga la hoja—, asi que era verde '
      + 'con el rotulo y sin el; se reescribio para decir lo que si comprueba. '
      + 'Y AL DECLARAR LA SECCION DEL CONTRATO salio a la luz que las reglas TRANSVERSALES '
      + 'vivian pegadas a la tabla del marco SIN TITULO PROPIO: el candado las daba por del '
      + 'marco y su respaldo salia de una coincidencia de numero. Ya tienen seccion.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.113.0', fecha: '2026-09-14',
    que: 'EDITOR DE TEXTO: la letra escrita al final de un parrafo se salia del parrafo',
    porque:
      'Lo cazo una auditoria sobre el arreglo de la v1.112.0, y es el mismo error dos veces '
      + 'seguidas: UNA POSICION CONTADA EN CARACTERES ES AMBIGUA EN TODA FRONTERA. En '
      + '`<p>uno</p><p>dos</p>` el 3 es a la vez «al final de uno» y «al principio de dos», y '
      + 'las dos resoluciones son correctas la mitad de las veces. Se probaron las dos y las '
      + 'dos rompen algo: resolver hacia atras mete la letra EN LA LINEA DE ARRIBA despues de '
      + 'un Intro —el defecto que reporto el responsable—; resolver hacia delante saca la '
      + 'letra FUERA DEL PARRAFO al escribir al final del documento —el que cazo la '
      + 'auditoria—. Las dos versiones se publicaron. '
      + 'NO SE PUEDE RESOLVER LA AMBIGUEDAD CON EL DATO QUE LA PRODUCE, asi que ahora se '
      + 'guarda tambien DE QUE LADO estaba el cursor: pegado a lo que viene despues —donde lo '
      + 'deja Intro, dentro del bloque nuevo y todavia sin texto— o dentro del texto, donde lo '
      + 'deja escribir. Y el respaldo, cuando el texto encogio, deja el cursor al final del '
      + 'ULTIMO TEXTO y no colgando de la raiz, que era por donde la letra se salia. '
      + 'ESTO SOLO SE NOTA CUANDO EL SANEO REESCRIBE —al pegar, al abrir un documento sucio o '
      + 'al escribir dentro de un hueco—, no al teclear normal, que no reescribe nada. '
      + 'VERIFICADO TECLEANDO EN CHROME otra vez, y ahora tambien se comprueba que el cursor '
      + 'queda DENTRO de su parrafo: escribir de corrido por encima de un espacio duro, Intro '
      + 'y seguir en la linea nueva, y el boton de negrita, que emite `<strong>`. '
      + 'HUECO DECLARADO Y SIN CERRAR: si el saneo retira texto POR DELANTE del cursor, el '
      + 'cursor se corre esos caracteres. Arreglarlo pide comparar el antes y el despues, y '
      + 'eso es otra pieza. Esta escrito, con una prueba que fija lo que hace HOY para que se '
      + 'vea el dia que cambie.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.112.0', fecha: '2026-09-14',
    que: 'EDITOR DE TEXTO: no se podia escribir de corrido. El cursor volvia al principio en CADA TECLA',
    porque:
      'Lo reporto el responsable con la v1.111.0 ya publicada, y con sus palabras: «cada vez '
      + 'que digito un caracter, el cursor pasa a ocupar el primer caracter, no es posible '
      + 'escribir textos continuos». Reproducido antes de tocar nada. '
      + 'LA CAUSA ES UN CARACTER. El saneador serializaba el espacio duro como caracter crudo '
      + 'y `innerHTML` lo devuelve como `&nbsp;`: dos cadenas distintas para el MISMO '
      + 'contenido. El editor decide si reescribe la caja comparando las dos, asi que la '
      + 'respuesta era «cambio» SIEMPRE; reasignar `innerHTML` destruye todos los nodos y con '
      + 'ellos la seleccion, y el cursor volvia al principio. Y el navegador mete un espacio '
      + 'duro CADA VEZ QUE SE TECLEA UN ESPACIO al final de un texto, asi que desde la primera '
      + 'palabra el componente quedaba inservible. '
      + 'POR QUE NO LO VIO NINGUNA DE LAS 49 PRUEBAS DEL SANEADOR: todas escribian el HTML a '
      + 'mano, y a mano nadie escribe un espacio duro. Lo pone el navegador. La prueba nueva '
      + 'no compara contra una cadena escrita a mano — mete el contenido en un elemento de '
      + 'verdad y compara contra lo que ESE elemento devuelve, en dieciseis casos. '
      + 'SE CIERRA POR LOS DOS LADOS, y el segundo importa mas que el primero. (1) `escapar` '
      + 'escapa los CUATRO caracteres de la norma de serializacion de nodos de texto —`&`, '
      + '`<`, `>` y U+00A0—, y eran tres. (2) `interno/cursor.ts`: cuando la reescritura hace '
      + 'falta de verdad —al pegar, o al abrir un documento sucio— EL CURSOR SE CONSERVA, '
      + 'contado en caracteres de texto desde el principio de la caja. Con eso, una quinta '
      + 'diferencia de serializacion en el futuro costaria una posicion de cursor por un '
      + 'instante en vez de dejar la pieza inservible. Regla 1c del contrato. '
      + 'LO QUE ESTO ENSEÑA, que es lo que hay que llevarse: tres rondas de auditoria '
      + 'adversaria, diecisiete pasos en verde y 787 pruebas no cazaron que EL COMPONENTE NO '
      + 'SE PODIA USAR. Ninguna de las pruebas escribia; todas montaban estados. Una pieza que '
      + 'se teclea hay que probarla TECLEANDO.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.111.0', fecha: '2026-09-13',
    que: 'Componente nuevo: EDITOR DE TEXTO CON HUECOS. No es un editor, es la garantia de que lo que sale cabe en el destino',
    porque:
      'R119 del registro del equipo, y llevaba parado desde el 09/09 esperando una cosa: '
      + 'saber que formato sobrevive al papel. Ahora el PDF esta escrito y medido, y con eso '
      + 'la peticion se reescribio entera. `AreaTexto` es texto plano; esto es lo que hace '
      + 'falta cuando el texto VIAJA A OTRO FORMATO —un PDF, una impresora, un correo— y por '
      + 'el camino hay un saneador que admite muchisimo menos de lo que un editor de navegador '
      + 'emite. En sus palabras: «lo que el editor ofrece de mas se guarda sin error y '
      + 'DESAPARECE EN EL DESTINO». '
      + 'LA PIEZA NO ES UN EDITOR: ES LA GARANTIA, y cabe en una frase — lo que llega a '
      + '`onCambio` SIEMPRE esta dentro de `etiquetas` y `huecos`, venga de teclear, de pegar, '
      + 'de arrastrar o de deshacer. Si eso se cumple, el mismo componente sirve para un '
      + 'memorandum, para una carta de diez paginas, para el cuerpo de un correo o para una '
      + 'plantilla de SMS. Si no, NO SIRVE PARA NINGUNO: cada producto tendria que volver a '
      + 'sanear lo que el editor le entrega. '
      + 'LAS TRES LISTAS ENTRAN DESDE FUERA —`etiquetas`, `huecos`, `maximo`— y no es '
      + 'configurabilidad por gusto. La lista cambia SIN QUE ESTE SISTEMA PUBLIQUE: ellos '
      + 'retiraron tres huecos un martes porque salian impresos como «[falta jornada]», y si '
      + 'la lista viviera dentro eso habria sido una version nuestra. Cada producto admite '
      + 'cosas distintas: el suyo no tiene cursiva porque su destino embebe DOS fuentes. Y el '
      + 'componente no debe saber que hay al otro lado. '
      + 'LA BARRA SE DIBUJA DESDE LA LISTA, no es un juego fijo con botones apagados, y el '
      + 'motivo es de fondo: una etiqueta que el destino IGNORA es peor que una que rechaza. '
      + 'Rechazada, quien escribe se entera; ignorada, guarda sin error y lo descubre CUANDO YA '
      + 'FIRMO EL PAPEL. El icono `cursiva` existe en este sistema y aun asi no sale si `em` no '
      + 'esta en la lista. '
      + 'CERO ATRIBUTOS, siempre, ni en las etiquetas permitidas. No es la rareza de un '
      + 'producto: es lo que pasa siempre que el HTML se TRADUCE a otro formato en vez de '
      + 'renderizarse. Y se sanea RECORRIENDO EL DOM y no con expresiones sobre el texto: un '
      + 'troceador por texto se engana con `<p title="<strong>">` y con los comentarios '
      + 'condicionales de Word. '
      + 'PEGAR ES LA FUNCION MAS VALIOSA, y lo dijeron ellos: vale mas que cualquier boton de '
      + 'la barra. Es el camino por el que de verdad entra el contenido —Word, Docs, un '
      + 'correo— y se limpia EN EL MOMENTO DE PEGAR, no al guardar, porque al guardar quien '
      + 'escribe pierde lo pegado en el peor momento posible. '
      + 'Y NO SE PINTA LO QUE EL DESTINO NO PUEDE PROMETER: un `h3` sale en negrita y del mismo '
      + 'cuerpo, no a 24px. Este editor ensena ESTRUCTURA, no apariencia final. Pintar una '
      + 'jerarquia que el papel no tiene es la misma mentira que ofrecer una etiqueta que se '
      + 'ignora. '
      + 'SIN LIBRERIA (§9.4 solo la admite para dialogo, menu y selector con busqueda), y aqui '
      + 'ademas seria contraproducente: ninguna libreria conoce la lista del producto, asi que '
      + 'la invariante habria que montarla igual encima. '
      + 'EL SANEADOR VIVE EN SU PROPIO ARCHIVO, y no es estetica: es una funcion PURA sobre '
      + 'texto, asi que se prueba entera sin navegador —incluido lo que pega Word '
      + 'con sus comentarios condicionales—. jsdom no implementa `contenteditable`, ni la '
      + 'seleccion, ni `execCommand`, asi que lo que se prueba a conciencia son las DOS '
      + 'FUNCIONES PURAS —el saneador y la decision de que se lleva un Retroceso, 49 pruebas— '
      + 'y del componente lo que no depende del navegador. «La entrega real» ensena el '
      + 'marcado con la hoja que viaja y nada mas. '
      + 'Y DOS AUDITORIAS ADVERSARIAS LO TUMBARON ENTERO ANTES DE PUBLICAR, con hallazgos que '
      + 'ninguno de los CATORCE candados vio —son catorce candados dentro de diecisiete '
      + 'pasos: los otros tres son generadores—: '
      + '(1) LA IDEMPOTENCIA ERA FALSA. Borrar un hueco desconocido FABRICABA otro juntando '
      + 'las llaves de los lados —`{{ {{documento}}sede}}` daba `{{ sede}}` y despues '
      + '`{{sede}}`—, asi que el documento guardado CAMBIABA SOLO entre una sesion y la '
      + 'siguiente. Y el motivo que la regla daba tambien era falso: asignar `innerHTML` no '
      + 'dispara `input`, asi que el bucle que describia no puede ocurrir. '
      + '(2) EL VALOR QUE ENTRABA NO SE SANEABA. La invariante cubria la salida y la entrada '
      + 'no tenia guarda: un `<img onerror>` guardado por otra version SE EJECUTA al asignar '
      + '`innerHTML`. Una garantia con un solo sentido no es una garantia. '
      + '(3) LA CAJA NO TENIA NOMBRE ACCESIBLE. Un `<label for>` NO nombra a un elemento no '
      + 'etiquetable, y este sistema lo tiene escrito DOS VECES —en `Interruptor` y en '
      + '`RangoFecha`— y aun asi se incumplio. '
      + '(4) «LA FICHA ES INDIVISIBLE» SE AFIRMABA EN TRES SITIOS Y NO HABIA NADA: ni un '
      + '`onKeyDown`, ni un `beforeinput`. Un Retroceso al lado dejaba `{{sede}`. Ahora esta '
      + 'construido, con la decision en una funcion pura para poder probarla. '
      + '(5) LA BARRA DECIA SER UN `toolbar` y no tenia ni roving tabindex ni flechas: eran '
      + 'OCHO tabulaciones antes de llegar al texto. '
      + '(6) LA PAGINA «PRUEBALO» DEL CATALOGO ESTABA MUERTA y REFUTABA la garantia: invitaba '
      + 'a pegar desde Word sobre un `contenteditable` SIN SANEADOR DETRAS. '
      + '(7) El catalogo y el componente no emitian lo mismo en cinco puntos —el icono a 18 '
      + 'contra 16 entre ellos—, y `verificar-iconos` pasaba en verde porque compara nombres '
      + 'y trazo, NO TAMANO. Nace `editor-catalogo.test.tsx`, que compara arbol contra arbol. '
      + 'Y OTRO MAS, este cazado por su propia prueba: el aviso de «esto se retiro al '
      + 'pegar» NO SE VEIA NUNCA. El pegado lo anotaba y llamaba inmediatamente al emisor, que '
      + 'volvia a mirar una caja YA limpia y lo borraba en el mismo cuadro. La funcion entera '
      + 'era decorativa. Cada camino reporta ahora lo que EL retiro. '
      + 'Y (8) EL BOTON PRINCIPAL NO HACIA NADA. Lo midio el equipo en un navegador de '
      + 'verdad: `execCommand("bold")` emite `<b>`, la lista blanca tiene `strong`, y el '
      + 'saneador lo desenvolvia — pulsar Negrita no dejaba negrita. El arreglo es suyo y es '
      + 'pequeño: TRADUCIR despues del comando —`b`→`strong`, `i`→`em`, `strike`/`del`→`s`, '
      + '`ins`→`u`—, NO ampliar la lista blanca, que es el contrato. '
      + 'LA SEGUNDA AUDITORIA, sobre lo ya arreglado, encontro seis mas. El peor NO LO PODIA '
      + 'VER NINGUNA PRUEBA: el saneo llamaba a `DOMParser` DENTRO DEL RENDER y `DOMParser` '
      + 'NO EXISTE EN NODE, asi que cualquier producto con renderizado de servidor —Next, '
      + 'Remix— moria con `ReferenceError` y LA PAGINA ENTERA NO SE PINTABA. Las 787 pruebas '
      + 'corren en jsdom, que si lo tiene. Se cierra con una regla entera y no con un parche: '
      + 'nada que dependa del contenido de la caja se pinta hasta que la caja existe. '
      + 'Y EL AVISO DE LO RETIRADO SE BORRABA SOLO, por dos caminos que no se habian mirado: '
      + 'el `input` que el navegador despacha DESPUES de `execCommand`, y el `blur` de irse a '
      + 'pulsar la barra. EL GESTO NATURAL DE REACCIONAR AL AVISO LO DESTRUIA. Ahora el aviso '
      + 'recuerda DE QUE CONTENIDO habla. Ademas: el borrado de LINEA estaba roto —se metio '
      + 'en el mismo saco que el de caracter y borraba solo la ficha—; la region viva se '
      + 'CALLABA el aviso del tope en cuanto algo se retiraba, que es justo lo que el contador '
      + 'compartido dice haberse extraido para impedir; una prueba decia comprobar el origen '
      + 'del aviso y su unica asercion era otra cosa (se le quito entero el mecanismo que '
      + 'nombra y siguio EN VERDE); y `.ed-mal` y `.ed-retirado` VIAJABAN EN LA HOJA DE TODOS '
      + 'LOS PRODUCTOS sin que el catalogo los pintara en ningun sitio — el aviso que es la '
      + 'unica prueba visible de la promesa central de la pieza se entregaba sin que nadie lo '
      + 'hubiera visto. Ya tiene muestra en «La entrega real», y se compara arbol contra arbol. '
      + 'CIFRAS QUE ESTABAN MAL Y AHORA ESTAN MEDIDAS: el tiempo de pegado se daba como un '
      + 'numero solo —2,3 s para 4,3 MB— y DEPENDE TANTO DEL CONTENIDO QUE UN NUMERO SOLO '
      + 'ENGAÑA: con HTML sucio de Word medimos 3,0 s (3,02 / 2,88 / 3,03) y una auditoria con '
      + 'otro corpus midio 2,7 s. El 2,3 s es anterior y no dejo escrito con que se midio, asi '
      + 'que no se compara. Lo que sostienen las tres medidas, y es lo que importa, es que un '
      + 'documento de ese tamaño bloquea el hilo SEGUNDOS. Todo con jsdom dentro del '
      + 'contenedor, que no es un navegador. '
      + 'TRES HUECOS DECLARADOS: lo que no tiene prueba es el `execCommand` real, NO la '
      + 'costura del rango —esa si la tiene, y la declaracion anterior era mas pesimista que '
      + 'la realidad—; `document.execCommand` esta OBSOLETO en la norma y sigue siendo la '
      + 'unica forma de hacer esto sin libreria; y pegar un documento muy grande bloquea el '
      + 'hilo, con la cifra de arriba, porque `maximo` avisa DESPUES y no impide. '
      + 'DOS ARREGLOS EN LA HOJA QUE TOCAN A QUIEN NO USE EL EDITOR: el buscador de '
      + '`TablaDatos` declaraba `min-width` DOS VECES en el mismo selector —0 y 230px— y '
      + 'ganaba el ultimo, asi que NO BAJABA DE 230px y empujaba la barra de filtros en anchos '
      + 'estrechos, lo contrario de lo que dice su propio comentario; y el editor en error '
      + 'llevaba filete de 1px donde todo campo del sistema lleva 2, que es la señal NO '
      + 'CROMATICA. '
      + 'QUEDA DECLARADO Y SIN CERRAR: ESLint NO SE CORRE en ninguno de los diecisiete pasos '
      + '—solo `probar-candado.mjs`, que prueba los patrones contra casos sinteticos—, y al '
      + 'correrlo sobre el repositorio salen DOS ERRORES QUE VIAJAN HOY: `Estados.tsx` usa el '
      + 'atributo `style` en linea en dos sitios, que es lo que §2.5.6 prohibe. No se toca un '
      + 'componente publicado la vispera de una entrega; el arreglo de fondo es que el paso de '
      + 'lint exista.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.110.0', fecha: '2026-09-13',
    que: 'R133: la accion del dialogo salia descentrada dentro de su propio boton, y ningun pie de dialogo podia llevar icono',
    porque:
      'R133 del registro del equipo, y la primera mitad es un defecto que introdujo la '
      + 'v1.107.0 al arreglar otro. El hueco de 14px del girador se reservaba SOLO ANTES del '
      + 'texto, asi que el rotulo quedaba descentrado dentro de su propio boton: con `.btn` a '
      + '`padding: 8px 16px` y `border: 1px`, hueco izquierdo 39 y derecho 17. Al lado de un '
      + '«Cancelar» —que no lleva gerundio y si esta centrado— el pie se veia torcido, y desde '
      + 'R118 eso es TODOS los dialogos que escriben. '
      + 'Sus dos huecos reproducen exactos desde la hoja. Una correccion al reporte: eso deja '
      + 'el rotulo 11px a la derecha del centro, no 22 — los 22 son la diferencia entre los dos '
      + 'huecos y el desvio es la mitad. '
      + 'Se toma la primera de sus dos salidas, el hueco simetrico, y el espejo cuesta 22px '
      + 'de ancho y los paga: medido en navegador, el boton mide EXACTAMENTE lo mismo en los '
      + 'dos estados —22,00px de crecimiento— y el desvio del rotulo pasa a CERO en reposo y '
      + 'ocupado, en principal, destructiva, terciaria y mini. '
      + 'Y LA RAZON PARA DESCARTAR LA SEGUNDA SALIDA SE CORRIGE, porque la primera version de '
      + 'esta entrada se la invento. Se dijo que sacar el girador del flujo con '
      + 'position:absolute haria caer la rueda ENCIMA del gerundio. Una auditoria lo midio en '
      + 'un navegador de verdad y NO CAE: en un `.btn` normal la rueda acaba en 15,67 y el '
      + 'texto empieza en 16,67, asi que cabe con 1px de holgura y ademas no cuesta 22px. Lo '
      + 'que si decide, y es lo que habia que haber escrito: ese 1px de separacion es '
      + 'inaceptable al lado de los 8 que el sistema usa en todas partes, y en `.btn-mini` la '
      + 'rueda SI solapa 3px. La decision se queda; la razon publicada no era cierta. '
      + 'CON `icono` no se anade espejo, y tiene su prueba: un icono no es un hueco vacio, '
      + 'ocupa su sitio porque significa algo, y duplicarlo descentraria al reves. '
      + 'Y QUEDAN DOS CASOS TORCIDOS, dichos porque la regla no los cubre: SIN `textoOcupado` '
      + 'el rotulo sigue a 11px del centro y el boton sigue creciendo 22 al ocuparse, y con '
      + '`icono` + `textoOcupado` va a 13px en reposo y el boton ENCOGE 4,00 —el icono mide 18 '
      + 'y el giro 14, y eso es anterior a R118—. Ojo a la combinacion: `accion.icono`, que '
      + 'esta misma version habilita, es justo el caso que el espejo NO centra. '
      + 'R133.2 · `accion.icono`. `Boton` lo acepta desde siempre y el dialogo no lo dejaba '
      + 'pasar, asi que NINGUN boton del pie de NINGUN dialogo podia llevarlo aunque el resto '
      + 'de los botones del sistema si. El de cerrar se queda sin el A PROPOSITO, y queda '
      + 'escrito para que no lo pregunten otra vez: siempre dice lo mismo y lo que hace es '
      + 'irse; un icono ahi no anade informacion y compite con el de la accion, que si la '
      + 'tiene. Si algun dia un pie necesita dos botones con icono, sera porque el segundo dejo '
      + 'de ser una salida, y entonces el sitio es `children`.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.109.0', fecha: '2026-09-13',
    que: 'R131: el calendario no se podia cerrar. Y la version se puede comprobar en EJECUCION, no solo en disco',
    porque:
      'R131 del registro del equipo, prioridad alta. Con el calendario abierto NO HABIA FORMA '
      + 'DE CERRARLO sin cambiar el rango: lo midieron con raton y teclado reales, accion por '
      + 'accion. Clic fuera, Escape, volver a pulsar el disparador, pulsar otro boton de la '
      + 'pagina: las cuatro lo dejaban abierto. Solo cerraba eligiendo un rango completo. Quien '
      + 'abria para mirar otro periodo y cambiaba de idea se quedaba con 626px flotando sobre '
      + 'los resultados que acababa de pedir. '
      + '`cerrar()` existia y funcionaba desde siempre; faltaba QUIEN LO LLAMARA. `onKeyDown` '
      + 'cuelga de la rejilla, asi que Escape solo funcionaba con el foco DENTRO, y al pulsar '
      + 'fuera el foco cae a <body>. Ahora un efecto escucha `pointerdown` y `keydown` en '
      + '`document` mientras esta abierto, y el disparador alterna. '
      + 'Sus tres advertencias se siguieron al pie: `pointerdown` y no `click`, porque con '
      + '`click` el cierre llega despues de que el navegador decida el foco; el clic fuera NO '
      + 'devuelve el foco, que se lo quitaria a donde se acaba de pulsar; y cerrar NO DESCARTA '
      + 'nada, o rozar la pantalla costaria el rango. La segunda costo una segunda vuelta: con '
      + 'un clic entero la asercion no distinguia, porque el navegador enfoca el destino '
      + 'igualmente, asi que se mide sobre el `pointerdown` solo. '
      + 'Y una cuarta que no venia en el reporte: el Escape SE DETIENE AHI, asi que dentro de '
      + 'un Dialogo la primera cierra el calendario y no el dialogo. '
      + 'INSTALAR NO ES SERVIR, y esto costo un reporte en falso. El mismo equipo actualizo a '
      + 'la v1.108.0, midio, le salio identico a antes, y estuvo a punto de reportar R129 como '
      + 'NO RESUELTO. El paquete estaba bien: el servidor de desarrollo seguia sirviendo el '
      + 'anterior y hubo que reiniciar el contenedor. La culpa es de este sistema: la '
      + 'comprobacion que el manual publicaba —leer package.json con node— mira EL DISCO, y '
      + 'desde otro proceso, asi que salia en verde mientras el navegador recibia la version '
      + 'vieja. Y la otra mitad era peor: lo que cambio en R129 y R130 era CSS, y desde '
      + 'JavaScript no habia NINGUNA forma de preguntarle a la hoja servida que version era. '
      + 'Ahora `tokens.css` declara `--mmi-version` en `:root`, que se pregunta con '
      + '`getComputedStyle`, y el manual trae el reinicio como paso obligatorio y una tabla de '
      + 'TRES comprobaciones: disco, JavaScript servido y hoja servida. Si discrepan, es la '
      + 'cache y no el componente. '
      + 'Se probo ademas anadir `VERSION` al barril de componentes y el candado de entrega lo '
      + 'cazo bien: lo contaba como un componente publicado sin pagina en el catalogo. No es '
      + 'un componente, y se importa desde la raiz del paquete, que ya existia y nadie sabia. '
      + 'Y LA AUDITORIA TUMBO LAS DOS MITADES DE LA PRIMERA VERSION DE ESTO. '
      + 'R131 se habia escrito como un efecto propio con escuchas en `document`, en fase de '
      + 'CAPTURA y con `stopPropagation()`. Era la CUARTA copia de un comportamiento que '
      + '`interno/desplegable.ts` ya tenia —y cuya cabecera avisa: «dos copias de un '
      + 'comportamiento divergen»—, divergia de verdad (captura contra burbuja, `pointerdown` '
      + 'contra `mousedown`), y LE ROBABA EL ESCAPE a las otras tres escuchas de `document` '
      + 'de este mismo sistema: con el calendario y el menu de usuario abiertos, una Escape '
      + 'cerraba el calendario —la capa que la persona NO estaba usando— y dejaba el menu '
      + 'abierto, ademas de llevarse el foco. Tampoco se apuntaba en el conjunto de «solo uno '
      + 'abierto», que existe justo para eso. Se rehizo COMPONIENDO sobre el desplegable del '
      + 'sistema, que es lo que la politica dice desde el principio, y de paso ese gancho gana '
      + 'lo bueno del intento: `pointerdown` en vez de `mousedown`, `preventDefault` en Escape '
      + 'para que un Dialogo de fuera no cierre tambien, un `alCerrar` para lo que cada '
      + 'consumidor tenga que soltar, y la guarda de foco perdido que `Dialogo` ya tenia. '
      + 'Y EL SELLO ESTABA EN LA HOJA QUE NO CAMBIA. Se puso solo en `tokens.css`, y el CSS de '
      + 'R129 y R130 —lo que el equipo estaba midiendo— vive ENTERO en `componentes.css`, que '
      + 'no decia ninguna version. Son dos importaciones distintas. Ahora cada hoja lleva la '
      + 'suya, y SIN COMILLAS: entrecomillado, `getPropertyValue` devuelve la comilla dentro y '
      + 'una comparacion estricta falla siempre, ademas de que el minificador reescribe la '
      + 'comilla simple en doble. Y el manual daba la frase de diagnostico con el MISMO numero '
      + 'en los dos lados, asi que decia lo contrario de lo que queria decir.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.108.0', fecha: '2026-09-13',
    que: 'R129 y R130: el calendario tenia SUELO de mentira, y ademas ponia la etiqueta donde ningun otro campo la pone y ensenaba la fecha en el formato de guardar',
    porque:
      'R129 del registro del equipo. Control Administrativos midio el DOM en su pantalla de '
      + 'trabajo diario —la de RRHH, todos los dias— y reporto tres cosas encadenadas. '
      + '(1) `.fc-d` declaraba `height:30px; width:100%`, y dentro de una rejilla el '
      + '`width:100%` NO APORTA ANCHO INTRINSECO: las siete columnas se dimensionan por el '
      + 'contenido, y el contenido es un numero. `grid-template-columns` resolvia a 16,16px. '
      + 'Los dias de dos cifras SE TOCABAN —141516171819 20— y ninguna columna cuadraba con '
      + 'su cabecera LMXJVSD. '
      + '(2) Sin ancho intrinseco, el calendario —que es una capa absoluta— se encogia al '
      + 'ancho de su DISPARADOR. Con el tope en 560px y `overflow:hidden`, la columna del '
      + 'domingo del segundo mes salia cortada y LA BARRA DE PERIODOS DESAPARECIA ENTERA: '
      + 'los cuatro periodos dejaban de existir para quien mira, sin ningun aviso. Lo que el '
      + 'contenido pide son 626px y se puede sumar a mano: 472 los dos meses + 152 la barra '
      + '+ 2 de bordes. '
      + '(3) La reserva que apila cortaba en 620, y el contenido pide 626: entre esos dos '
      + 'numeros volvia a recortar en silencio. Ahora corta en 660. '
      + 'SU DIAGNOSTICO DE LA TERCERA SE QUEDA CORTO, y la diferencia importa. Reportaron que '
      + '«la reserva mira la ventana y no el calendario» y sugirieron `@container`. Tenian '
      + 'razon en el sintoma —ventana de 918px y calendario de 432— pero la causa era (1): '
      + 'sin ancho intrinseco el calendario se encogia al disparador; CON el, la formula de '
      + 'ajuste de una caja absoluta toma el maximo entre lo disponible y su minimo de '
      + 'contenido, asi que ya no depende del disparador y medir la ventana vuelve a ser lo '
      + 'correcto. No hizo falta `@container`. '
      + 'POR QUE NO SE VIO AQUI, que es lo que habia que arreglar de verdad: en el catalogo '
      + 'el disparador ocupaba el ancho de la pagina. Ellos lo ponen junto a un boton '
      + '«Buscar» en una fila de 606px. El componente no tenia suelo: se encogia tanto como '
      + 'le dejara su contenedor y a partir de cierto punto dejaba de ser legible SIN QUE '
      + 'NADA FALLARA. La demostracion del catalogo pasa a vivir en una fila estrecha de '
      + '606px, con su boton al lado, para que la proxima de esta familia se rompa AQUI. '
      + 'Y LO VIGILA UN CANDADO, no solo una prueba. `verificar-cascada` gana una afirmacion '
      + 'R129 que resuelve la cascada a los once anchos: que `.fc-d` reciba min-width, que el '
      + 'tope no quede por debajo de lo que el contenido pide, y que la reserva entre antes '
      + 'de que el tope por ventana recorte. Sale en ROJO contra la v1.107.0, que es como se '
      + 'comprobo que protege algo. Tres pruebas mas leen la hoja QUE VIAJA. '
      + 'CUARTA COLISION DE NUMEROS, y esta engano a un candado. `R129` ya estaba usado en '
      + 'este documento: este sistema lo acuno en la v1.103.0 para «cambiar de mes no '
      + 'desborda». Las reglas nuevas lo citaban y el candado de contrato LAS DIO POR '
      + 'RESPALDADAS casando con las pruebas del R129 viejo — verde en falso. Por eso citan '
      + '«R129 del equipo» y se atan por numero de fila. Un registro compartido con quien no '
      + 'lo gobierna no solo confunde a las personas: engana a los candados. '
      + 'Y R130, del mismo equipo y el mismo dia, son tres veces el sistema '
      + 'contradiciendose a si mismo. (1) LA ETIQUETA IBA DENTRO DEL RECUADRO, y era la '
      + 'unica del sistema que lo hacia: `Campo` compone `.campo-grupo` > `.campo-etiqueta` '
      + '+ `.campo`, con el rotulo encima de la caja. Puestos en la misma fila, uno arriba '
      + 'y otro dentro, y las cajas ni siquiera median lo mismo. La hoja YA lo preveia: '
      + '`.fc-campos .cg{width:172px}` viajaba desde siempre y NINGUN producto podia '
      + 'activarla, porque el componente no emitia ningun `.cg` ahi dentro — una promesa '
      + 'muerta que el candado no vio por ser un descendiente y no dos clases juntas. Ahora '
      + 'el disparador declara su propio line-height y mide los 36px de un campo, exactos. '
      + '(2) LA FECHA SE MOSTRABA EN ISO, contra la tabla «Formato» del propio catalogo, que '
      + 'dice desde siempre que se MUESTRA 31/03/2026 y se GUARDA 2026-03-31. Lo grave no es '
      + 'el despiste: este mismo componente YA formateaba para el resumen y no para el '
      + 'disparador. El contrato de la propiedad sigue siendo ISO y el formateo al pintar es '
      + 'del componente — si lo hace cada pantalla, habra tantos formatos como pantallas. '
      + '(3) EL RESUMEN DECIA «Sin rango elegido.» y era una tercera frase para lo mismo. De '
      + 'las dos salidas que proponian no se toma ninguna tal cual: una propiedad para '
      + 'apagarlo dejaria el componente sin anunciar lo que acaba de pasar, y NO PINTAR NADA '
      + 'romperia el anuncio de la PRIMERA eleccion, porque una region viva creada en el '
      + 'momento no la anuncian la mayoria de lectores. El elemento se queda siempre y lo que '
      + 'se vacia es su texto. '
      + 'Y QUEDA UN LIMITE DECLARADO que encontro una auditoria de familia: con el suelo '
      + 'puesto, el calendario pide 626px y hay contenedores del sistema que recortan por '
      + 'debajo —`.dialogo-cuerpo` deja 480—. Ahi se ve entero y se llega desplazando, que es '
      + 'mejor que encogerse a 16px y perder los periodos, pero no es bueno. No se arregla '
      + 'con CSS: una capa posicionada no puede preguntar cuanto mide el antecesor que la '
      + 'recorta, y `@container` tampoco, porque un contenedor no se consulta a si mismo. La '
      + 'salida es la capa superior del navegador, y es trabajo de otra version.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.107.0', fecha: '2026-09-11',
    que: 'El dialogo deja pasar el gerundio de su accion. Y la auditoria de esa propiedad encontro seis defectos mas, cuatro de ellos en Boton, que afectan a TODOS los productos',
    porque:
      'R118 del registro del equipo. Control Administrativos leyo el paquete instalado: '
      + '`Dialogo` pasaba `onClick` a `Boton` SIN `textoOcupado`, asi que el doble envio SI '
      + 'quedaba protegido —el boton espera la promesa— pero el boton ENMUDECIA. Su regla '
      + 'de producto no admite excepciones: toda accion contra el servidor dice gerundio, '
      + 'queda deshabilitada y no se dispara dos veces. '
      + 'Cuidado al citar: en este mismo documento R118 es «busqueda contra el servidor» '
      + '(v1.97.0) y TAMBIEN las cinco reglas del calendario (v1.101.0). La concordancia de '
      + 'los tres esta al principio del contrato. '
      + 'LO QUE ENCONTRO LA AUDITORIA, que es casi todo lo de esta version. Cuatro defectos '
      + 'estan en `Boton` y por tanto en TODOS los productos, no solo en el dialogo: '
      + '(1) `textoOcupado` con un valor VACIO —`null`, `false`, cadena vacia, los tres '
      + 'ReactNode legales— pasaba la guarda `=== undefined` y dejaba el boton ocupado SIN '
      + 'NINGUN NOMBRE ACCESIBLE: el texto de reposo con `aria-hidden`, el hueco del '
      + 'gerundio vacio y el «, enviando» suprimido. Es la mudez que R118 vino a arreglar, '
      + 'con un valor mas, y llega sola con un `t(clave.ausente)`. '
      + '(2) Cada accion que FALLA dejaba un rechazo sin manejar: `.finally()` devuelve una '
      + 'promesa DERIVADA que rechaza igual, y se tiraba sin `catch`. Ocurria AUNQUE el '
      + 'proyecto capturara la suya. En Node >=15 eso mata el proceso; en navegador lo '
      + 'reporta el vigilante de errores como fallo del producto. '
      + '(3) «El boton mide igual antes, durante y despues» era FALSO y llevaba versiones '
      + 'escrito en cuatro sitios: se reservaba el ancho del TEXTO y luego se INSERTABA el '
      + 'giro como un hijo mas del flex, 22px de salto en los botones sin icono. Ahora el '
      + 'giro reserva su hueco. '
      + '(4) Un `throw` sincrono en `onClick` se pierde y el boton no se ocupa: declarado, '
      + 'no resuelto. '
      + '(5) Y el mas viejo de todos, que no tiene que ver con R118 y les afecta a todos: '
      + 'LA HOJA QUE VIAJA NO LLEVABA NI UN @keyframes. `animation: btn-girar` se '
      + 'entregaba sin su definicion, y el navegador la ignora EN SILENCIO: en el catalogo '
      + 'el giro giraba y en TODOS los productos era un anillo quieto, igual que la barra '
      + 'indeterminada. Ningun candado podia verlo —`verificar-promesa` compara la cascada '
      + 'resuelta, y `animation-name` computa IGUAL en las dos hojas: lo que faltaba no era '
      + 'la declaracion sino la DEFINICION—. Es el `box-sizing` que no viajaba, con otra '
      + 'cara. El extractor ahora recoge los @keyframes que las reglas invocan, y SE PARA '
      + 'si alguien declara una animacion que nadie define. '
      + 'Y dos en `Dialogo`: (5) el foco NO volvia por el cierre programatico —el proyecto '
      + 'pone `abierto={false}` cuando la accion sale bien, que es lo que el contrato le '
      + 'obliga a hacer y el cierre mas frecuente en produccion—, asi que se quedaba en el '
      + 'titulo de un dialogo ya cerrado; y encima se enfocaba el origen con el dialogo '
      + 'TODAVIA abierto, y `showModal()` hace inerte todo lo de fuera. (6) Cerrar con la '
      + 'accion en vuelo dejaba el boton ocupado y deshabilitado PARA SIEMPRE, tambien al '
      + 'reabrir. '
      + 'EL CONTRATO DEL DIALOGO NO EXISTIA. `Dialogo` entro en la v1.13.0 y llega a tener '
      + 'reglas escritas en la v1.107.0: 111 versiones publicadas. Ahora son DIECIOCHO '
      + 'reglas y veinticuatro pruebas nuevas —de 7 a 31—, con cuatro huecos declarados. '
      + 'El candado de contrato pasa de 11 reglas atadas a su archivo a 27. '
      + 'TRES RONDAS DE AUDITORIA, Y LAS DOS ULTIMAS ENCONTRARON REGRESIONES DE LOS '
      + 'ARREGLOS DE LA ANTERIOR. Se dicen porque ninguna la habria visto un candado: '
      + 'una `key` puesta para que cerrar no dejara el boton muerto cambiaba un boton '
      + 'bloqueado por una SEGUNDA ESCRITURA en el servidor; la devolucion del foco paso '
      + 'de no ocurrir a ROBARSELO a quien ya lo habia colocado; la guarda del '
      + '`textoOcupado` vacio comparaba valores y dejaba fuera seis variantes mas; y la '
      + 'limpieza de desmontaje se disparaba en el montaje FALSO del modo estricto, asi '
      + 'que en Vite, CRA y Next el dialogo se abria CON EL FOCO FUERA. '
      + 'El candado de animaciones fantasma tambien nacio roto dos veces: leia solo el '
      + 'primer token del valor, asi que `animation: 2s ease X` se le escapaba, y '
      + '`animation: var(--x)` le paraba la entrega diciendo que faltaba una animacion '
      + 'llamada «var». Y un `@-webkit-keyframes` pisaba al estandar y lo dejaba fuera. '
      + 'Ademas el catalogo no dibujaba NINGUN boton ocupado, asi que los cinco candados '
      + 'de superficie no median ese estado; ahora dibuja los tres. '
      + 'Y LA PRIMERA VERSION DE ESA SECCION DECIA v1.60.0 Y 47 VERSIONES. Las dos '
      + 'inventadas: el numero se copio de la seccion de arriba sin mirar el historial, que '
      + 'es el defecto exacto que la seccion dice estar corrigiendo. Queda escrito. '
      + 'Tres arreglos mas de entrega, ninguno de codigo: la pagina del catalogo del '
      + 'dialogo dibujaba `.dlg`, `.dlg-cuerpo` y `.dlg-pie` —clases de demostracion de '
      + 'otra pagina, que NO VIAJAN—, asi que los candados que comparan las dos superficies '
      + 'no tenian nada real que medir ahi, y `textoOcupado` no aparecia en ninguna parte '
      + 'del catalogo; la tabla de historial de ACTUALIZAR.md llevaba 17 lineas en blanco '
      + 'ENTRE FILAS, y en Markdown eso termina la tabla: las 27 filas desde la 1.79.0 se '
      + 'veian como texto con barras; y la lista de candados de CLAUDE.md, la que se corre '
      + 'a mano, decia dieciseis y le faltaba `generar-cascaron.mjs`, que el publicador si '
      + 'corre —una lista incompleta de candados es un candado abierto, y lo dice esa misma '
      + 'seccion.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.106.0', fecha: '2026-09-11',
    que: 'Nace «La entrega real»: el catalogo pinta los componentes con la hoja QUE SE ENTREGA, y encuentra un defecto a la primera',
    porque:
      'Lo pidio el responsable, y es la pieza que faltaba. Todos los defectos gordos de '
      + 'este sistema han sido el mismo: una regla que el catalogo tiene y el paquete no, o '
      + 'un marcado que el catalogo ensena y el componente no emite. Los candados los cazan '
      + 'MIDIENDO; esta pagina los ENSENA. '
      + 'Cada caso se pinta dentro de un iframe con tokens.css y componentes.css y NADA '
      + 'MAS —el catalogo tiene cientos de reglas de mobiliario que no viajan—, y con el '
      + 'marcado que EMITEN los componentes, no el de las demostraciones. La hoja no es una '
      + 'copia: extraer.mjs la inyecta en el catalogo cada vez que se extrae, asi que no '
      + 'puede quedarse vieja, y se niega si el hueco no esta. '
      + 'ENCONTRO UN DEFECTO A LA PRIMERA, y de los que llevaban anos: la foto del avatar '
      + 'salia 32x39 en un circulo de 32x32. .avatar es una rejilla con '
      + 'place-items:center, asi que su hijo no se estira; con la fila en auto el '
      + 'height:100% no tiene contra que resolver y la imagen conservaba su proporcion. El '
      + 'overflow:hidden la recortaba, asi que PARECIA correcta. Ni los quince candados ni '
      + 'tres auditorias adversarias lo habian visto, porque todos comparan las dos '
      + 'superficies entre si y aqui las dos estaban igual de mal. Se resuelve dando caja '
      + 'definida a la imagen y dejando el centrado para las iniciales. '
      + 'Y la pagina obligo a arreglar DOS CANDADOS que ella misma rompia: el del elemento '
      + 'daba por «pintada por el guion» toda clase que apareciera en un <script>, y los '
      + '98 KB de hoja inyectada envenenaban la comparacion entera —paso a comparar CERO '
      + 'clases y seguia saliendo en verde—; y los dos candados que leen marcado contaban el '
      + 'contenido de un <template>, que es INERTE, asi que la pagina hacia desaparecer '
      + 'divergencias reales por ensenar la forma correcta en otro sitio. Enseñar no puede '
      + 'ser tapar.'
      + ' Y AL ESCRIBIR ESTA ENTRADA aparecio otro: el REGISTRO DE CAMBIOS se pintaba en '
      + 'el catalogo SIN ESCAPAR, asi que una entrada que mencionara una etiqueta la '
      + 'convertia en etiqueta de verdad. Esta misma, al decir «toda clase que apareciera '
      + 'en un script», abrio un bloque de guion en mitad de la prosa y MATO el guion del '
      + 'catalogo: sin navegacion, sin calendario, sin nada, y el generador terminando con '
      + 'exito. Explicar un defecto obliga a nombrar etiquetas, y nombrarlas no puede romper '
      + 'la pagina que lo explica. Ahora la prueba del calendario exige ademas que el guion '
      + 'del catalogo NO LANCE: se comprueba ejecutandolo, porque un troceador por texto se '
      + 'corta solo en cuanto hay un cierre de guion dentro de un bloque de cargamento.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.105.0', fecha: '2026-09-11',
    que: 'Una sola anatomia de calendario, con el candado que lo comprueba. Y el publicador corre los candados por su cuenta',
    porque:
      'Segunda vuelta del bucle de auditoria. La ronda anterior encontro que R126 seguia '
      + 'roto UN NIVEL MAS ABAJO: el hijo de la fila es un `role="gridcell"` y no tenia '
      + 'NINGUNA regla, asi que el dia quedaba inline dentro de su columna —botones de '
      + '~20px en columnas de ~33—, el tramo se pintaba a trozos y los redondeos de '
      + '`.fc-ini`/`.fc-fin` no encajaban. '
      + 'El arreglo de fondo es que el catalogo emite AHORA el mismo marcado que el '
      + 'componente: `role="grid"`, la cabecera como una fila mas dentro, `role="gridcell"` '
      + 'tambien en los huecos, filas rellenadas a siete, y el mismo `aria-label` largo. De '
      + 'paso se corrige un defecto de accesibilidad del catalogo que el componente ya '
      + 'tenia bien: marcaba los extremos del rango con `aria-current="date"`, que significa '
      + 'HOY. '
      + 'Y NACE EL CANDADO QUE FALTABA: `calendario-catalogo.test.tsx` ejecuta el catalogo '
      + 'de verdad en jsdom, abre su calendario y compara el arbol contra el que emite '
      + 'React. Es el metodo de R116 y existe por lo mismo: lo que el catalogo no pinta en '
      + 'reposo no lo compara nadie, y el cuerpo del calendario esta vacio hasta que alguien '
      + 'lo abre. Visto en rojo quitando `role="gridcell"` del catalogo. '
      + 'EL PUBLICADOR CORRE LOS DIECISIETE PASOS POR SU CUENTA y se niega si alguno sale en '
      + 'rojo o si el arbol queda sucio despues. La v1.103.0 salio con la regla de '
      + '`.fc-cal-cuerpo` FUERA de la hoja entregada: el candado la habria cazado —la vio en '
      + 'cuanto se corrio despues— pero la publicacion se apoyo en una pasada anterior a la '
      + 'ultima edicion. El fallo no fue del candado, fue que correrlo dependia de '
      + 'acordarse. Es exactamente lo que la cabecera de ese guion dice que ya paso con las '
      + 'etiquetas; faltaba aplicarselo a si mismo. '
      + 'Y se cierra la causa raiz del troceador: `extraer.mjs` buscaba la llave de apertura '
      + 'SIN saltar comentarios, asi que unas llaves dentro de un comentario abrian un '
      + 'bloque falso y se descartaba en silencio la regla siguiente. El texto que explicaba '
      + 'un arreglo era lo que lo anulaba. '
      + 'Corregidas ademas tres regresiones propias metidas AL ARREGLAR lo anterior: la '
      + 'vista movil del catalogo dejo `.anatomia` y `.sel-demo-fila` a dos columnas, una '
      + 'regla quedo duplicada, y la regla 7 del contrato se reescribio para decir lo '
      + 'contrario de lo que el codigo hace — la prosa se cambio sin mirar el codigo.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.104.0', fecha: '2026-09-11',
    que: 'R126-bis: el arreglo del calendario estaba A MEDIAS. Y el candado del contrato protegia 18 reglas de 175',
    porque:
      'Control Administrativos devolvio R126 con la medicion del DOM: la v1.103.0 anadio '
      + 'la regla nueva y NO RETIRO LA VIEJA, asi que `.fc-dias` seguia recibiendo siete '
      + 'columnas y cada semana se aplastaba en una de 9,26px — «123456 78910111213». '
      + 'La verificacion de aquella version fallo por montar una pagina A MANO en vez de '
      + 'abrir el catalogo: en una maqueta propia las filas ocupaban todo el ancho y '
      + 'parecia correcto. Ahora se mide en el DOM del catalogo real: `.fc-dias` es UNA '
      + 'columna de 184,8px, sus cinco hijos son todos `role="row"`, y cada fila tiene '
      + 'siete columnas de 26,4px. '
      + 'Su arreglo tal cual habria roto el catalogo, que metia las celdas PLANAS. Se hizo '
      + 'que haya UNA SOLA ANATOMIA: el guion del catalogo emite filas como el componente. '
      + 'Ademas cierra los cuatro defectos que una auditoria adversaria dejo abiertos: '
      + '`.fc-otro-mes` retirada —la creo muerta la propia v1.101.0 y no lo declaro—, las '
      + 'columnas salen del NUMERO de meses y no cableadas a dos, `sumarMeses` ya no '
      + 'desborda (31-ene + 1 mes daba 3 de marzo y febrero entero saltado), y la vista '
      + 'previa se suelta al cerrar y al cambiar de mes. '
      + 'RANGOFECHA GANA CONTRATO: doce reglas, cuando no tenia ninguna. Era el componente '
      + 'con mas promesa publicada y cero candado. '
      + 'Y EL CANDADO DEL CONTRATO, que otra auditoria demostro que protegia 18 reglas de '
      + '175 —39 de los 43 archivos de prueba se podian borrar sin que se inmutara—: ahora '
      + 'las subsecciones HEREDAN la declaracion de su seccion, ve los numeros con sufijo '
      + '(17bis, 0b, 4bis: eran TRECE obligatorias invisibles), busca solo en TITULOS de '
      + 'prueba —`[0]` casaba con `filas[0]` en veinte archivos— y ata por el '
      + 'REQUERIMIENTO citado, que es unico, ademas de por el numero de fila. Dice en su '
      + 'salida cuantas reglas estan atadas a SU archivo: hoy 11 de 188, y las 29 secciones '
      + 'sin declarar se cuentan y se nombran en vez de pasar por buenas. '
      + 'Dos trampas del generador aprendidas a golpes: un backtick en un comentario rompe '
      + 'la plantilla y el HTML se queda viejo —el build muere y nadie lo mira—, y unas '
      + 'LLAVES en un comentario CSS parten el troceador por bloques y el resto del '
      + 'comentario se cuela como basura en la hoja entregada.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.103.0', fecha: '2026-09-11',
    que: 'R126 y siete defectos propios que encontro una auditoria adversaria de lo publicado esta semana',
    porque:
      'Se pidio GARANTIZAR que la entrega era igual a la promesa. Cinco auditores '
      + 'adversarios revisaron las seis versiones de la semana con el encargo de TUMBARLAS, '
      + 'no de confirmarlas, y lo consiguieron en cinco de las seis. Esto cierra lo mas '
      + 'grave. '
      + 'R126 (Control Administrativos, prioridad alta, rompe una pantalla en uso). DOS '
      + 'defectos que la v1.101.0 NO arreglo pese a rehacer el componente entero: (1) el '
      + 'catalogo mete las 42 celdas PLANAS en `.fc-dias` y el componente anida FILAS '
      + 'porque el patron `grid` de ARIA las exige, asi que `repeat(7,1fr)` repartia las '
      + 'SIETE SEMANAS en siete columnas de ~33px — cabeceras «LMXJVSD» pegadas y dias de '
      + 'dos en dos; (2) el rotulo y el valor del campo no se apilaban y se leia '
      + '«DesdeElegir fecha», porque las reglas que los colocan seguian escritas para '
      + '`input.fc-campo` y el componente emite un <button>. Las dos vistas en un navegador '
      + 'con la hoja ENTREGADA antes y despues. '
      + 'SELECTOR CON BUSQUEDA, cuatro defectos de la v1.97.0: el reloj del umbral no se '
      + 'apagaba al responder, asi que de la SEGUNDA consulta en adelante el esqueleto '
      + 'salia con umbral CERO —el parpadeo por pulsacion que la regla 20 prohibe y que se '
      + 'anuncio como resuelto—; un `AbortError` del PRODUCTO dejaba el control colgado sin '
      + 'salida, con esqueleto y `aria-busy` eternos y sin fila de reintento; Escape dejaba '
      + '`aria-busy` puesto sobre un campo cerrado; y «Pulsa aqui para reintentar» no daba '
      + 'acuse durante 300ms, leyendose como un boton muerto. '
      + 'EL CANDADO DE COLOR, que la v1.98.0 DEBILITO sin darse cuenta: `declaraSuVariable` '
      + 'comparaba solo la FAMILIA, asi que nombrar `#EC1C24` convirtio cualquier '
      + '`--marca-loquesea:` en coartada legal —antes de tener nombre esa misma linea '
      + 'fallaba— y el censo de prosa filtra los conocidos, asi que nombrarlo lo SACO del '
      + 'censo. Se le dijo lo contrario a dos equipos. Ahora compara el nombre COMPLETO, y '
      + 'las variables semanticas de marca siguen valiendo por su definicion. Visto en rojo '
      + 'con una sonda. '
      + 'EL LAPIZ que la v1.102.0 dice haber mirado en un navegador: su filete sobresalia '
      + '1,41 unidades del cuerpo —una pua—. Medido contra las aristas del lapiz y '
      + 'corregido a `3 3`, que cae a ras de las dos. Mirar la hoja entera no es mirar el '
      + 'icono que acabas de cambiar. '
      + '`Icono.tsx` decia «ARCHIVO GENERADO. No editar a mano» y «46 trazos» teniendo 60 y '
      + 'editandose a mano desde hace catorce iconos: la fuente VIAJA, asi que mentia sobre '
      + 'si misma. Y CAMBIOS anunciaba una `1.100.1` SIN ETIQUETA: quien la instalara '
      + 'siguiendo el manual recibia un 404.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.102.0', fecha: '2026-09-11',
    que: 'R124: los siete iconos de edicion. Sin ellos no hay barra que montar',
    porque:
      'Control Administrativos los declaro BLOQUEANTES para cualquier barra de edicion '
      + 'futura, y de los que hacian falta no existia NI UNO. Son trazo de 1,5px sobre la '
      + 'reticula de 24 que heredan `currentColor`: NO son activos de marca, asi que el '
      + 'sistema los dibuja sin pedirle nada a nadie. '
      + 'Se pidieron seis —negrita, cursiva, lista, deshacer, guardar y lapiz— y entran '
      + 'SIETE: `rehacer` no estaba en la lista y se anade igual, porque deshacer sin su par '
      + 'es media funcion y una barra con deshacer y sin rehacer ensena a la gente a no '
      + 'fiarse de deshacer. '
      + 'Van en las DOS copias que el sistema mantiene —`TRAZOS` en el modulo y '
      + '`TRAZOS_REACT` en JSX— porque el candado de iconos las compara trazo a trazo: 60 en '
      + 'el catalogo y 60 en el producto. '
      + 'VISTOS EN UN NAVEGADOR antes de publicarlos, a 48px y a los 18px reales de la '
      + 'barra, y no fue ceremonia: el lapiz llevaba la linea de base `M12 20h9`, que '
      + 'arranca a media altura y se leia como un GUION SUELTO a la derecha de la punta en '
      + 'vez de como un renglon. Se cambio por el filete del casquillo. Un icono que no se ha '
      + 'mirado no esta verificado.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.101.0', fecha: '2026-09-10',
    que: 'RangoFecha entregaba MEDIO calendario: dos meses, panel de periodos, resumen y guion no existian',
    porque:
      'Lo reporto el equipo como «hay un error» y no era un error suelto. La hoja que viaja '
      + 'estilizaba 24 clases `fc-*` y el componente emitia 14: ONCE viajaban en el paquete '
      + 'sin que ningun producto pudiera activarlas. Faltaban `.fc-cal-marco` y '
      + '`.fc-cal-cuerpo` —el marco y la rejilla de DOS meses—, `.fc-atajos` con sus cuatro '
      + 'periodos, `.fc-resumen`, `.fc-guion` entre los dos campos, `.fc-meses`, '
      + '`.fc-previo`, `.fc-vacio` y `.fc-activo`. Y la regla de <=620px que colapsa el '
      + 'calendario a una columna cuelga de `.fc-cal-cuerpo`: sin esa clase NO PODIA '
      + 'DISPARARSE NUNCA, asi que en un telefono el calendario salia a dos columnas '
      + 'apretadas. '
      + 'Ademas las reglas del campo iban atadas a `input.fc-campo` y el componente emite '
      + '<button class="campo fc-campo"> —decidido y defendido en su cabecera: un input no '
      + 'abre un dialogo—, asi que en cada producto el campo de fecha salia SIN icono de '
      + 'calendario, SIN tope de ancho y SIN estado activo. La hoja pasa a seguir al '
      + 'componente. '
      + 'NINGUN CANDADO PODIA VERLO, y es la misma familia que R116: el cuerpo del '
      + 'calendario del catalogo es un <div id="fc-cuerpo"> VACIO que rellena su guion, asi '
      + 'que los que leen marcado estatico no tenian con que comparar. '
      + 'De paso, arreglar esto podo DOS deudas declaradas que ya no divergen —`.fc-campo` '
      + 'en el candado del elemento y `.fc-activo` en el de la promesa muerta— y descubrio '
      + 'un defecto propio del foco: al saltar un ano el foco se perdia, porque mover la '
      + 'ventana de meses es un dibujado mas y la bandera de enfocar ya se habia consumido.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.100.0', fecha: '2026-09-10',
    que: 'La foto del avatar: ni caia a las iniciales ni recibia recorte. Dos defectos de 1,7 anos',
    porque:
      'Salieron de AUDITAR LOS DOCUMENTOS de peticiones/ contra el codigo, no de una queja. '
      + 'El documento del 2026-08-08 a Control de Asistencia prometio dos cosas del avatar y '
      + 'ninguna era cierta. '
      + 'UNO: «si la imagen no carga, vuelve a las iniciales». No habia `onError`, y con '
      + '`foto` puesta las iniciales NI SIQUIERA estaban en el DOM — una URL firmada '
      + 'caducada o un 403 del almacen pintaba el icono de imagen rota del navegador dentro '
      + 'del circulo, en la barra superior de TODAS las pantallas (MarcoApp, MenuUsuario y '
      + 'TarjetaPersona pasan `foto` sin salvaguarda). El propio tipo lo prometia en su '
      + 'JSDoc, asi que la fuente instalada mentia sobre si misma. '
      + 'DOS: «con foto, proporcion 1:1 y recorte centrado». La regla que da tamano y '
      + 'recorte se llamaba `.av img` —el AVISO temporal— y no `.avatar img`. Una letra. Y '
      + '`.av img` no casaba con NADA en ninguna parte: el aviso no lleva imagenes. Regla '
      + 'muerta de un lado y regla ausente del otro desde la v1.7.0, que es la version que '
      + 'respondio aquella peticion. Dentro de un `.avatar` de lado fijo con '
      + '`overflow:hidden`, una foto de 400x400 se pintaba a tamano natural y se recortaba '
      + 'al circulo: se veia un trozo de la cara ampliado, no la cara. '
      + 'EL CATALOGO NO PODIA ENSENARLO, y por eso duro tanto: no pinta ni un solo avatar '
      + 'con <img> —solo la silueta en SVG, que si estaba cubierta por esa misma regla—, y '
      + 'no habia NINGUNA prueba de Avatar. Ahora hay siete, y se vieron las tres en rojo '
      + 'reintroduciendo los dos defectos.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.99.0', fecha: '2026-09-10',
    que: 'El contrato de comportamiento estaba ROTO desde la v1.78.0, y se declara la concordancia de registros',
    porque:
      'Dos defectos de papeles, los dos en documentos QUE VIAJAN EN EL PAQUETE. '
      + 'El primero: `comportamiento.md` empezaba con TRES FILAS DE TABLA sueltas y sin '
      + 'cabecera, y su titular —«# Contrato de comportamiento»— estaba pegado al final de '
      + 'la tercera, sin salto de linea, asi que no era un titular sino texto dentro de una '
      + 'celda. La edicion de la v1.78.0 quiso insertar dos reglas en «Fila de carga» y '
      + 'renumerar la vieja 7 a 9; el bloque entero aterrizo en la linea 1 del archivo en '
      + 'vez de en su seccion. Lleva asi VEINTIUNA versiones y ningun candado lo veia: '
      + 'verificar-contrato lee las filas por su numero y le da igual donde esten, asi que '
      + 'las tres contaban como reglas validas y salian en verde. Devueltas a «Fila de '
      + 'carga», que vuelve a ir del 1 al 9. '
      + 'El segundo: este sistema ACUNO numeros de requerimiento que no le pertenecian. El '
      + 'registro lo escribe el equipo que pide —`requerimiento-R###-*.md`— y ya existia '
      + '`R123 · selector busqueda asincrono` a las 16:52 del 09/09 cuando el trabajo se '
      + 'publico a las 20:27 como R118, numero sacado de mirar el R117 del historial de '
      + 'git. Choca con el R118 real —diálogo con accion en gerundio— y el R119 —editor de '
      + 'texto con huecos—. Como la etiqueta y el ZIP de v1.97.0 ya estaban entregados y no '
      + 'se reescriben, se declara una TABLA DE CONCORDANCIA en vez de renombrar: renombrar '
      + 'dejaria a main diciendo una cosa y al ZIP descargado otra, que es la contradiccion '
      + 'viva que este repositorio prohibe. Desde aqui manda el registro del equipo y el '
      + 'agente no acuna numeros, regla escrita en CLAUDE.md §4ter.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.98.0', fecha: '2026-09-10',
    que: 'R119: el TERCER rojo de la identidad, que nadie habia contado, entra bajo vigilancia',
    porque:
      'MMI-DS §8.5 declara DOS rojos en la identidad —el del escudo y el del lockup— y el '
      + 'sistema los nombraba los dos. Al decodificar los PNG y localizar cada color por su '
      + 'caja aparecio un TERCERO: #EC1C24, en x 23-53 e y 32-71 del lockup, que es DENTRO '
      + 'del escudo incrustado y no en ningun texto. El escudo suelto (`AE.png`) pinta ese '
      + 'mismo escudo en #E30613. Asi que el defecto no es «el escudo usa un rojo y el '
      + 'lockup usa otro»: es que EL MISMO ESCUDO sale de dos rojos distintos segun de que '
      + 'archivo se saque, y 4 unidades de verde de diferencia es lo que deja un recoloreado '
      + 'o un perfil de color distinto, no un criterio de diseno. Se NOMBRA, que es libre, y '
      + 'no se autoriza, que lo decide el responsable: mientras no tuviera nombre nada '
      + 'impedia que alguien lo sacara del PNG y lo escribiera a mano en un producto, que es '
      + 'exactamente el agujero que la familia `marca` existe para tapar. De paso quedan '
      + 'corregidas dos cosas que este repositorio daba por ciertas y no lo eran: el escudo '
      + 'suelto SI existe —`imagenes/AE.png`, 1063x1291 con fondo transparente—, contra lo '
      + 'que decia el inventario de `marca/02_identidad/LEEME.md`; y el casi-negro #1D1D1B '
      + 'del lockup NO es el wordmark «ALBERT EINSTEIN» —ese es rojo #EC2027— sino las dos '
      + 'bandas de 7px de «COLEGIO» e «UN EINSTINO: UN TRIUNFADOR».',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.97.0', fecha: '2026-09-09',
    que: 'R118: el selector con busqueda sabe buscar CONTRA EL SERVIDOR, que el catalogo prometia sin nada detras',
    porque:
      'La tabla «Cual de los dos» del catalogo manda al servidor a partir de «cientos o '
      + 'miles» desde que existe esa pagina, y el componente solo sabia `includes` sobre un '
      + 'array fijo: catorce props y ninguna asincrona. Ningun candado podia verlo, porque '
      + 'todos comparan el catalogo con el componente y lo que faltaba no estaba en ninguno '
      + 'de los dos — estaba en la prosa. Nace `modo="servidor"`, con la misma palabra y el '
      + 'mismo significado que en TablaDatos, y en ese modo el componente NO filtra: pregunta '
      + 'con `onBuscar` y pinta lo que le devuelvan. EL CICLO ENTERO ES SUYO —rebote de 300 '
      + 'ms, cancelacion de la consulta anterior por AbortSignal, y descarte de la respuesta '
      + 'que llegue fuera de orden— y eso lo decidio el responsable sobre la alternativa de '
      + 'dejarlo en cada producto. El argumento es el mismo por el que MMI-DS §9 acepta ayuda '
      + 'externa justo en este patron: la carrera es un fallo SILENCIOSO —se teclea «ana», la '
      + 'respuesta de «an» llega despues y la lista ensena otra busqueda sin que nada avise—, '
      + 'y repartirla por cada pantalla es repartir el mismo defecto. Abortar pide que se '
      + 'pare y no garantiza que no llegue, asi que ademas se descarta por bandera; y '
      + '`onBuscar` se lee por referencia viva, para que escrita en linea no dispare un bucle '
      + 'de peticiones al servidor de otro. El modo destapo un defecto que no estaba en la '
      + 'peticion: `elegida` salia de buscar el valor dentro de `opciones`, asi que al seguir '
      + 'buscando la opcion elegida dejaba de estar en ninguna lista y el campo se quedaba EN '
      + 'BLANCO con un valor puesto — misma familia que el `null` que la firma prometia y no '
      + 'emitia (R103). Mientras busca: esqueleto —la clase `.esqueleto` que ya viaja, no una '
      + 'nueva— y solo pasados 300 ms desde que la consulta SALE, que es lo que publica la '
      + 'tabla «Cargando: esqueleto, giro o nada»; el fallo es una fila pulsable que '
      + 'reintenta con raton y con Enter, y no reaprovecha `textoVacio` porque «no hay '
      + 'resultados» y «no se pudo preguntar» mandan a sitios distintos. Visto en rojo '
      + 'quitando la bandera que cierra la carrera y devolviendo `elegida` a como estaba. Y '
      + 'el candado de la omision cazo algo de paso: `.sel-op` no se veia sin modificador en '
      + 'ningun marcado estatico, porque todas las filas del catalogo las pinta su guion.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.96.0', fecha: '2026-08-29',
    que: 'R116: el catalogo se EJECUTA dentro de las pruebas, y su lista desplegada se compara con la que emite el componente',
    porque:
      'R115 arreglo a mano las nueve divergencias del selector con busqueda y las fijo con '
      + 'diecisiete pruebas. Pero esas diecisiete ESCRIBEN A MANO lo que el catalogo ensenaba '
      + 'ese dia: protegen del olvido, no de la deriva. El dia que alguien toque el guion del '
      + 'catalogo siguen en verde con las dos superficies otra vez distintas — que es '
      + 'exactamente como nacieron las nueve. Ahora el catalogo entero, con su guion, se abre '
      + 'en jsdom dentro de las pruebas; se despliega su lista y se compara arbol contra arbol '
      + 'con la del componente alimentado con LOS DATOS DEL PROPIO CATALOGO, leidos del HTML '
      + 'generado y no copiados. No queda una tercera copia de la verdad que pueda quedarse '
      + 'vieja. Siete comparaciones, y visto en rojo TRES veces: reintroduciendo el visto '
      + 'delante del texto en el componente, quitando la clase `abierta` del componente, y '
      + '—la que lo justifica— moviendo el visto en EL CATALOGO, donde las 34 pruebas '
      + 'anteriores se quedaron en verde. Comprobado ademas que las dos hojas declaran 22 '
      + 'reglas `.sel-*` contra 22, identicas declaracion por declaracion; las 4 restantes son '
      + '`sel-demo-*`, mobiliario de la demostracion que por diseno no viaja. QUEDA DECLARADO '
      + 'Y SIN CERRAR: el vacio por omision. El guion del catalogo anade la fila de «crear» '
      + 'siempre que hay texto sin coincidencias, asi que su rama de `.sel-vacio` es '
      + 'INALCANZABLE; el componente si llega a ella cuando no se pasa `onCrear`, y la hoja le '
      + 'entrega `.sel-vacio` y `.sel-vacio strong` sin ninguna demo que las prometa. Misma '
      + 'familia que R104. Y esto solo cubre el SelectorBusqueda: cualquier otro componente '
      + 'cuya pieza principal aparezca al desplegar sigue igual de descubierto.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.95.0', fecha: '2026-08-28',
    que: 'R115: el selector con busqueda entrega por fin lo que el catalogo ensena — y nace el candado que lo vio',
    porque:
      'Lo reporto el equipo que lo usa en un sistema: con la v1.94.0 instalada, lo que veian no '
      + 'era lo que ensena el catalogo. Tenian razon en NUEVE puntos, y md5 contra el ZIP '
      + 'publicado descarto la causa facil: lo que tenian era byte a byte lo que se midio. '
      + 'CINCO SE VEIAN, medidos en Chrome sobre la hoja QUE VIAJA. El chevron no giraba nunca '
      + '—la hoja trae `.sel-caja.abierta` y el componente jamas emitia `abierta`, asi que esa '
      + 'regla viajaba en el paquete de todos los productos sin que ninguno pudiera activarla—. '
      + 'El visto de la opcion elegida salia en el lado contrario: 8,0px contra los 306,4 de la '
      + 'demostracion, y no lo decidia el CSS —las dos hojas declaran lo mismo— sino el ORDEN de '
      + 'los hijos bajo `justify-content: space-between`. Con `ayuda` puesta, la opcion tenia '
      + 'TRES hijos flex y el nombre se iba al centro: la fila elegida arrancaba en 98,3px y sus '
      + 'vecinas en 8, y la lista salia escalonada. La ayuda no recibia NINGUN estilo —15px, el '
      + 'mismo cuerpo que el nombre— porque `.sel-notas` estaba nombrando dos piezas distintas: '
      + 'la ayuda de la opcion y la columna de notas de la demostracion. Y la fila de «sin '
      + 'resultados» entregaba 44,15px de una linea gris contra los 64,3 de dos, con un texto por '
      + 'omision —«No hay coincidencias»— que es literalmente el patron que el catalogo ensena '
      + 'como el EJEMPLO MALO, con su etiqueta roja al lado. '
      + 'CUATRO SE TECLEABAN, contra la tabla de teclado que el catalogo publica: Arriba no abria '
      + 'la lista, las flechas topaban en vez de ciclar, Inicio y Fin no existian, y Tab no '
      + 'elegia lo marcado —`onCambio`, cero veces—, asi que quien tecleaba, veia su coincidencia '
      + 'y tabulaba al siguiente campo SE LLEVABA EL CAMPO VACIO. '
      + 'LO QUE MAS IMPORTA NO ES NINGUNO DE LOS NUEVE: es que los QUINCE candados estaban en '
      + 'verde. En el catalogo la lista del selector es un `<ul hidden>` VACIO que llena su guion '
      + 'al abrirla, asi que `.sel-op`, `.sel-check`, `.sel-vacio` y `.sel-caja.abierta` no '
      + 'existen en el marcado estatico que el candado de la promesa lee, y ninguno de sus 50 '
      + 'estados fijados a mano es del selector. El de huerfanas no ve `.sel-caja.abierta` porque '
      + '`.sel-caja` si se usa —la ceguera de prefijo, otra vez—. El de la omision hace la '
      + 'pregunta contraria. Y la tabla de teclado no estaba en `comportamiento.md`, asi que el '
      + 'del contrato no podia leerla: un contrato publicado donde ningun candado mira no es un '
      + 'contrato, es una intencion. Los quince miran lo que el catalogo pinta EN REPOSO, y este '
      + 'es el unico componente cuya pieza principal solo existe cuando alguien la abre. '
      + 'NACE `verificar-promesa-muerta`, el candado dieciseis: toda regla de la hoja que viaja '
      + 'que exija dos clases sobre el MISMO elemento, donde el componente emite la base y NADIE '
      + 'emite el modificador. Se ata POR ARCHIVO y no en un monton comun, que fue la correccion '
      + 'que hizo falta nada mas probarlo: `abierta` la emite MarcoApp en `.nav-rama.abierta`, '
      + 'asi que un monton global daba por viva `.sel-caja.abierta` y el candado salia en verde '
      + 'delante del defecto que nacio para cazar. Se vio en rojo contra el codigo de ayer. '
      + 'Y ENCONTRO UN DECIMO DEFECTO QUE NADIE BUSCABA: `Paginacion` no emitia `activa`, asi que '
      + 'la pagina en curso NO SE PINTABA en ningun producto —el lector se enteraba por '
      + '`aria-current` y la vista no—. Va arreglado en la misma version. '
      + 'Lleva DEUDA DECLARADA: nueve promesas muertas mas, verificadas a mano con su dano real, '
      + 'y el candado falla tambien si una se arregla y no se poda. '
      + 'Ninguna clase publica cambia de nombre: la que se renombro es `.sel-notas` de la '
      + 'DEMOSTRACION, que pasa a `sel-demo-notas` y deja de viajar. Los productos no tocan nada.',
    tokens: { alta: [], baja: [] },
    rompe: false,
  },
  {
    v: '1.94.0', fecha: '2026-08-28',
    que: 'R114: la cabecera gana su accion secundaria, y el que estaba mal era el contrato',
    porque:
      'Requerimiento de Control Administrativos, medido sobre el paquete instalado y con las '
      + 'lineas citadas: una ranura para la accion secundaria en CabeceraPantalla. El caso es '
      + 'Trabajadores —«Agregar» principal y «Carga masiva» secundaria— y venia con una pregunta '
      + 'honesta: si dos acciones en la cabecera esta mal, digannos donde va la segunda, porque el '
      + 'hueco lo hemos buscado y no lo hay. '
      + 'LA RESPUESTA ES QUE NO ESTABA MAL EL CASO: ESTABA MAL EL CONTRATO. La documentacion del '
      + 'componente decia «una sola: si hay dos, ninguna es la principal», y la regla del sistema '
      + '—la de la pagina de Acciones, escrita antes— dice otra cosa: «una sola PRINCIPAL por '
      + 'pantalla; el resto son secundarias o neutras». El contrato de la cabecera habia '
      + 'estrechado «una principal» hasta convertirla en «una accion», y el producto llevaba razon '
      + 'sin saber que el sistema ya se contradecia consigo mismo. La regla de una sola principal '
      + 'NO cambia: sigue habiendo una. '
      + 'Y TRAIAN UN DEFECTO MEDIDO: la unica regla de `.pant-accion` era el `width: 100%` del '
      + 'movil, o sea que no tenia ni `display` ni `gap`. Dos botones dentro salian PEGADOS, sin '
      + 'un pixel entre ellos. Ahora la ranura los separa con los 8px del sistema y en estrecho se '
      + 'REPARTEN el ancho en vez de amontonarse a la izquierda. '
      + 'La secundaria va a la IZQUIERDA de la principal por dos motivos que no son de gusto: la '
      + 'principal queda pegada al borde y al pulgar —lo que mas se usa, mas a mano— y asi el '
      + 'tabulador llega a la secundaria antes que a la principal, que es el orden en el que se '
      + 'leen. Las dos van en UN solo contenedor: dos las habria separado el `space-between` de la '
      + 'fila, con el titulo en medio. '
      + 'QUEDA DECLARADO Y NO RESUELTO: la demo de esta pagina pinta un `h2` con estilo en linea '
      + 'para imitar el `h1` que emite el componente —hay un solo h1 por documento en el '
      + 'catalogo—, asi que la regla `.pant-cab h1` VIAJA sin que ninguna pantalla la demuestre. '
      + 'Es el defecto de R58 con una razon legitima detras, y no lo ve ningun candado.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.93.0', fecha: '2026-08-28',
    que: 'R113: el rojo del escudo pinta los iconos de redes — y es el UNICO color de marca que aguanta el oscuro',
    porque:
      'El responsable pidio pintar los iconos de redes con nuestros colores de marca, para que '
      + 'fueran coherentes con nuestros diseños. Se midio antes de tocar nada, y la medida cambio '
      + 'la pregunta. '
      + 'DE LOS CINCO COLORES DE MARCA, SOLO UNO SIRVE PARA PINTAR UN ICONO. Sobre la tarjeta: '
      + 'marca-rojo 4,88:1 en claro y 4,69:1 en oscuro — pasa. marca-oro 1,81 en claro. '
      + 'marca-celeste 2,56 en claro. marca-amarillo 1,17 en claro. marca-rojo-panel 1,66 en '
      + 'oscuro. Los cuatro que fallan tienen algo en comun: VALEN LO MISMO EN LOS DOS MODOS, asi '
      + 'que cuando el fondo cambia ellos no, y se hunden en uno de los dos. marca-rojo es el '
      + 'unico con version oscura propia —#E30613 y #FF4C37—, y por eso es el unico que aguanta. '
      + 'Lo mismo les pasa a los cuatro identidad-*, que caen a 2,07-2,57 en oscuro: de ahi salio '
      + 'el 1,91:1 de R107. LA REGLA QUE DEJA ESTO: un color que no cambia con el modo no es un '
      + 'color de interfaz, es un color de papel. '
      + 'AUTORIZADO EL 2026-08-28 POR EL RESPONSABLE, con la medida delante y con alcance escrito: '
      + 'marca-rojo para los iconos de redes sociales, y para nada mas. Sigue prohibido como texto '
      + 'y como superficie, y el nombre escrito al lado del icono sigue yendo en texto-principal. '
      + 'Y ENTRA BAJO VIGILANCIA, que es lo que separa un color autorizado de un color suelto: se '
      + 'declaran sus dos pares —contra tarjeta y contra pagina— y quedan en el contrato con sus '
      + 'cuatro medidas. Para poder hacerlo hubo que abrir DOS herramientas que solo sabian mirar '
      + 'los semanticos: el generador y el candado de contraste. Los dos devolvian undefined con '
      + 'un token de marca, o sea que el sistema no podia vigilar un color de marca aunque se '
      + 'autorizara. Autorizar sin poder medir habria sido repetir R107. '
      + 'El catalogo enseña los dos rojos UNO AL LADO DEL OTRO, forzando el modo oscuro en una '
      + 'caja con su propio fondo — sin ese fondo se veria el rojo de oscuro sobre blanco, una '
      + 'combinacion que no existe en ningun sitio. Y lleva la tabla de los cinco con sus medidas, '
      + 'para que la proxima vez que alguien quiera pintar algo de marca ya este contestado.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.92.0', fecha: '2026-08-28',
    que: 'R112: nace «Redes sociales», y con el un candado que faltaba desde la version 1.0',
    porque:
      'Lo pidio el responsable: un grupo de redes sociales con los iconos dibujados en nuestros '
      + 'colores, configurable —icono solo, tamaño, icono con nombre, y la URL de destino— y '
      + 'buscando antes las distintas formas de presentarlos. '
      + 'LO QUE SE BUSCO Y LO QUE SALIO: las variantes que se repiten en lo publicado son circulo, '
      + 'cuadro redondeado y suelto, y relleno frente a contorno. El sitio canonico es el pie de '
      + 'pagina. Y la parte de accesibilidad es unanime en dos cosas: el aria-label va EN EL '
      + 'ENLACE y el <svg> va OCULTO. El componente tiene las tres formas, dos rellenos, tres '
      + 'tamaños, con nombre y con cuenta, en fila y en columna. '
      + 'LOS COLORES DE MARCA NO ENTRAN, y no es gusto: §2.5.5 dice que los colores autorizados '
      + 'son el panel de escalas y que ampliarlo NO lo decide quien escribe un componente. Los '
      + 'iconos heredan currentColor como los otros 45, lo que ademas les hace funcionar en claro '
      + 'y en oscuro — cosa que un logotipo de marca no hace. Van DIBUJADOS en el estilo del '
      + 'sistema, no calcados: son marcas registradas y vienen rellenas. Si el colegio quiere sus '
      + 'colores de marca, eso es una AUTORIZACION, no un arreglo. '
      + 'EL CANDADO QUINCE, y este es el hallazgo de verdad. El sistema dibuja cada icono DOS '
      + 'VECES: `TRAZOS` en sistema/iconos/iconos.mjs para el catalogo y `TRAZOS_REACT` en '
      + 'componentes/src/Icono.tsx para los productos. Son dos porque uno genera HTML y el otro '
      + 'emite React. NADA comprobaba que dijeran lo mismo. Antes de tocar nada se compararon los '
      + '45 que habia: coincidian los 45, trazo por trazo — o sea que el sistema llevaba 111 '
      + 'versiones dependiendo de que nadie se equivocara al copiar, y acertando. Eso no es una '
      + 'garantia, es una racha. Ninguno de los doce podia verlo: verificar-promesa compara '
      + 'PROPIEDADES CSS y un icono distinto tiene las mismas; verificar-elemento compara '
      + 'ETIQUETAS y svg contra svg es igual. Es el defecto de R111 —nueve iconos publicados '
      + 'vacios— visto desde el otro lado. Se rompio a proposito de tres formas —trazo distinto, '
      + 'icono que falta, trazo vacio— y caza las tres. '
      + 'Y DOS COSAS QUE EL PROPIO DIA ENSEÑO, aplicadas sin que nadie las pidiera: no se emite '
      + 'una clase `rs` de raiz porque ninguna regla la definiria —es `.pp-no` otra vez—, y las '
      + 'tres clases de tamaño llevan regla propia en vez de ser marcadores. El marco tampoco es '
      + 'adorno: un icono suelto de 18px deja un objetivo de 18px y SC 2.5.8 pide 24; con marco '
      + 'son 40, y por eso en movil se recomienda circulo o cuadro.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.91.0', fecha: '2026-08-28',
    que: 'R111: nueve iconos que se publicaban VACIOS, y dos frases mias que la auditoria midio y eran falsas',
    porque:
      'Se encargo a dos agentes auditar que la promesa fuera igual a la entrega en R109 y R110, '
      + 'con los doce candados en verde. Volvieron con catorce hallazgos. Los peores son mios. '
      + 'UNO · NUEVE ICONOS PUBLICADOS COMO SVG VACIOS. `ic()` recibe el TRAZO y `icono()` recibe el '
      + 'NOMBRE. Nueve llamadas de la pagina del panel de privilegios le pasaban el nombre a `ic()`, '
      + 'asi que publicaban <svg>candado</svg>: un nodo de texto suelto dentro de un SVG no dibuja '
      + 'NADA. Cuatro los meti esta mañana; los otros CINCO llevaban ahi desde R97. Ningun candado '
      + 'puede verlo: verificar-elemento compara etiquetas —svg contra svg, iguales— y '
      + 'verificar-promesa compara propiedades CSS, no si el elemento tiene hijos. Es el hueco de '
      + 'R56 y R58 corrido un nivel: ya no es la etiqueta, es el CONTENIDO. De paso pedian 20px, '
      + 'que no es ninguno de los cuatro pasos de la escala. '
      + 'DOS · DOS AFIRMACIONES FALSAS QUE ESCRIBI YO. Que un privilegio con `depende` deja de '
      + 'encender el base de rebote: MEDIDO, es falso —el bloque del base corre antes e '
      + 'incondicionalmente—. Y que cambiar solo `accept` deja pasar cualquier cosa arrastrada: al '
      + 'reves, lo que hace es que el dialogo OFREZCA lo que el componente va a rechazar. Las dos '
      + 'estan corregidas donde se leen, no solo aqui. '
      + 'TRES · `textoBoton` SE IGNORABA EN SILENCIO en la presentacion en-linea, que es justo la '
      + 'que pide una pantalla dedicada a subir —el caso que trajo R109—, y los iconos clavados '
      + 'eran DOS, no uno como decia el catalogo. Entran `nombreTipo` —de el cuelgan los cinco '
      + 'textos por omision, asi que una sola prop deja de decir PDF— e `icono`. '
      + 'CUATRO · LA RAMA en-linea ENTERA FALTABA DEL CATALOGO, y con ella .cpdf-acciones, que '
      + 'viajaba sin que ninguna pantalla la demostrara. Van cinco veces el mismo defecto. Y '
      + '.cpdf-panel era CSS MUERTO que viajaba apuntando a una animacion que NO viajaba: nadie la '
      + 'emite. Es el gemelo de .pp-no de esta misma mañana. '
      + 'CINCO · privilegiosEfectivos NO filtraba lo cerrado. Un mapa guardado antes de que una '
      + 'regla cerrara ese permiso seguia viajando al backend concediendo lo que el panel dice que '
      + 'no se puede conceder. Es el argumento del 403 al reves. '
      + 'LO QUE SALIO BIEN, y conviene decirlo: el contraste del icono nuevo CUMPLE —4,81:1 en '
      + 'claro y 5,30:1 en oscuro—, asi que no habia un R107 repetido. Pero el par no lo medía '
      + 'NADIE. Se declaran ahora `aviso-acento` e `info-acento` contra `fondo-tarjeta`: en esos '
      + 'cuatro estados el icono es EL CANAL que los distingue, o sea contenido no textual, y un '
      + 'retoque de ambar_700 los rompia en silencio. 182 pares, 71 bloqueantes por modo. '
      + 'QUEDA ABIERTO Y ESCRITO EN EL CATALOGO: que los cuatro estados bloqueados salen del orden '
      + 'de tabulacion —defendible en tres, discutible en el cuarto, y cambiarlo es decision de '
      + 'diseño sobre los cuatro—, y que .pp-sin-base baja las filas al 50% de opacidad dejando el '
      + 'nombre a 2,07:1 y el icono a 2,03:1 CON LOS INTERRUPTORES AUN PULSABLES, asi que la '
      + 'excepcion de WCAG para controles inactivos no aplica. Viene de R97.',
    rompe: [
      'privilegiosEfectivos() ya no devuelve los privilegios marcados `cerrado`, aunque el mapa '
      + 'guardado los tuviera en true. Si un producto dependia de ese valor para algo que no sea '
      + 'mandarlo al backend, deja de recibirlo.',
      'Los textos por omision de CargaPdf salen de `nombreTipo`. Quien los tuviera copiados a mano '
      + 'no nota nada; quien dependiera de la cadena exacta «Comprimiendo el PDF…» si: ahora es '
      + '«Comprimiendo el archivo…» salvo que se pase nombreTipo.',
    ],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.90.0', fecha: '2026-08-28',
    que: 'R109 y R110: dos componentes dejan de decidir por el producto, y sale una clase muerta desde R99',
    porque:
      'Dos requerimientos de Control Administrativos, medidos sobre el paquete instalado y con las '
      + 'lineas citadas. Los dos sirven al MISMO caso —carga masiva de trabajadores— y por eso van '
      + 'juntos. '
      + 'R109 · CargaPdf tenia el PDF clavado en TRES sitios: el accept del JSX, esPdf() en el bucle '
      + 'y un type: application/pdf que REETIQUETABA el archivo reconstruido. El tercero era el peor: '
      + 'un archivo que pasara la validacion salia del componente mintiendo sobre lo que era, y el '
      + 'servidor se lo creia. Entran `accept` —mismo nombre y forma que en CargaImagen y CargaId, '
      + 'donde YA existia— y `validar(archivo) => true | motivo`, y el File conserva su type. No se '
      + 'hizo componente nuevo, que es lo que pidieron: el que existe ya resuelve arrastrar y soltar, '
      + 'la lista, los rechazos y el reset del input, y reimplementarlo fuera seria la sexta copia de '
      + 'una zona de soltar. '
      + 'De camino, dos cosas que el caso destapo: comprimir solo se intenta si los bytes son un PDF '
      + '—antes un CSV se leia ENTERO en memoria para que el compresor descubriera al final que no lo '
      + 'era—, y el progreso decia «Comprimiendo» tambien con comprimir={false}, donde no comprime '
      + 'nada. Eso ultimo era mentira desde que existe esa prop; se ve ahora porque la carga masiva '
      + 'la usa. '
      + 'R110 · PanelPrivilegios gana `depende`. El `base` es UNO SOLO por panel y de UN salto, asi '
      + 'que no sabe expresar leer → crear → carga-masiva: dejarlo en «leer» permite encender la '
      + 'carga masiva sin poder crear, que es un boton que responde 403. Con `depende` se ve '
      + 'bloqueado y dice cual falta, encenderlo enciende la cadena entera, apagar aquel NO borra '
      + 'este —R98 sigue en pie— y privilegiosEfectivos le quita el efecto, que es justo el 403 que '
      + 'se vino a evitar. No se reutilizo NoRepartible a proposito, y el argumento es de ellos: '
      + 'describe por que algo no se PUEDE repartir, no un estado que cambia con lo que acaban de '
      + 'pulsar. '
      + 'CONSECUENCIA QUE HAY QUE SABER: en la pantalla la cadena se enciende de uno en uno y de '
      + 'arriba abajo, porque la fila bloqueada no es pulsable. '
      + '[CORREGIDO EN v1.91.0] Esta entrada decia ademas que un privilegio con `depende` deja de '
      + 'encender el base de rebote. Es FALSO, y se midio al dia siguiente: el bloque del base corre '
      + 'antes e incondicionalmente. Se corrige aqui mismo en vez de dejarlo estar, porque una nota '
      + 'de version se lee como si fuera cierta — y se deja dicho que se creyo lo contrario, que es '
      + 'lo que el registro tiene que contar. '
      + 'Y UNA CLASE MUERTA. Al sacar el ternario anidado fuera del className —el candado de '
      + 'huerfanas leia trozos sueltos y se invento `.no` y `.falta`— salio `.pp-no`, que se emitia '
      + 'en cada fila bloqueada DESDE R99 y que ninguna regla define. Vivia escondida detras del '
      + 'mismo desorden que confundia al candado. Se quita en vez de inventarle un estilo. '
      + 'Y las cuatro `pp-no-*` VIAJABAN SIN QUE EL CATALOGO PINTARA NINGUNA desde R99 —el defecto '
      + 'de cpe-no-imprime de ayer, tres veces y mas viejo—. Ahora se pintan las cuatro juntas.',
    rompe: [
      'PanelPrivilegios ya no emite `.pp-no` en las filas bloqueadas. Ninguna regla la definia, asi '
      + 'que nada cambia de aspecto; solo afecta a quien la usara como gancho de CSS propio. Los '
      + 'cuatro `pp-no-cerrado`, `pp-no-ajeno`, `pp-no-pendiente` y `pp-no-depende` siguen igual.',
      'Un privilegio que declare `depende` deja de encender el `base` de rebote: hay que encender '
      + 'antes aquel del que depende. Solo afecta a quien anada la prop nueva.',
    ],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.89.0', fecha: '2026-08-28',
    que: 'R108: EFACT no es una integracion sino tres, y solo una tiene contrato publico',
    porque:
      'R108 · Se pidio buscar la documentacion de EFACT como segundo proveedor de comprobante '
      + 'electronico. El hallazgo que decide el diseño es que EFACT no vende una integracion: vende '
      + 'TRES productos con contratos distintos, y la primera lectura de su tabla recupero una sola '
      + 'celda —«Conexion: SOAP»— y produjo la conclusion equivocada de que solo acepta XML. '
      + 'Releida celda por celda: «Validacion simple» es XML UBL 2.1 por SOAP, «Dynamic+» acepta '
      + 'JSON, TXT y CSV por REST y SFTP, y «Efact Web» es un portal que no integra con nada. La '
      + 'correccion esta escrita EN la pagina, porque la conclusion erronea era justo la que decidia '
      + 'si las siete pantallas de este grupo servian o habia que rehacerlas. '
      + 'Verificado de verdad: el WSDL responde en ose.efact.pe/ol-ti-itcpe/billService y es el de '
      + 'SUNAT sin modificar. De Dynamic+ NO existe ni una linea de especificacion publica —ni '
      + 'esquema, ni URL de homologacion, ni autenticacion, ni catalogo de errores—: llega despues '
      + 'de firmar el contrato. Con Nubefact se evalua la integracion antes de comprometerse; aqui no. '
      + 'Y dos cosas que la pagina se niega a afirmar: quien firma en Dynamic+ (dos lecturas de la '
      + 'misma celda se contradicen, y decide si hay que custodiar el certificado del colegio) y si '
      + 'EFACT tiene modelo revendedor (no se encontro ninguna mencion, ni a favor ni en contra). '
      + 'Lo unico medido de esta pagina, y lo comprobo el agente principal despues de encontrar un '
      + '404 suelto que dejo la investigacion: el WSDL responde en '
      + 'ose.efact.pe/ol-ti-itcpe/billService?wsdl —SIN el ?wsdl da 404, que era el fallo del primer '
      + 'intento— y declara BillServiceImplService con las CINCO operaciones estandar de SUNAT y ni '
      + 'una añadida: sendBill, sendSummary, sendPack, getStatus y getStatusCdr. Eso confirma de paso '
      + 'que el estado «esperando el ticket» que dibuja la pagina existe de verdad: sendSummary no '
      + 'devuelve el resultado, devuelve un ticket, y las boletas van por ahi. '
      + 'La pagina no aporta CSS: se compone entera con lo que ya existia.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.88.0', fecha: '2026-08-27',
    que: 'R107: un contraste de 1,91:1 que se publico, y un candado que media lo impreso como pantalla',
    porque:
      'R107 · Lo pidio el responsable: encargar a un agente que auditara si la promesa es igual a la '
      + 'entrega en las dos familias nuevas —`psl-*` y `cpe-*`—. Los catorce candados estaban en '
      + 'verde y aun asi la auditoria encontro tres cosas. Vale la pena decirlo: NINGUNA se veia '
      + 'fallando. '
      + 'UNO · UN CONTRASTE DE 1,91:1 EN OSCURO, PUBLICADO. `.psl-sdk-et` usaba `identidad-2` como '
      + 'COLOR DE TEXTO sobre `fondo-encabezado`. Ese token vale lo mismo en los dos modos —es un '
      + 'disco relleno con texto blanco encima, y su uso declarado es «Decorativo»—, asi que daba '
      + '6,46:1 en claro y 1,91:1 en oscuro. SC 1.4.3 pide 4,5. Era el UNICO sitio de toda la hoja '
      + 'donde un token de identidad se usaba como color de texto, y el candado de contraste no lo '
      + 'vio porque solo mide los pares DECLARADOS: un par que nadie declara no se mide. Corregido a '
      + '`texto-secundario`, que si esta medido —4,84 y 7,87—. El borde discontinuo del mismo bloque '
      + 'daba lo mismo y pasa a `borde-campo`. '
      + 'DOS · LOS CANDADOS DE CASCADA MEDIAN `@media print` COMO SI FUERA PANTALLA. `mediaCasa` '
      + 'descartaba las consultas de preferencia y luego solo buscaba max/min-width; con «print» no '
      + 'encontraba ninguna y devolvia true. Es decir: verificar-promesa, -cascada y -empate median '
      + '`.cpe-impresa` en pantalla CON SUS VALORES DE IMPRESION, un estado que no existe en ningun '
      + 'medio. No daba rojo porque el error era simetrico —las dos hojas llevan el mismo bloque—, y '
      + 'ese es justo el verde que este repositorio no admite. El sistema estreno su primera hoja de '
      + 'impresion en la v1.87.0 y nadie miro si los candados sabian leerla. '
      + 'TRES · `.cpe-no-imprime` VIAJABA SIN DEMOSTRARSE. Declarada y entregada, pero el catalogo no '
      + 'la pintaba ni una vez: un producto recibia la regla sin forma de saber a que elementos '
      + 'ponerla. Es el mismo defecto que `sel-con-lupa` de esta mañana, y el candado de la omision '
      + 'no puede verlo porque estas familias escriben sus modificadores como clases sueltas y no '
      + 'como reglas compuestas. Ahora se pinta, y SOLA en su elemento: mezclarla con una clase de '
      + 'andamio la habria sacado de la comparacion sin que nadie lo notara. '
      + 'QUEDA DECLARADO Y NO RESUELTO: que lo IMPRESO no lo comprueba ningun candado —solo se '
      + 'excluye de las mediciones de pantalla—, que `verificar-omision` es ciego a estas dos '
      + 'familias por como estan escritos sus modificadores, y que no hay componente de React detras '
      + 'de `psl-*` ni de `cpe-*`, asi que su marcado no tiene contrato y `verificar-elemento` no '
      + 'las mira.',
    rompe: [
      'Si alguien copio `.psl-sdk-et` a mano, su color cambia de violeta a gris: era un fallo de '
      + 'contraste en modo oscuro y no se conserva por compatibilidad.',
    ],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.87.0', fecha: '2026-08-27',
    que: 'Nace «Boleta electronica» sobre Nubefact — y con ella la primera hoja de impresion del sistema',
    porque:
      'Encargo del responsable: emision de boleta, factura, notas de credito y debito, cotizaciones, '
      + 'guia de remision, anulacion e impresion. Y con una instruccion que gobierna el modulo: '
      + '«abarca todo el 100% de lo que se puede hacer, la configuracion habilita segun cliente». '
      + 'Un agente leyo su documentacion entera —4 manuales y 60 ejemplos JSON— y el inventario '
      + 'salio con 14 operaciones, 6 tipos de comprobante, 19 tipos de IGV, 13 motivos de nota de '
      + 'credito y 5 de debito. '
      + 'TRES HALLAZGOS CAMBIAN EL DISEÑO MAS QUE CUALQUIER CAMPO: '
      + '(1) EL MODELO REVENDEDOR. Cada empresa emisora —y cada local— tiene su PROPIA ruta y su '
      + 'PROPIO token; el RUC no viaja en el JSON, queda implicito en la ruta. De ahi sale una regla '
      + 'de SEGURIDAD, no de estetica: el selector de empresa emisora NO puede existir en la '
      + 'pantalla del colegio, porque un descuido emitiria un documento tributario bajo el RUC de '
      + 'otro cliente — y eso no se deshace con un boton, se deshace con una comunicacion de baja. '
      + 'El rol se enciende por configuracion y decide que piezas NI SIQUIERA SE MONTAN. '
      + '(2) UNA BOLETA RECIEN EMITIDA SALE «no aceptada por SUNAT» Y ESO ES NORMAL: viaja en un '
      + 'resumen diario a las 24 horas, con plazo de hasta 7 dias. Si la pantalla lo pinta en rojo, '
      + 'el colegio llamara por telefono todos los dias. La factura si responde al momento. '
      + '(3) LA COTIZACION NO ES UN COMPROBANTE. No esta entre las 14 operaciones ni entre los 6 '
      + 'tipos: existe solo en su panel. Si compartiera la maquinaria del comprobante, la pantalla '
      + 'mentiria — enseñaria un estado ante SUNAT que no existe y un boton de anular que no anula. '
      + 'Va en pagina aparte y reusa solo las lineas y los totales. '
      + 'ANULAR NO ES BORRAR, y la pantalla no debe preguntarlo: dentro de 7 dias es comunicacion de '
      + 'baja —asincrona, con ticket, no anulada hasta que SUNAT lo diga—; pasados, hay que emitir '
      + 'una nota de credito. Con la fecha delante el sistema sabe cual toca; trasladar esa regla '
      + 'tributaria a quien esta en administracion es cargarle algo que no tiene por que saber. '
      + 'Y LA GUIA DE REMISION NI SIQUIERA SE ANULA POR API: solo desde SUNAT con la Clave SOL. '
      + 'PIEZAS NUEVAS QUE VIAJAN (familia cpe-*, 29 reglas): las LINEAS del documento —tabla de '
      + 'verdad, no rejilla de divs, porque son datos tabulares—, el ESTADO ANTE SUNAT con sus '
      + 'cuatro caras, y la REPRESENTACION IMPRESA. Esta ultima estrena la PRIMERA REGLA @media '
      + 'print del sistema: hasta hoy no habia ninguna, y es la unica superficie cuyo contenido lo '
      + 'manda una norma —el QR es obligatorio desde el 01/01/2019, abajo, negro, maximo 6x6 cm—. '
      + 'Todo lo demas se compone de Campo, Selector, Boton, Confirmacion, Mensaje, Chip y Tarjeta. '
      + 'Ningun color nuevo. '
      + 'SEIS HUECOS DECLARADOS EN LA PROPIA PAGINA, entre ellos que Nubefact NO publica el catalogo '
      + 'de errores de SUNAT —asi que se pinta sunat_description como texto libre, no traducido—, '
      + 'que su manual de retencion se contradice sobre la serie, y que hay nuevas reglas de '
      + 'validacion de notas anunciadas para agosto de 2026 y enero de 2027 cuyo detalle no se leyo.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.86.0', fecha: '2026-08-27',
    que: 'Niubiz — la quinta y ultima pasarela: 77 codigos y un eje que no es el codigo',
    porque:
      'Con esta quedan las CINCO pasarelas conocidas del Peru en el catalogo, todas con el mismo '
      + 'andamiaje psl-* y todas con sus huecos declarados. '
      + 'SU APORTACION PROPIA es el eje del rechazo. Publica 77 codigos de accion: solo DOS son '
      + 'aprobacion (000 y 010) y 75 son rechazo. Pero cada uno trae una columna TIPO DE RECHAZO '
      + 'con tres valores —APROBADO, TEMPORAL, PERMANENTE—, y ESE es el eje que debe gobernar la '
      + 'pantalla: 77 pantallas seria absurdo, y una sola haria reintentar tarjetas robadas. '
      + 'Y ES LA QUE MENOS SE PUEDE PARECER A NOSOTROS: `buttoncolor` solo admite NAVY o GRAY —no un '
      + 'hexadecimal— y el texto del boton de pagar es blanco impuesto, asi que ese par de '
      + 'contraste NO LO CONTROLAMOS y no puede entrar en nuestro candado: es suyo. Si el colegio '
      + 'quiere que el cobro se vea suyo, la via es el formulario desacoplado — que a cambio mete '
      + 'la hoja de estilos de un tercero en nuestra pagina, justo lo que vigilan los candados del '
      + 'empate y de la promesa, y pierde QR, Pago Efectivo y Puntos BBVA. '
      + 'SUS TEXTOS NO SON PARA QUIEN PAGA, y la prueba esta en el encabezado de su propia tabla: '
      + '«RESPUESTA QUE SE VISUALIZA EN BACKOFFICE Y REPORTES». Hablan AL COMERCIO del comprador en '
      + 'tercera persona, y algunos mandan llamar a la central de Niubiz. Eso jamas puede verlo un '
      + 'padre de familia. '
      + 'DOS PANTALLAS QUE NINGUNA OTRA PASARELA PEDIA: la de «ya esta pagado» —su codigo 300 y el '
      + 'HTTP 406 por idempotencia significan que el pedido YA se cobro, no que fallo— y la de '
      + 'Yape, que es un flujo de API aparte con celular y OTP y por tanto la diseñamos entera. '
      + 'SEIS HUECOS DECLARADOS, incluido que su documentacion se contradice sobre la URL de '
      + 'checkout.js en pruebas, y que la exclusividad de Amex SOLO aparece en blogs no oficiales: '
      + 'su campo BRAND confirma que lo procesan, no que sean los unicos.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.85.0', fecha: '2026-08-27',
    que: 'Mercado Pago Peru — y el rechazo deja de ser UNA pantalla para ser TRES',
    porque:
      'Cuarta pasarela, mismo andamiaje psl-*. La documentacion la leyo un agente y trajo dos cosas '
      + 'que cambian el diseño de las cuatro paginas, no solo de esta. '
      + 'PRIMERA: su propia documentacion agrupa los rechazos en TRES FAMILIAS por lo que la persona '
      + 'tiene que hacer — corregir aqui mismo (datos mal escritos), hacer algo fuera (el banco), o '
      + 'NO REINTENTAR (fraude). Y en la tercera pide expresamente impedir nuevos intentos con los '
      + 'mismos datos. Asi que la pantalla de rechazo se parte en tres, y la tercera NO LLEVA BOTON '
      + 'DE REINTENTAR: esa ausencia es la decision de diseño. Un boton de reintentar donde no se '
      + 'debe reintentar encadena rechazos, sube el riesgo del comercio y deja a la familia creyendo '
      + 'que es culpa suya. '
      + 'SEGUNDA: sus treinta mensajes de rechazo vienen EN INGLES incluso en la documentacion en '
      + 'español —comprobado pidiendo la pagina en /es/ y volviendo identica—, y llevan variables '
      + 'dentro que hay que interpolar. Redactarlos en español es trabajo del sistema de diseño, no '
      + 'de la integracion. Es lo contrario de Culqi, que los trae escritos para el pagador. '
      + 'DE PASO ES LA PRIMERA CON TEMA OSCURO DOCUMENTADO (theme: default|dark|bootstrap|flat) y la '
      + 'primera que deja poner NUESTRO anillo de foco dentro de su formulario por variable '
      + '(inputFocusedBoxShadow), que es §2.5.7 cumplido en territorio ajeno. Se recomienda Bricks '
      + 'y no Checkout Pro: Pro redirige —no tiene modo modal, solo redirectMode self o blank— y '
      + 'solo deja estilar el boton. '
      + 'Y SEIS HUECOS DECLARADOS EN LA PROPIA PAGINA, incluida una CONTRADICCION SUYA: su tabla de '
      + 'medios clasifica Yape como bank_transfer y su pagina de integracion lo trata como '
      + 'debit_card. No se resuelve inventando: se pregunta.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.84.0', fecha: '2026-08-27',
    que: 'Openpay Peru, debajo de Culqi — y es la unica de las tres en la que el formulario es NUESTRO',
    porque:
      'Tercera pasarela, con el mismo andamiaje psl-* que las otras dos y sin una sola clase nueva. '
      + 'PERO ROMPE EL PATRON, y eso cambia el diseño entero: su integracion se hace con Openpay.js, '
      + 'que TOKENIZA desde NUESTRO propio formulario y manda los datos directo a Openpay. El '
      + 'navegador de la familia habla con ellos, el colegio nunca ve la tarjeta, y aun asi los '
      + 'campos son `Campo` del sistema. Su documentacion lo dice: usar la libreria «minimiza el '
      + 'alcance de la certificacion PCI». Con Izipay y Culqi el formulario lo pinta su SDK y solo '
      + 'podemos pasarles colores; aqui NO HAY TRAMA A RAYAS. Consecuencia util: el modo oscuro, que '
      + 'quedo abierto con Izipay y sin comprobar con Culqi, aqui esta resuelto — es nuestro CSS. '
      + 'DE SU DOCUMENTACION PERUANA: las agencias por su nombre —BBVA, BCP, Interbank, Kasnet, Caja '
      + 'Arequipa, Caja Huancayo— y Yape; las cuotas sin intereses SOLO con tarjetas BBVA y DINERS; '
      + 'y el `device_session_id` del antifraude. Lo de las cuotas no es dato de backend: ofrecer '
      + '«paga en cuotas» a quien trae una Visa de otro banco es prometer lo que no se le va a dar. '
      + 'Y LO QUE NO SE PUDO VERIFICAR VA ESCRITO EN LA PAGINA, no rellenado: la tabla de codigos de '
      + 'rechazo de Openpay NO se pudo leer — sus paginas de documentacion devuelven contenido vacio '
      + 'a una lectura automatica porque se pintan con JavaScript. De la serie 3000 solo se '
      + 'confirmaron 3004 y 3005, y ni siquiera desde su documentacion peruana. En la de Izipay hay '
      + 'diez codigos literales y en la de Culqi doce con el texto del pagador ya redactado; aqui '
      + 'hay que pedirla. Un codigo de rechazo inventado manda a una familia a llamar al banco '
      + 'equivocado, asi que no se inventa.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.83.0', fecha: '2026-08-27',
    que: 'Nace la pagina de Culqi, debajo de Izipay y con el MISMO andamiaje',
    porque:
      'Encargo del responsable: buscar la documentacion de Culqi, generar su pagina «manteniendo los '
      + 'colores de Izipay» y ubicarla debajo. Lo de mantener los colores no es estetica: DOS '
      + 'PASARELAS DISTINTAS NO PUEDEN DAR DOS PANTALLAS DISTINTAS A QUIEN PAGA. Por eso la pagina '
      + 'no trae ni una clase nueva — reusa entera la familia psl-* que la de Izipay dejo viajando '
      + 'en la v1.82.0, y por tanto hereda su garantia de promesa=entrega sin pedir nada. '
      + 'DE SU DOCUMENTACION: los seis metodos con sus claves de paymentMethods, los doce '
      + 'decline_code con sus DOS mensajes literales, las claves de settings/options/appearance, '
      + 'los tres menuType y las variables CSS de appearance.variables. '
      + 'TRES DIFERENCIAS REALES CON IZIPAY, y las tres cambian decisiones: '
      + '(1) Culqi deja estilar MUCHO mas — variables CSS y appearance.rules sobre 30+ clases suyas '
      + 'Y SUS ESTADOS, asi que el anillo de foco del sistema puede entrar en su formulario, que es '
      + 'lo que con Izipay no se podia; y el modo oscuro PARECE resoluble, aunque sin comprobar. '
      + '(2) El texto del rechazo lo redacta Culqi: su respuesta trae user_message escrito para '
      + 'quien paga. Con Izipay tuvimos que redactar esa columna nosotros. '
      + '(3) Agente y billetera NO TERMINAN EN EL ACTO: devuelven un codigo para pagar despues, asi '
      + 'que hay un quinto estado que en Izipay no existe — y detras, un webhook. Sin el, la familia '
      + 'paga y el colegio no se entera. Eso no es una pantalla, es negocio, y va declarado.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.82.0', fecha: '2026-08-27',
    que: 'R105: la pasarela de pagos VIAJA — sin eso, su promesa no se podia garantizar',
    porque:
      'R105 · Correccion de una decision propia de la v1.80.0. La pagina de Izipay nacio como '
      + '«composicion, solo catalogo», asi que sus clases `psl-*` NO viajaban en la hoja. La '
      + 'consecuencia la pidio mirar el responsable y es exacta: LO QUE NO VIAJA, '
      + '`verificar-promesa` NO LO COMPARA. Un producto que montara la pantalla del cobro tenia que '
      + 'rehacer el andamiaje a ojo — que es literalmente el defecto que este sistema existe para '
      + 'eliminar, y el que ya costo 3.983 lineas con la tabla. '
      + 'AHORA VIAJA: 26 reglas, y con ellas el candado de la promesa compara siete superficies '
      + 'nuevas del cobro —la banda del total, su monto, el contenedor del SDK, la linea del total, '
      + 'los estados aprobado y rechazado, y los datos de la constancia— a cinco anchos. El barrido '
      + 'del marcado paso de 1.065 a 1.144 elementos y de 218.948 a 235.237 propiedades. Y el '
      + 'candado de la cascada las resuelve ademas a los ONCE anchos, que es lo que responde a si '
      + 'la pagina aguanta en estrecho. '
      + 'LO QUE NO VIAJA, Y ES DELIBERADO: todo lo que se llama `psl-demo-*` — el navegador '
      + 'dibujado, el marco de 390 y, esto es lo que importa, EL FORMULARIO FALSO DE TARJETA. Ese '
      + 'marcado imita el que pinta el SDK de Izipay, y entregarlo seria invitar a un producto a '
      + 'maquetar campos de tarjeta propios. Los campos de tarjeta los pinta Izipay o no los pinta '
      + 'nadie. Los corta `esParteAndamio`, que ya sabia hacerlo. '
      + 'VISTO FALLAR: se cambio a mano un color de `.psl-hero` en la hoja entregada y el candado de '
      + 'la promesa salio en rojo señalando esa banda. Restaurada, verde.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.81.0', fecha: '2026-08-27',
    que: 'R104: el catalogo enseñaba SOLO la variante con lupa, que es justo la que NO sale por omision',
    porque:
      'R104 · Lo reporto Control Administrativos V2.0, y no viendolo fallar: contandolo. En el '
      + 'catalogo habia SEIS demostraciones de `.sel-caja` y las seis llevaban `sel-con-lupa`; cero '
      + 'enseñaban el estado por omision. Pero `conLupa` vale false desde R100, asi que lo que '
      + 'recibe un consumidor sin pedir nada es el selector SIN lupa. '
      + 'LO QUE COSTO: compararon su pantalla contra el catalogo y concluyeron que al componente le '
      + 'faltaba CSS —«no tiene la lupa»—. No era cierto: pintaban las clases exactas contra la hoja '
      + 'exacta. El catalogo NO DABA FORMA DE COMPROBARLO. Una tarde ajena por una demo que faltaba. '
      + 'AHORA SE ENSEÑAN LAS DOS: la de por omision primero —el «Pruebalo» y los cuatro estados van '
      + 'sin lupa— y la variante con lupa al lado, etiquetada con su caso. Quedan 6 sin lupa y 2 con '
      + 'ella, contra las 6 y 0 de antes. NO se cambio el defecto: `conLupa = false` es correcto y '
      + 'sale de su propio reporte R100. '
      + 'Y NACE UN CANDADO, porque su peticion era una regla general y no un arreglo: «si una prop '
      + 'cambia lo que se VE y tiene un valor por omision, el catalogo deberia enseñar el valor por '
      + 'omision». `verificar-omision.mjs` lo comprueba SIN LISTA: toda regla de la hoja que exija '
      + 'dos clases en el mismo elemento —`.sel-caja.sel-con-lupa`— declara un modificador sobre una '
      + 'base, y si el catalogo enseña esa base siempre con su modificador y nunca sin el, el estado '
      + 'por omision no se puede mirar. 80 reglas compuestas, 0 falsos positivos, y VISTO EN ROJO '
      + 'contra el catalogo de ayer: encuentra exactamente `.sel-caja` sin `.sel-con-lupa`. '
      + 'POR QUE HACIA FALTA UNO NUEVO: el de la promesa compara las propiedades de lo que SE PINTA, '
      + 'el del elemento sus etiquetas, el del empate el orden de sus reglas. Los tres miran lo '
      + 'pintado, y esto era una variante que existe en el codigo y NO SE PINTABA en ninguna demo. '
      + 'No hay nada que comparar, y por eso los tres salian en verde con el defecto delante.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.80.0', fecha: '2026-08-27',
    que: 'El catalogo estrena grupo «Pasarela de pagos», con la pagina de Izipay',
    porque:
      'Encargo del responsable: las pantallas del cobro con Izipay, con nuestro sistema de diseño. '
      + 'Antes de dibujar se leyo SU documentacion — no se invento ni un campo ni un codigo. '
      + 'LO PRIMERO CAMBIA EL ENCARGO: el formulario de tarjeta NO lo pintamos nosotros. Lo pinta su '
      + 'SDK dentro de un `container` que le damos, y su documentacion lo dice: «el ancho y el alto '
      + 'del formulario se ajustan a las medidas del elemento contenedor». Lo unico que se le puede '
      + 'pasar son nuestros colores, por `appearance.customTheme`. En la pagina, la trama a rayas '
      + 'marca donde acaba nuestro terreno — que no es un adorno, es la frontera. '
      + 'LO QUE SI ES NUESTRO y es la mayor parte: el resumen del cobro, los cinco estados, la '
      + 'constancia, y el boton de pagar — con `showButtonProcessForm: false` el SDK deja de pintar '
      + 'el suyo y se dispara con `checkout.form.events.submit()`, asi que puede ser nuestro Boton. '
      + 'ES UNA COMPOSICION, NO UN ELEMENTO, y por eso sus clases `psl-*` son SOLO_CATALOGO y no '
      + 'viajan: la pagina se arma con Tarjeta, Mensaje, Progreso, Boton, Campo y Chip, que si '
      + 'viajan. Lo que se copia son los componentes, no este marcado. '
      + 'EL COLOR SALE DE `identidad-1..4` CON `identidad-texto`, que es un par VERIFICADO a 4,5:1 '
      + 'en los dos modos. No se autorizo ningun color nuevo: cobrar dinero es la pantalla donde '
      + 'menos se puede improvisar un color que nadie midio. '
      + 'Y el nombre es «Izipay», con i. El encargo llego como «IzyPay»; un nombre de proveedor mal '
      + 'escrito en el catalogo se copia.',
    rompe: [],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.79.0', fecha: '2026-08-27',
    que: 'R103: el selector con busqueda ya se puede vaciar, ocultar su rotulo y ofrecer «Crear»',
    porque:
      'R103 · Lo reporto Control Administrativos V2.0 leyendo el codigo, y el defecto principal NO '
      + 'era una falta: era una MENTIRA. `onCambio` solo salia de `elegir()`, siempre con un valor '
      + 'real, asi que SelectorBusqueda jamas emitia `null` aunque su firma dijera '
      + '`(valor: string | null) => void`. Un tipo que documenta un camino que no existe bloquea el '
      + 'componente en cualquier campo OPCIONAL: quien lo lee espera poder recibir null y no puede. '
      + 'Su propio planteamiento lo cerraba bien: o sobra el `| null`, o falta el camino. Falta el '
      + 'camino. '
      + 'SE RESUELVE CON EL MISMO GESTO QUE EL SELECTOR — su opcion vacia— y no con la prop booleana '
      + 'que propusieron (`permiteVaciar`), por dos razones: el vocabulario ya existe y se llama '
      + '`vacio`, y pedir el TEXTO obliga a nombrar el estado vacio. «Todos», «Sin asignar» y '
      + '«Cualquiera» no significan lo mismo, y un booleano los borra todos en un «— Ninguno —» '
      + 'generico que no dice que pasa al elegirlo. Sin `vacio` no se puede vaciar, asi que lo que '
      + 'ya esta en produccion no cambia — que era su condicion. '
      + 'Y SI, TAMBIEN RETROCESO sobre el campo vacio, el atajo que pidieron. Pero como acelerador y '
      + 'no como unica puerta: un gesto que solo existe en el teclado deja fuera a quien usa el '
      + 'raton, asi que el camino principal es el mando de la lista. '
      + 'LOS DOS HUECOS QUE SEGUIAN ABIERTOS, cerrados de paso. `etiquetaOculta` la tenian `Campo` y '
      + '`Selector` y faltaba solo aqui —era su «hueco 16», y se estaban apañando con `Selector` '
      + 'para no anunciar el rotulo dos veces bajo una cabecera de columna—. Y `onCrear` recibe LO '
      + 'TECLEADO: la fila de «no hay coincidencias» deja de ser un cartel y pasa a ser el camino, '
      + 'con raton y con Enter —sin lista no hay opcion activa que Enter pudiera elegir, asi que ahi '
      + 'esa tecla estaba libre—. Tab no lo dispara: salir de un campo no es pedir un alta. Y '
      + 'pulsarlo no elige ni limpia, porque el alta es del producto y puede cancelarse.',
    rompe: [
      'Nada. Las tres props son **opcionales y apagadas por omision**: sin `vacio` no se puede '
      + 'vaciar, sin `onCrear` la fila de «no hay» sigue siendo el cartel de siempre, y '
      + '`etiquetaOculta` por omision deja la etiqueta a la vista.',
      'Un aviso de lectura, no de rotura: si su codigo hacia `if (valor === null)` sobre lo que '
      + 'emite este componente, esa rama **nunca se ejecutaba** y ahora puede ejecutarse. Es lo que '
      + 'se estaba pidiendo, pero conviene mirarla antes de encender `vacio`.',
    ],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.78.0', fecha: '2026-08-27',
    que: 'R102 (segunda parte): la carga de imagen deja de ser la excepcion — las tres arrancan iguales de verdad',
    porque:
      'R102 · La v1.77.0 dejo `caja` como defecto de CargaImagen para no reformar en silencio los '
      + 'selectores de foto y de logo ya en produccion. El responsable lo reviso EN EL CATALOGO y la '
      + 'medicion le dio la razon: de las tres cargas solo dos arrancaban iguales sin tocar nada — '
      + 'CargaId y CargaPdf emitian la fila comun, y CargaImagen su propia caja de 96px. El anuncio '
      + 'decia una cosa y el comportamiento por omision otra. Si se pidio que las tres arrancaran '
      + 'igual, LA QUE HAY QUE PEDIR ES LA EXCEPCION, no la regla. '
      + 'TODO EN UNA SOLA LINEA, tambien el rotulo, y tambien pedido por el: «Foto del trabajador · '
      + 'Cambiar foto · Foto del trabajador, todo en una sola linea». El rotulo pasa DENTRO de la '
      + 'fila. Es la excepcion declarada a la regla del formulario —la etiqueta va encima del '
      + 'campo— y se sostiene porque aqui no encabeza una caja de escribir: encabeza un mando, como '
      + 'ya hacen el filtro de la barra y el tamaño de pagina de la paginacion. Se declara el coste: '
      + 'con rotulos de distinta longitud, dos filas seguidas no alinean sus disparadores. '
      + 'LA FOTO, REDONDA EN LA FILA, y sin crecer: 22px como las demas, solo cambia el radio. Se ve '
      + 'en circulo en la ficha y en la tabla, y aqui tiene que ser la misma persona con la misma '
      + 'pinta. Un logo no: el circulo mentiria sobre su forma. '
      + 'Y TRES DUPLICADOS QUE LA REVISION MIDIO EN EL PAQUETE INSTALADO. `.ci-et` no fijaba el '
      + 'color, asi que en un mismo formulario el rotulo de la imagen podia salir de otro tono que '
      + 'el del PDF y el del ID. `.ci-nota` y `.ci-error` eran declaraciones IDENTICAS a las `.cx-*` '
      + 'con otro nombre. Y el vacio se llamaba `.ci-vacia` — otro nombre, otro genero y ademas otro '
      + 'comportamiento. El propio R102 habia retirado `.cpdf-ayuda` con el argumento de que dos '
      + 'nombres para el mismo estilo es la manera de que un dia se separen, y no lo habia aplicado '
      + 'aqui. De `.ci-*` queda solo lo suyo: la caja, la mascara y el editor de encuadre.',
    rompe: [
      '**`CargaImagen` cambia de forma sin que hagan nada**: pasa de la caja de 96px a la fila de '
      + '36. Donde la caja era lo correcto —una pantalla dedicada a poner esa foto o ese logo— hay '
      + 'que pedirla ahora con `presentacion="caja"`. Es el cambio con mas alcance de esta version '
      + 'y por eso va el primero.',
      'Si maquetaron a mano la carga de imagen, **`.ci-et`, `.ci-nota`, `.ci-error` y `.ci-vacia` '
      + 'desaparecen de la hoja**: pasan a `.cx-et`, `.cx-nota`, `.cx-error` y `.cx-vacio`. El '
      + 'centrado del vacio dentro de la caja sigue, ahora como `.ci-caja .cx-vacio`.',
      'El rotulo de las tres cargas **va dentro de la fila**, no encima. Quien lo tuviera colocado '
      + 'aparte con CSS propio lo vera moverse. Con rotulos de distinta longitud, dos filas '
      + 'seguidas ya no alinean sus disparadores: es la contrapartida de tenerlo todo en una linea.',
    ],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.77.0', fecha: '2026-08-27',
    que: 'R102: subir imagen, subir archivo y subir ID arrancan y terminan igual, sin romper el formulario',
    porque:
      'R102 · Lo pidio el responsable con estas palabras: «subir id, subir archivo, subir imagen, todas '
      + 'inician y terminan de forma similar sin romper el flujo». Y el defecto que arreglaba era '
      + 'MEDIBLE, no de gusto: un .campo mide 36,45px medido en el catalogo con el navegador — 13px de texto con 18,85 de '
      + 'interlinea real, mas 8+8 de relleno y 1+1 de borde—. CargaImagen pintaba una caja de 96px, '
      + 'CargaPdf apilaba la lista ENCIMA del boton —asi que la carga crecia hacia arriba cada vez que '
      + 'se anadia un archivo y el formulario entero se movia— y CargaId ponia dos miniaturas de 48. '
      + 'Las tres rompian la rejilla, cada una a su manera y con su propio marcado. '
      + 'AHORA LAS TRES EMITEN LA MISMA FILA (interno/FilaCarga), asi que no pueden divergir: no es que '
      + 'se parezcan, es que es la misma. El disparador es mini (27,6), la miniatura 22, el adjunto 27, '
      + 'y lo cargado va AL COSTADO del disparador y no encima. Lo que no cabe se CUENTA («+2») en vez '
      + 'de saltar de linea, porque envolver es romper la estatica otra vez, solo que hacia abajo. Y la '
      + 'extension del archivo no se recorta jamas: cortar «boleta-…-2026.pdf» por el final se lleva '
      + 'justo el dato que dice que es. '
      + 'EL FUNCIONAMIENTO INTERNO NO CAMBIA, y lo fijo el responsable: lo que cada carga comprueba, '
      + 'comprime, borronea y entrega es identico. Cambia como se presenta al empezar y que forma tiene '
      + 'el resultado. Por eso CargaImagen conserva «caja» como defecto —cambiarlo reformaria en '
      + 'silencio cada selector de foto y de logo ya en produccion, donde la caja no estorba sino que es '
      + 'el punto: ensena el hueco real donde la imagen va a vivir— y la fila se pide con '
      + 'presentacion="fila". '
      + 'DE PASO, UN AGUJERO PROPIO: el candado de huerfanas leia solo los .tsx sueltos de '
      + 'componentes/src, asi que todo lo extraido a interno/ salia de su alcance justo al extraerse — '
      + 'que es cuando mas falta hace, porque una pieza interna la comparten varios componentes. Las '
      + 'catorce clases cx-* no las miraba nadie, y EditorEncuadre llevaba ahi desde la v1.45.0.',
    rompe: [
      'Si maquetaron a mano el resumen de `CargaPdf`, cambia de sitio: las clases `.cpdf-lista` '
      + 'y `.cpdf-puesto` siguen existiendo DENTRO del panel, pero fuera de el lo cargado se pinta '
      + 'ahora con `.cx-adj`, al costado del disparador. Si usan el componente, no hay nada que hacer.',
      'Si maquetaron a mano `CargaId`, sus clases propias **desaparecen**: `.cid`, `.cid-et`, '
      + '`.cid-fila`, `.cid-minis`, `.cid-mini`, `.cid-mini-img`, `.cid-error` y `.cid-nota` pasan a '
      + 'ser `.cx-*`. Las miniaturas van de **76×48 a 35×22** —la proporcion ID-1 se conserva— y el '
      + 'documento se lee donde se leia antes: en el visor, pulsando la miniatura.',
      '`.cpdf-compacta` y `.cpdf-ayuda` **se retiran de la hoja**: ya no las emite nadie. La ayuda '
      + 'del componente sale ahora por `.cx-nota`.',
      'En `CargaPdf`, el resumen de la fila deja de repetir **dos** datos que el resumen apilado si '
      + 'tenia: el **recuento de paginas** y —con `mostrarPesos` encendido— el **Chip del ahorro**. '
      + 'En 27px de alto no caben, y el chip son ~30 caracteres que en una columna de formulario se '
      + 'recortarian a la mitad: un dato cortado es peor que ese dato donde si se lee, que es el '
      + 'panel. Los dos siguen viajando enteros en `onCambio`.',
      '`CargaImagen` **no cambia sola**: su defecto sigue siendo `presentacion="caja"`. La fila se '
      + 'pide con `presentacion="fila"`, que es lo que va en un formulario.',
    ],
    tokens: { alta: [], baja: [] },
  },
  {
    v: '1.76.0', fecha: '2026-08-25',
    que: 'R101: la tabla arranca ordenada, y la columna que identifica la fila deja de poder desmarcarse',
    porque:
      'R101 · Lo pidio Control Administrativos, y al mirarlo aparecio ademas un control que MENTIA. '
      + 'ARRANCAR ORDENADA. La tabla empezaba sin orden, asi que lo que se veia era el orden de llegada '
      + 'de la consulta — que para quien mira la pantalla no es ningun orden: hace que dos cargas de '
      + 'los mismos datos se vean distintas y que nadie sepa por donde buscar. Ahora arranca por la '
      + 'primera columna ordenable, ascendente. El comparador ya estaba bien: localeCompare en español '
      + 'con numeric, asi que la Ñ cae donde debe y «zapata» en minuscula no se va al final. '
      + 'En modo SERVIDOR no se impone nada, y es deliberado: alli la tabla no ordena, asi que pintar '
      + 'la flecha sin que el backend haya ordenado seria mentir. Si el producto ordena en su consulta, '
      + 'lo declara con ordenInicial y la cabecera lo refleja. '
      + 'LA PRIMERA COLUMNA, FIJA POR OMISION. `columnasFijas` existia desde la v1.25.0 pero su valor '
      + 'por defecto era «ninguna», asi que se podian ocultar TODAS las columnas y quedarse con una '
      + 'tabla de filas en blanco. Para renunciar hay que decirlo: columnasFijas={[]}. '
      + 'Y UN CONTROL QUE MENTIA, que no estaba reportado. La casilla de una columna fija SE PODIA '
      + 'DESMARCAR y la columna seguia ahi: la logica la reponia siempre. El codigo lo justificaba —«no '
      + 'se confia en deshabilitar el control: un disabled se quita desde el inspector»— y el argumento '
      + 'es bueno, pero planteaba una falsa disyuntiva. Ahora se hacen las DOS cosas: la casilla va '
      + 'deshabilitada, que evita el gesto inutil, y la columna se repone igual, que protege el dato. '
      + 'Para eso, `Opcion` de SeleccionMultiple gana `deshabilitada`, util para cualquier grupo con '
      + 'una opcion que no es negociable.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Las tablas que no declaraban orden ahora arrancan ordenadas alfabeticamente por su primera '
      + 'columna. Quien dependiera del orden de llegada de la consulta debe pasar `ordenInicial={null}`.',
      'La primera columna deja de poder ocultarse si no se declaraba `columnasFijas`. Se recupera el '
      + 'comportamiento anterior con `columnasFijas={[]}`.',
    ],
  },
  {
    v: '1.75.0', fecha: '2026-08-24',
    que: 'R100: el selector con busqueda se veia distinto al Selector — la lupa deja de ser obligatoria',
    porque:
      'R100 · Lo reporto Control Administrativos con esas palabras: «se ve distinto a los demas». Y '
      + 'empezaron descartando la causa facil: en su codigo YA usaban SelectorBusqueda del sistema, no '
      + 'un select nativo, asi que el problema era del componente. '
      + 'Medido contra un Selector, propiedad a propiedad en el navegador: MISMO alto (32,7px) y MISMO '
      + 'ancho. De las nueve propiedades que diferian, ocho son intrinsecas del <select> nativo —su '
      + 'flecha de fondo, el ajuste de linea, el recorte— y no se pueden igualar ni tiene sentido '
      + 'intentarlo. La unica que se VE era el sangrado del texto: 32px contra 8, por la lupa. '
      + 'En una columna de formulario, ese campo empezaba el texto un cuarto de pulgada mas a la '
      + 'derecha que todos los demas. Eso es lo que notaban. '
      + 'La lupa NO se retira del sistema: en el buscador de una tabla es correcta, porque alli se '
      + 'busca de verdad. Se vuelve opcional con `conLupa` y por omision no esta — elegir de una lista '
      + 'es el mismo gesto en los dos componentes, y que uno ademas filtre escribiendo es un detalle '
      + 'de interaccion, no otra clase de campo. Si hace falta decirlo, se dice en el placeholder, que '
      + 'es texto y no roba sangrado. '
      + 'El chevron sigue siendo obligatorio: es lo que dice «esto se despliega» y lo que iguala los '
      + 'dos controles. Y el sangrado se separa de la clase base —`input.campo.sel-in` ya no declara '
      + 'padding-left; lo declara `.sel-caja.sel-con-lupa`— asi que quien no pide lupa no lo paga.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Quien use `SelectorBusqueda` y espere ver la lupa tiene que pedirla con `conLupa`. Sin ella el '
      + 'control se ve como un Selector, que es justo lo que se buscaba. El buscador de TablaDatos ya '
      + 'la pide por su cuenta y no cambia.',
    ],
  },
  {
    v: '1.74.0', fecha: '2026-08-23',
    que: 'R99: tres motivos para no repartir un privilegio, y privilegios que son el mismo permiso',
    porque:
      'R99 · Dos huecos que encontro Control Administrativos al montar el panel, y el primero lo '
      + 'argumentaron citando NUESTRO PROPIO CODIGO: «un apagado invita a encenderlo». '
      + 'TRES MOTIVOS, NO UNO. Su matriz distinguia tres cosas que el panel colapsaba en `cerrado`: '
      + 'no se podra conceder NUNCA; existe pero QUIEN REPARTE no lo tiene, asi que no puede darlo; y '
      + 'el permiso TODAVIA NO EXISTE. Con un solo estado las tres se leen igual, y las tres invitan '
      + 'a lo mismo: a insistir. Ahora cada una lleva icono, etiqueta y motivo propios — candado, '
      + 'usuarios, informacion — y ninguna se pinta como interruptor apagado. `cerrado: texto` sigue '
      + 'significando cerrado, asi que nada de lo ya escrito cambia de sentido. '
      + 'PRIVILEGIOS QUE COMPARTEN CLAVE. Un permiso puede cubrir varias acciones, y su ejemplo lo '
      + 'explica mejor que una definicion: «organigrama no tiene opcion de interruptor de crear». '
      + 'Colapsarlos en un control lo probaron y lo descartaron ellos mismos —la accion desaparecia y '
      + 'nadie sabia que existia—, asi que se quedan los dos interruptores, se mueven juntos, y el '
      + 'aviso va en la ETIQUETA: «Editar · va con Crear». Que sea la etiqueta y no un texto aparte '
      + 'tiene consecuencia buena: es tambien el nombre accesible, asi que un lector de pantalla '
      + 'anuncia el enlace ANTES de que se pulse. '
      + 'Y lo que no se puede repartir deja de contar en el «4 de 6»: contarlo hacia que un cargo '
      + 'pareciera incompleto por reglas que no dependen de el. '
      + 'Los dos cambios son ADITIVOS: quien ya integro la v1.73.0 no tiene que tocar nada.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.73.0', fecha: '2026-08-23',
    que: 'R98: PanelPrivilegios gana NIVELES por campo, deja de borrar al apagar el privilegio base, y se verifica a 390px',
    porque:
      'R98 · Tres cosas que pidio Control Administrativos sobre la v1.72.0, y la primera les bloqueaba. '
      + 'NIVELES POR CAMPO. Ademas de conceder un privilegio, un cargo define CUANTO ve de un dato '
      + 'sensible: documento completo, parcial u oculto. No es un interruptor, son tres estados, y no '
      + 'viven en el modulo sino DENTRO de un privilegio —«ver trabajadores» concedido, pero el '
      + 'documento en parcial—. No hacia falta inventar nada: el Segmentado (R69) nacio para este caso '
      + 'exacto y con este mismo ejemplo, el documento 71602303 contra *****303. Se conectan con la '
      + 'clave `privilegio:nivel` en el mismo mapa, para que el producto persista un solo objeto, y '
      + 'solo se reparten si el privilegio esta concedido. '
      + 'APAGAR EL BASE YA NO BORRA, y esta la preguntaron ellos: «guardamos en cada pulsacion, no hay '
      + 'boton de guardar». Hasta la v1.72.0, apagar «ver» ponia todo el modulo a false; con niveles '
      + 'por campo eso destruye configuracion que costo definir, en el acto y sin vuelta atras. Ahora '
      + 'se conserva, que es la misma decision que ya tomo la tabla con sus filtros —«plegar es dejar '
      + 'de ver el control, no dejar de filtrar»—. Lo que NO se conserva es el efecto: nace '
      + '`privilegiosEfectivos()`, que devuelve lo que de verdad se aplica. Guardar el mapa completo no '
      + 'pierde el trabajo; mandar el completo al backend concederia lo que no se concedio. '
      + 'MOVIL, que era su motivo principal para dejar la tabla. Verificado a 390px de viewport REAL '
      + '—en un marco con su propio viewport, porque medir un contenedor estrecho dentro de una ventana '
      + 'ancha no evalua las consultas de medios y da un verde falso—: nada desborda en horizontal, ni '
      + 'la pagina ni el panel ni el segmentado, los chips de la cabecera se retiran, el sangrado de '
      + 'los niveles cae a cero y la cabecera del modulo mide 68px de blanco tactil. '
      + 'Y AL MIRAR LA CAPTURA APARECIO UN DEFECTO PUBLICADO EN LA v1.72.0: cinco iconos de la pagina '
      + 'del panel salian como TEXTO CRUDO —la llamada al icono sin resolver, tal cual— por una barra '
      + 'invertida de mas '
      + 'dentro de un template literal. Ningun candado lo veia. Ahora el generador falla si queda '
      + 'plantilla sin resolver en el marcado, excluyendo el script del catalogo y los ejemplos de '
      + 'codigo, que es donde una plantilla escrita a proposito es legitima — sin esa exclusion daba '
      + 'trece falsos positivos, y un '
      + 'candado con falsos positivos se acaba ignorando entero.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Apagar el privilegio base ya NO pone el modulo a false: lo conserva. Quien dependiera de recibir '
      + 'todo en false al apagar «ver» debe usar `privilegiosEfectivos()`, que devuelve exactamente eso.',
    ],
  },
  {
    v: '1.72.0', fecha: '2026-08-22',
    que: 'R97: nace PanelPrivilegios — repartir permisos por modulo, sin saber de negocio',
    porque:
      'R97 · Lo pidio Control Administrativos y se hizo del SISTEMA y no del producto por una razon: '
      + 'repartir permisos no es un problema de ese producto, es un problema de cualquier aplicacion '
      + 'con roles. El panel no conoce cargos, ni sedes, ni trabajadores: recibe modulos con '
      + 'privilegios y devuelve que esta concedido, asi que sirve igual para un puesto, una persona '
      + 'suelta o una clave de API. El selector del cargo lo pone el producto por children. '
      + 'SE COMPONE, que es la regla 1 de la politica: el Interruptor, el Chip y el Boton son los del '
      + 'sistema. Lo unico propio son 27 reglas de andamiaje. Y el caso dificil ya estaba resuelto — '
      + 'el `cerrado` del Interruptor (R66) nacio literalmente para esto: «quien reparte privilegios '
      + 'no puede conceder los que el mismo no tiene». '
      + 'CINCO DECISIONES, y son las que hacen que dos productos repartan permisos igual: '
      + '(1) hay un privilegio que MANDA —base, «ver» por omision—: apagarlo apaga el modulo y '
      + 'encender otro lo enciende solo, porque «editar sin ver» no significa nada y sin la regla '
      + 'cada backend lo resolveria a su manera; (2) lo cerrado lleva el MOTIVO en texto, no un '
      + 'booleano; (3) lo que no aplica NO SE PASA —una casilla vacia y un permiso denegado no son lo '
      + 'mismo—; (4) lo concedido se ve SIN abrir, porque abrir es para cambiar y no para enterarse; '
      + '(5) con preset, lo modificado se marca y se puede volver. '
      + 'Y lo que NO hace, tambien decidido: no ordena por estado. Subir los concedidos al principio '
      + 'moveria la fila justo despues de tocarla y borraria el orden que traen los datos, que suele '
      + 'ser una escalera de riesgo. El orden lo pone quien pasa los modulos. '
      + 'Se descarto la matriz de acciones por columnas que el producto tenia: con acciones distintas '
      + 'por modulo, la mayoria de las celdas quedan vacias y se lee como una hoja de calculo. Queda '
      + 'dibujada en el mockup por si algun dia hace falta para auditar. '
      + 'Y DE PASO SE CERRO UNA TRAMPA QUE YA HABIA MORDIDO TRES VECES. Los cortes de `ramas` en el '
      + 'catalogo son INDICES sobre `items`: meter un elemento al final lo deja fuera del menu. El '
      + 'comentario del propio codigo contaba dos victimas —Carga de ID y Segmentado— y el Panel de '
      + 'privilegios fue la tercera. Ahora el ultimo tramo es Infinity y una comprobacion nueva exige '
      + 'que los tramos cubran todas las paginas sin huecos ni solapes. '
      + 'Esa comprobacion encontro un defecto que nadie habia reportado: el grupo «Manual de uso» '
      + 'tenia dos tramos hasta el indice 12 y DIECISEIS paginas, asi que las cuatro ultimas no '
      + 'aparecian en ningun menu. Existian y no se podia llegar a ellas.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.71.0', fecha: '2026-08-22',
    que: 'R96: la version decia cosas distintas segun donde se mirara — el generador cruza ahora los cinco sitios',
    porque:
      'R96 · Salio de una revision de coherencia, no de un fallo. El numero de version vive en cinco '
      + 'sitios y dos se habian quedado atras sin que ningun candado dijera nada: '
      + 'componentes/package.json llevaba DOCE versiones parado en la 1.58.1, y el «Estado actual» de '
      + 'CLAUDE.md decia v1.62.0 con el sistema en la 1.70.0. '
      + 'Lo de CLAUDE.md es lo peor de los dos: es el archivo que VIAJA con el repositorio y lo primero '
      + 'que lee quien clona en una maquina nueva, y el mismo avisa de que ese numero «es lo unico que '
      + 'se toca aqui». Un archivo que declara una version que no es se lee como si fuera cierta. '
      + 'Ahora el generador cruza package.json, componentes/package.json, CLAUDE.md, memoria/01-estado '
      + 'y ACTUALIZAR.md, y falla si alguno discrepa. Es la misma familia que llenó el 21 de agosto '
      + '—listas y numeros que dependen de que alguien se acuerde— y se cierra igual: con una '
      + 'comprobacion, no con un recordatorio. Visto en rojo con los dos desfases reales antes de '
      + 'igualarlos.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.70.0', fecha: '2026-08-21',
    que: 'R95: el atajo border-left de .chip borraba el color de TODOS los tonos que perdian el empate — y los semanticos se salvaban por accidente',
    porque:
      'R95 · Lo midio Control Administrativos hasta el ultimo detalle: .chip-identidad-N ponia '
      + 'border-color: var(--identidad-N) y .chip, mas abajo en la hoja, border-left: 3px solid '
      + 'currentcolor. Misma especificidad —una clase cada una—, gana la ultima, y el ATAJO no solo '
      + 'pone grosor y estilo: REESCRIBE el color. Los cuatro tonos salian del color del texto, '
      + 'rgb(44,42,37), y se veian identicos entre si. Los tokens estaban bien; lo que fallaba era la '
      + 'cascada. '
      + 'Es la leccion de R87 aplicada a nuestro propio codigo, dos dias despues de escribirla. '
      + 'Y LOS TONOS SEMANTICOS SE SALVABAN POR ACCIDENTE: el extractor emite .chip-exito dos veces y '
      + 'la segunda copia cae despues de .chip. Apoyarse en eso no es tener una regla, es tener suerte '
      + '— asi que se arreglan TODOS por especificidad, no solo los de identidad. Los tonos de chip y '
      + 'de mensaje pasan a .chip.chip-X y .msj.msj-X, que ganan siempre. '
      + 'EL CANDADO DEL EMPATE NO LO CAZABA, y esa es la parte que importa. Comparaba propiedades por '
      + 'NOMBRE, y border-left no se parece a border-color; ademas solo miraba divergencias entre las '
      + 'dos hojas, y este defecto estaba igual en las dos. Ahora expande los atajos a las longhands '
      + 'que de verdad se pisan, y añade una regla nueva dentro de UNA MISMA hoja: un modificador no '
      + 'puede perder contra su propia clase base. '
      + 'Al estrenarla salieron 26 casos, de los que 17 eran ruido: se indexaba la PRIMERA aparicion de '
      + 'cada regla cuando en CSS manda la ultima, y faltaba descartar los que declaran el MISMO valor '
      + '—.btn-ic repite el display de .btn— y los que llevan !important, como .chip-sin-filete. Un '
      + 'candado que grita por lo que funciona se acaba ignorando entero. '
      + 'Los que quedaron eran REALES y no los habia reportado nadie: .chip-pend y .chip-inact perdian '
      + 'su borde-fuerte igual que identidad, y .app-cascaron pedia 100vh recibiendo los 520px de .app.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Los chips `pendiente` e `inactivo` cambian de aspecto, y a lo que siempre debieron ser: su '
      + 'filete pasa del color del texto a borde-fuerte. Nadie lo habia reportado porque el gris '
      + 'parecia intencionado.',
    ],
  },
  {
    v: '1.69.0', fecha: '2026-08-21',
    que: 'R94: onAjuste entraba en BUCLE INFINITO, y el sombreado desalineaba las columnas segun su contenido',
    porque:
      'R94 · Dos defectos nuestros de la v1.64.0, los dos reportados por Control Administrativos, que '
      + 'ademas tuvo que blindarse el bucle por su cuenta. '
      + 'EL BUCLE. onAjuste se llamaba en el cuerpo del componente, o sea DURANTE EL RENDER. Un '
      + 'consumidor que hiciera lo natural —guardar los avisos en un estado para ensenarlos— entraba '
      + 'en bucle infinito: setState durante el render provoca otro render, que vuelve a avisar. La '
      + 'prueba que lo reprodujo SE COLGO DIEZ MINUTOS antes de matarla; ahora el aviso sale de un '
      + 'useEffect y solo cuando los avisos cambian DE CONTENIDO — comparar la identidad del array no '
      + 'vale, porque es uno nuevo en cada render y el bucle volveria un paso mas alla. La prueba que '
      + 'lo vigila lleva tope de renders para fallar en vez de colgar el CI. '
      + 'EL DESALINEADO. El hueco se repartia con flex-grow, y flex-grow reparte lo que SOBRA. Sobra '
      + 'distinto en cada celda —una con linea de detalle tiene mas contenido que una sin ella—, asi '
      + 'que dos bloques de la MISMA hora en la MISMA fila empezaban a alturas distintas. Ellos lo '
      + 'vieron en pantalla: martes y jueves mas abajo que lunes, miercoles y viernes con el mismo '
      + 'horario. '
      + 'Y esto ya estaba medido a medias: la v1.64.0 declaro «donde tocaria 37,5 % sale 35,5 %» como '
      + 'aproximacion aceptable. Lo que no se vio es que la desviacion NO ES UNIFORME. Una desviacion '
      + 'que cambia con el contenido no es aproximar: es desalinear. Declarar un numero medido no basta '
      + 'si no se comprueba que sea el mismo en todos los casos. '
      + 'Ahora el hueco es flex-basis en PORCENTAJE del contenedor —18 clases hor-q{cuartos}-{celdas}, '
      + 'de 25 %/L a 75 %/L— y el bloque se lleva el resto sin poder encogerse. Medido despues: 37,6 % '
      + 'donde toca 37,5, y desalineacion de 0,00 px entre columnas con y sin detalle. La precision pasa '
      + 'de +-2 puntos a +-0,2, y deja de depender del contenido. '
      + 'De paso: el ejemplo del catalogo se quedo con las clases viejas al cambiarlas, asi que el hueco '
      + 'perdio su tamano y el sombreado no se veia. Nadie lo caza: el candado de huerfanas mira los '
      + 'componentes de React, no el marcado del catalogo. Queda anotado como pendiente.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Las clases hor-fr-1..24 desaparecen y las sustituyen hor-q{cuartos}-{celdas}. Solo afecta a quien '
      + 'escribiera el marcado del horario a mano en vez de usar <Horario>.',
    ],
  },
  {
    v: '1.68.0', fecha: '2026-08-21',
    que: 'R93: la v1.67.0 habria APAGADO el candado en silencio a quien lo desarmaba — y nace el candado de la forma',
    porque:
      'R93 · Lo caza Control Administrativos al actualizar, y es el mas grave de los tres que han '
      + 'reportado hoy. Hasta la v1.66.0 el candado de ESLint era UN bloque y su proyecto copiaba a '
      + 'mano los cuatro campos de candado[0]: name, files, ignores y rules. La v1.67.0 —nuestra, de '
      + 'ayer— metio el analizador delante, y con eso candado[0].rules paso a ser undefined. La '
      + 'actualizacion les habria dejado el candado SIN NINGUNA REGLA ACTIVA Y EN VERDE: ESLint no '
      + 'se queja de un bloque con rules: undefined, simplemente no comprueba nada. '
      + 'Lo vieron porque fueron a mirar la forma de la exportacion ANTES DE CONFIAR EN ELLA, no '
      + 'porque algo fallara. Nadie se habria enterado. '
      + 'Dos arreglos. Uno: el bloque de reglas vuelve a ser candado[0] y el analizador va detras '
      + '—para ESLint da igual el orden, y delante le quitaba el sitio—. Lo correcto sigue siendo '
      + 'esparcir el array entero, y asi lo dice la documentacion, pero un paquete no puede repartir '
      + 'la culpa: si se puede desarmar, alguien lo desarmara, y romperle el suelo en una version '
      + 'menor es fallo nuestro. '
      + 'Dos: nace el CANDADO DE LA FORMA, el decimotercero, con la frase de ellos por bandera — '
      + '«verificar-entrega comprueba que todo SALGA, no que la FORMA se mantenga». Fija en un lock '
      + 'la forma de lo que un consumidor puede desarmar: cuantos bloques tiene el candado de ESLint, '
      + 'cual lleva las reglas, y las rutas publicadas en exports. Cambiarla exige --sellar, y '
      + 'entonces el cambio se ve en el diff y toca decidir si va en rompe. '
      + 'El bloque del analizador NO cuenta como forma, y eso importa: es condicional a que el '
      + 'consumidor tenga typescript-eslint, asi que contarlo haria que el lock dijera una cosa dentro '
      + 'del contenedor y otra fuera. Un candado que depende de donde se ejecute no vale. Se comprueba '
      + 'aparte que, cuando exista, vaya DETRAS. '
      + 'Visto en rojo reintroduciendo el defecto exacto de la v1.67.0 antes de verlo en verde. Y su '
      + 'primera salida MENTIA —decia «presente, y detras» con el analizador delante— porque el rotulo '
      + 'se calculaba antes de la comprobacion: corregido, que un candado no puede mentir en su propio '
      + 'informe.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.67.0', fecha: '2026-08-21',
    que: 'R92: el candado de ESLint no sabia leer TypeScript — moria en el analisis antes de llegar a ninguna regla',
    porque:
      'R92 · Lo reporto Control Administrativos con el caso exacto: «el candado de ESLint no parsea '
      + 'import { type X }, que es TypeScript estandar desde la 4.5». Reproducido tal cual, montando '
      + 'el candado A SOLAS como lo documenta su propia cabecera: «Parsing error: Unexpected token». '
      + 'Y el defecto era mas ancho que el caso: el candado no traia analizador de TypeScript, asi '
      + 'que no parseaba NADA de TS. Ese import es solo donde lo notaron; habria muerto igual con la '
      + 'primera anotacion de tipo. ESLint fallaba ANTES de llegar a ninguna regla del sistema, y el '
      + 'error parecia del archivo del consumidor. '
      + 'LA IRONIA ES LA PARTE QUE ENSENA: el eslint.config.mjs de ESTE repositorio lleva el parser '
      + 'desde hace versiones, con un comentario al lado que explica exactamente este fallo —«sin el, '
      + 'ESLint no sabe leer .tsx y falla con Parsing error ANTES de llegar a las reglas»—. Sabiamos '
      + 'el problema, lo resolvimos PARA NOSOTROS, y entregamos el candado sin el documentando el uso '
      + 'que no funciona. Mismo defecto que el reset box-sizing que no viajaba: lo que el sistema usa '
      + 'y no entrega, lo sufre el consumidor. '
      + 'El analizador se carga con await import y no con un import normal: si el consumidor no tiene '
      + 'typescript-eslint, el candado sigue cubriendo su JavaScript y AVISA por consola, en vez de '
      + 'reventar al importarse o de fallar en silencio. Se declara como peerDependency opcional. Los '
      + 'archivos de declaracion —.d.ts, .d.mts— quedan fuera: no llevan color y solo producian ruido. '
      + 'Y entra la prueba que faltaba, la tercera de probar-con-eslint.sh: el candado A SOLAS, sobre '
      + 'un .tsx con sintaxis de TypeScript, no puede morir en el analisis. Se probo con el candado '
      + 'desarmado y salio en rojo antes de verla en verde. '
      + 'De paso se arregla el PASO 1 de ese mismo script, que exigia cero infracciones cuando hay dos '
      + 'declaradas como deuda en Estados.tsx: fallaba siempre, y una prueba que falla siempre nadie '
      + 'la corre. Ahora tolera exactamente la deuda y falla con cualquier otra.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.66.0', fecha: '2026-08-21',
    que: 'R91: 42 de 105 exportaciones no llegaban al indice — los Props de TODOS los componentes',
    porque:
      'R91 · Lo reporto Control Administrativos con la frase que lo resume: «AjusteHorario no se '
      + 'exporta: anadieron onAjuste pero dejaron su tipo dentro. Lo deduzco del propio componente '
      + 'en vez de meter mano en el paquete». Tenian razon y el fallo era nuestro, de la v1.64.0. '
      + 'Pero al mirarlo no era un olvido puntual: 42 de 105 exportaciones no llegaban a '
      + 'componentes/src/index.ts, y entre ellas los Props de TODOS y CADA UNO de los componentes '
      + '—BotonProps, ChipProps, TablaDatosProps, HorarioProps…—. Un paquete que obliga a deducir el '
      + 'tipo de una prop no ha publicado esa prop. '
      + 'Salen las 42, y el indice DEJA DE DEPENDER DE ACORDARSE: verificar-entrega falla si un '
      + 'componente exporta algo que no llega hasta alli. Lo que no quiera publicarse, que no se '
      + 'exporte del modulo: ahi la decision se ve y se revisa; un export que no llega al indice no '
      + 'es una decision, es un olvido. '
      + 'Es la TERCERA lista escrita a mano que se queda corta el mismo dia: los casos de la promesa '
      + 'que no incluian el filtro (R87), los que no incluian el horario (R90) y este indice. La '
      + 'familia entera esta declarada en la memoria. '
      + 'El candado se vio en rojo antes que en verde, y la primera version NO CAZO NADA: buscaba el '
      + 'nombre en todo el texto del indice y se daba por satisfecha con encontrarlo en un '
      + 'COMENTARIO —el que cita AjusteHorario al explicar por que existe el candado—. Ahora lee los '
      + 'nombres de las clausulas export, no el archivo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.65.0', fecha: '2026-08-21',
    que: 'R90: el candado de la promesa NO MIRABA EL HORARIO — verde por no mirar',
    porque:
      'R90 · Salio de una pregunta, no de un reporte: «¿la entrega es igual a la promesa?», despues '
      + 'de publicar R88 y R89. El candado decia que si. Y era verdad —se comprobo a mano con el '
      + 'motor del navegador, montando el mismo marcado con las dos hojas: 19 elementos, 12.654 '
      + 'propiedades, CERO diferencias— pero el candado no lo sabia: en su lista de casos, escrita a '
      + 'mano, NO HABIA NI UN ELEMENTO DEL HORARIO. Ni el bloque, ni la celda, ni el eje, ni la '
      + 'envoltura. Estaba verde por no mirar. '
      + 'Es el MISMO hueco que dejo pasar R87 con el filtro de columna, y por eso importa mas que el '
      + 'defecto que no habia: una lista escrita a mano se queda corta en cuanto nace un elemento, y '
      + 'no avisa de que se ha quedado corta. Van dos veces. '
      + 'Entran diez casos: la envoltura, la celda, la celda vacia, el eje de horas, el bloque, el '
      + 'bloque con tono de identidad (R88), la pila y el hueco de la fraccion (R89), el chip de '
      + 'identidad y el punto de leyenda. El candado pasa de 921 a 971 elementos comparados y de '
      + '189.379 a 199.674 propiedades. Se vio en rojo a proposito —cambiando la direccion de la '
      + 'pila en la hoja entregada— antes de verlo en verde.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.64.0', fecha: '2026-08-21',
    que: 'R89: la celda del horario deja de ser un interruptor — sombreado en cuartos, y el descarte deja de ser silencioso',
    porque:
      'R89 · Lo pidio Control Administrativos con el argumento que lo cierra: LAS 07:45. Si un '
      + 'bloque solo se dibuja cuando el paso divide sus horas, un trabajador que entre a menos '
      + 'cuarto obliga a dibujar la semana entera en franjas de quince minutos, para todos: 96 '
      + 'franjas en 24 h en vez de 24. '
      + 'AL SONDEAR EL MOTOR APARECIO ALGO PEOR QUE LO QUE DENUNCIABAN. Su premisa era que un '
      + 'bloque desalineado no se dibuja. Medido con el componente real: 07:45–09:00 con paso 60 SI '
      + 'se dibujaba, pero EN LA FILA DE LAS 08:00, con el rotulo «07:45 – 09:00» al lado. Su propio '
      + 'ejemplo, 13:30–15:00, salia pintado de 14:00 a 16:00. No es que no se viera: es que se '
      + 'veia una hora que no era. Y habia cuatro silencios, no uno — fuera de rango, dia '
      + 'inexistente, mas corto que medio paso, y el solapamiento, donde el SEGUNDO bloque pisaba '
      + 'al primero y el primero desaparecia sin rastro. '
      + 'Entra el sombreado en CUARTOS de franja, que es la resolucion que ellos pidieron (25 %, '
      + '50 %, 75 %) y no una rejilla de precision: el relleno redondea, el rotulo no. Se reparte '
      + 'con una pila flexible dentro de la celda —hueco, bloque, hueco— y proporciones, sin una '
      + 'sola medida en pixeles y SIN sacar el bloque del flujo: con position:absolute la fila se '
      + 'quedaba sin nada que la empuje y el texto se salia de una celda de 32px. '
      + 'La tabla, los th scope y los rowSpan/colSpan se quedan EXACTAMENTE igual. Era su condicion '
      + 'y es lo que hace accesible este componente. '
      + 'Y nace onAjuste: nada se descarta en silencio, con motivo por bloque. No avisar es peor que '
      + 'fallar, porque una celda vacia es un estado normal y un bloque que desaparece no deja hueco '
      + 'visible. Hasta el tope de span se dice: seis franjas, y por encima celda entera avisando — '
      + 'un limite que no se dice es otro descarte silencioso. '
      + 'Se descarto el style en linea con variables de geometria, que habria dado el fraccionado '
      + 'exacto al minuto: relajaba la regla 2.5.6 para toda una superficie y el candado dejaria de '
      + 'proteger lo que hoy protege entero. Los cuartos bastan para lo que se pidio.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'El bloque desalineado CAMBIA DE SITIO en pantallas ya montadas, y a mejor: antes se '
      + 'redondeaba a la franja mas cercana —07:45 con paso 60 se pintaba en la fila de las 08:00— '
      + 'y ahora se ancla a la franja donde cae su inicio, con el resto resuelto por el sombreado.',
      'En un solapamiento ahora gana el PRIMER bloque; antes ganaba el ultimo. Si alguien dependia '
      + 'de ese orden sin saberlo, vera el otro bloque.',
      'Bloques mas cortos que medio paso que antes desaparecian ahora SI se dibujan, en cuartos.',
    ],
  },
  {
    v: '1.63.0', fecha: '2026-08-21',
    que: 'R88: los cuatro colores de identidad se exponen en Horario y Chip — el color que AGRUPA, no el que avisa',
    porque:
      'R88 · Lo pidio Control Administrativos V2.0 y el diagnostico era correcto: querian colorear '
      + 'cada bloque del horario por SEDE —un profesor reparte su semana entre dos o tres locales y '
      + 'el color es lo que permite ver donde esta cada tramo sin leer caja por caja— y los tonos de '
      + 'estado no sirven para eso. Su argumento, que es el del propio sistema en la Nota: usar '
      + 'error como color decorativo GASTA el rojo, y un rojo que siempre esta deja de querer decir '
      + '«mira esto». Se quedaban con cuatro tonos que tampoco son una paleta —info, exito, oro y '
      + 'neutro— y que arrastran su propio significado. '
      + 'No hay tokens nuevos: identidad-1..4 e identidad-texto existen desde la v1.7.0, cableados '
      + 'solo a .avatar-N. Sus contrastes estaban medidos y siguen: 6,04 · 7,41 · 6,47 · 7,52, y '
      + 'IGUALES en los dos modos, porque el par es texto-blanco-sobre-color y el modo no interviene. '
      + 'LA FORMA SE DECIDIO MIRANDOLA, con la rejilla real y bloques de estado mezclados. El fondo '
      + 'macizo con texto blanco —que es como se ve el avatar y como lo pedian— cumple el contraste '
      + 'y se lee rapidisimo, pero mide mal la jerarquia: cuatro cajas macizas decorativas pesan mas '
      + 'que el bloque de error en rojo tenue, o sea que la alarma queda por debajo del adorno. Es el '
      + 'mismo error que ellos denuncian, del reves. El titulo en color (5,27–6,55:1) tambien se '
      + 'descarto: aqui el TEXTO de color ya significa estado, y un titulo verde se lee como «bien». '
      + 'Gana el filete de 6px sobre fondo neutro — los de estado llevan 3, asi que el GROSOR '
      + 'DISTINTO es en si la senal de que esto es otra dimension. En el chip el filete se queda en '
      + '3px: dice su grupo en el texto y no compite con ninguna alarma en la misma linea. '
      + 'Y se corrige la doctrina del token, que decia «nunca informan, agrupan ni filtran» escrito '
      + 'pensando solo en el avatar. Ahora: agrupar SI, informar NO —lo agrupado va tambien en texto '
      + 'y con leyenda, SC 1.4.1—, filtrar NO. La condicion no es burocracia: cuatro colores sin '
      + 'leyenda son cuatro adornos, y quien no distinga dos de ellos se queda sin el dato. Seis '
      + 'reglas de contrato, cuatro obligatorias, con prueba detras.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.62.0', fecha: '2026-08-20',
    que: 'R87: el filtro de columna se veia distinto en el catalogo y en la entrega — mismas reglas, distinto ORDEN',
    porque:
      'R87 · Lo encontro la comprobacion de R86, no un reporte: al montar el MISMO marcado con las '
      + 'dos hojas y compararlo en un navegador —24.642 propiedades, 37 elementos— salieron 27 '
      + 'elementos identicos y 10 distintos, todos el filtro de columna de la tabla y lo que arrastra '
      + 'por altura. Medido: font-size 13px contra 12, relleno 8px contra 4, alto del control 36,18 '
      + 'contra 26,73, alto de la fila de filtros 44,84 contra 35,40, y en el select ademas la flecha '
      + 'a 16px contra 13. '
      + 'La causa no es una regla que falte ni que sobre: es el ORDEN. .tb-f y .campo empatan en '
      + 'especificidad —una clase contra una clase— y cuando dos reglas empatan gana la ultima. El '
      + 'extractor agrupa por elemento, asi que .campo (Campo de texto) pasa a ir ANTES que .tb-f '
      + '(Tabla de datos) y el empate se resuelve al reves en cada hoja. '
      + 'Y la respuesta correcta no era elegir entre 12 y 13. Preguntandole al navegador que reglas '
      + 'tocan el control EN EL CATALOGO, las tres de .tb-f —font-size, padding y la flecha del '
      + 'select— PIERDEN alli: son declaraciones que esta pagina no ha mostrado nunca. Muertas en el '
      + 'catalogo y vivas en la entrega por accidente de orden. Se borran, y entonces las dos hojas '
      + 'coinciden POR CONSTRUCCION. Darle mas especificidad a la que pierde habria congelado en la '
      + 'hoja un valor que el catalogo no enseña. .tb-f se queda con lo unico suyo: width 100%. '
      + 'Quien usa el componente NO ve ningun cambio: TablaDatos monta <Campo>, que emite .campo sin '
      + '.tb-f, asi que su filtro ya estaba a 13px y 36,18 — igual que la promesa. El unico que veia '
      + 'otra cosa es quien copia el marcado del catalogo con la hoja entregada. '
      + 'Nace el CANDADO DEL EMPATE: ningun par de reglas que empate en especificidad puede cambiar '
      + 'de ganador entre las dos hojas. Se mide solo sobre las 292 combinaciones de clases que '
      + 'existen de verdad en el marcado —del catalogo y de los componentes—, porque sin ese filtro '
      + 'salen 25.823 pares teoricos como .sr-solo contra .nav-grupo, y una lista asi no se lee. Los '
      + 'otros candados no podian verlo: el de la promesa compara una lista de elementos escrita a '
      + 'mano y el filtro con sus dos clases no estaba en ella; el de la cascada resuelve la hoja que '
      + 'viaja contra si misma, no una contra otra; el del elemento compara etiquetas, no valores.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Solo a quien copie el marcado del catalogo (class="campo tb-f") usando la hoja entregada: su '
      + 'filtro de columna pasa de 12px a 13px y de 26,73px a 36,18px de alto, y la fila de filtros '
      + 'de 35,40 a 44,84. Es el valor que el catalogo enseña desde siempre. Quien usa <TablaDatos> '
      + 'no ve ningun cambio.',
    ],
  },
  {
    v: '1.61.0', fecha: '2026-08-20',
    que: 'R86: un dato, una linea — la celda de la tabla deja de partir el texto y la fila conserva su altura',
    porque:
      'R86 · Lo reporto Control Administrativos V2.0 con la medida hecha y el diagnostico bien '
      + 'hecho: el producto no aplica ninguna clase de ajuste de texto en las celdas, asi que el '
      + 'comportamiento salia entero de nuestra hoja. Verificado aqui, en la hoja QUE VIAJA y en '
      + 'un navegador de verdad, antes de tocar nada: en una columna estrecha tres filas de la '
      + 'misma tabla median 54,7 · 34,0 · 72,3 px con 34 declarados, y en densidad compacta 36,7 '
      + 'con 28 declarados. La altura de fila del componente no era una altura: era un minimo. '
      + 'El argumento de fondo es suyo y es el correcto: como .tb-envoltura YA desplaza en '
      + 'horizontal desde R49, partir el texto no gana espacio — solo rompe la altura que el '
      + 'propio componente fija. Medido tambien eso: el ejemplo en compacta daba scrollWidth 419 '
      + 'sobre clientWidth 419, o sea que ni siquiera se desplazaba. El desbordamiento se estaba '
      + 'absorbiendo hacia abajo, en el unico eje donde habiamos prometido una medida. '
      + 'Entra `white-space: nowrap` en .tb td, y con el las tres excepciones que la medida pide: '
      + 'el estado vacio (.tb-vacio) y el panel de detalle (.tb-detalle > td) vuelven a `normal` '
      + '—son prosa, ya renunciaban a la altura de fila y no hay nada que proteger ahi—, y la '
      + 'sub-tabla plegable (.tb-sub td) tambien deja de partir, porque tenia el MISMO defecto '
      + 'medido: 46,7 px con 30 declarados, y su propia salida horizontal. '
      + 'Se rechaza a proposito la otra mitad del pedido: .tabla-simple td NO lleva nowrap. Ahi el '
      + 'argumento no se sostiene porque no hay altura declarada que romper —la tabla simple no '
      + 'fija ninguna— y sus celdas son prosa POR DISENO (vertical-align: top y line-height 1,45, '
      + 'y la columna .motivo del catalogo lleva frases enteras). Su unica celda nowrap sigue '
      + 'siendo .num, que es la que si es un dato de una sola linea. '
      + 'Verificado a los once anchos por el candado de la cascada, contrato 28 de la tabla, y '
      + 'medido otra vez en el navegador despues del cambio: 34,0 en las tres filas comodas, 28,0 '
      + 'en compacta, 30,0 en la sub-tabla, y la envoltura desplazando en vez de crecer.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Una celda de .tb que hoy dependa de partir en varias lineas —varios chips, una '
      + 'observacion larga— dejara de hacerlo y ensanchara su columna: la tabla se desplaza en '
      + 'horizontal en vez de crecer hacia abajo. Es el cambio pedido, y se declara porque cambia '
      + 'como se ve una pantalla ya montada.',
    ],
  },
  {
    v: '1.60.0', fecha: '2026-08-16',
    que: 'R85 P3: el suelo de 520px de la tabla se puede quitar DICIENDOLO, y es contrato verificado',
    porque:
      'R85 · P3, la que marcaron en rojo. Control Administrativos lo pidio con el argumento '
      + 'correcto, y el argumento es el valor del pedido: su apano era sacar la tabla FUERA de '
      + '.tb-envoltura para que no heredara el min-width de 520px, y eso depende de un detalle '
      + 'interno de nuestra cascada. Textual: «el dia que cambieis ese selector, se nos rompe y no '
      + 'nos vamos a enterar». Un contrato que se descubre leyendo la hoja no es un contrato. '
      + 'La respuesta NO es quitar el suelo: 520px es un buen valor por omision, porque una tabla '
      + 'de datos por debajo de eso apelmaza las columnas y se lee peor estrujada que '
      + 'desplazandola. Para LEER, desplazar esta bien. Para CONFIGURAR no —se pierde de vista la '
      + 'fila mientras se pulsa la columna— y esa es decision de quien monta la pantalla. '
      + 'Asi que se renuncia al suelo diciendolo: clase tabla-libre. '
      + 'Y se verifica en el candado de la cascada, a los once anchos y en las DOS caras: que '
      + 'tabla-libre reciba 0, y que sin declarar nada siga recibiendo 520. La segunda importa '
      + 'igual — si el suelo por omision desapareciera sin querer, tabla-libre seguiria '
      + '«funcionando» y nadie se enteraria de que las tablas de datos perdieron su suelo. '
      + 'La regla nacio sin viajar: el extractor solo se lleva lo que el catalogo usa, y nadie la '
      + 'usaba. El candado la saco en rojo a los once anchos antes de verla verde. '
      + 'Se corrige ademas una premisa suya: dijeron que cualquier tabla dentro de .tb-envoltura '
      + 'obliga a desplazamiento lateral. La tabla de datos emite .tb, no .tabla-simple, y NUNCA '
      + 'tuvo suelo. El de 520 solo alcanza a una .tabla-simple puesta a proposito dentro de la '
      + 'envoltura.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.59.0', fecha: '2026-08-16',
    que: 'R69: nace Segmentado — dos o tres opciones excluyentes en una linea, con el ejemplo de cada nivel',
    porque:
      'R69 · Lo pidio Control Administrativos V2.0 para su pantalla de privilegios, y lo argumento '
      + 'bien: un dato sensible no se ve o no se ve, y tiene un PUNTO MEDIO que es el que hace util '
      + 'el sistema. El documento completo es 71602303, el parcial es *****303, y tres digitos '
      + 'identifican a una persona en una lista sin permitir reconstruir el documento. La regla que '
      + 'gobierna la pantalla entera cabe en una frase suya: cada dato sensible tiene una version '
      + 'reducida que sirve para trabajar, pero no para suplantar. Estaban usando el Interruptor, '
      + 'que tiene dos posiciones y les obligaba a mentir. '
      + 'NO es SeleccionMultiple con modo unica, que ya existe y tambien es excluyente: esa APILA '
      + 'una fila por opcion, y aqui el control se repite en cinco a diez filas de una tabla. '
      + 'Apilado son treinta filas para configurar cinco campos, y a 390px eso deja de ser una '
      + 'pantalla. Una ocupa ALTO por opcion y esta ocupa ANCHO — a diez repeticiones, eso decide '
      + 'si la pantalla existe. '
      + 'El ejemplo va en CADA opcion y no solo en la elegida. Si solo se viera bajo la activa, '
      + 'para saber que concede «parcial» habria que concederlo primero: cambiar un privilegio real '
      + 'de un cargo real para aprender que significa. El ejemplo es la definicion del nivel, y una '
      + 'definicion se lee antes de elegir. '
      + 'Dos opciones es un caso normal y no un componente a medias: la direccion no tiene punto '
      + 'medio —media direccion ya dice el barrio— y el documento no puede ocultarse del todo '
      + '—sin el, dos personas con el mismo apellido son indistinguibles—. '
      + 'R66 llega al nivel. Quien reparte privilegios no puede conceder uno que lo iguale a el '
      + 'mismo, y eso casi nunca cierra el campo: cierra UN NIVEL. El nivel no desaparece, no se '
      + 'pinta apagado y va con su motivo, igual que en el Interruptor. '
      + 'Y el menu volvio a comerse su ultimo elemento. Los cortes de las cinco ramas son INDICES '
      + 'sobre la lista de items: meter uno en medio los corre a todos, y «Panel de la barra» se '
      + 'cayo fuera del ultimo tramo — exactamente lo que ya paso al entrar «Carga de ID», con la '
      + 'misma victima. Lo cazo el candado de la entrega. Queda apuntado que solo se nota cuando el '
      + 'que se cae es el ULTIMO: si un elemento entrara en la rama equivocada, ningun candado lo '
      + 'veria.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.58.1', fecha: '2026-08-16',
    que: 'La memoria se pone al dia: el registro llevaba diez versiones sin reescribirse, y los pedidos de tres dias no existian en el repositorio',
    porque:
      'Dos huecos de rastro, y los dos avisados por el propio repositorio. '
      + '01-estado.md declaraba v1.48.0 con el sistema en v1.58.0. El archivo lleva escrito «se '
      + 'reescribe SIEMPRE» y contaba dos veces que no se habia hecho: esta es la tercera, y es '
      + 'mia. Se reescribe entero con los numeros REGENERADOS, no repetidos de memoria, que es lo '
      + 'que el propio archivo exige. '
      + 'Y los pedidos de R41, R50, R58, R59, R65, R66, R70 y R81 a R84 llegaron por chat y NINGUNO '
      + 'quedo escrito. Un requerimiento que solo vive en una conversacion no se clona: manana '
      + 'alguien lee que el role de Mensaje es elegible y no sabe por que. Queda en peticiones/ con '
      + 'lo pedido, lo entregado, lo corregido de sus premisas y lo que falta. '
      + 'Se anaden dos decisiones. D-23: publicar no es subir a main, y deja de depender de '
      + 'acordarse. D-24: los peores defectos son los que el catalogo NO PUEDE ensenar — cinco '
      + 'pasaron por los once candados en verde entre el 12 y el 16 de agosto, y la leccion es que '
      + 'un candado en verde no dice que el componente funcione, dice que lo que ese candado mira '
      + 'esta bien.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.58.0', fecha: '2026-08-16',
    que: 'R66: el Interruptor gana CERRADO POR REGLA, con su motivo · y el deshabilitado por fin se ve',
    porque:
      'R66 · deshabilitado se lee como «ahora no, vuelve luego»: gris, apagado, temporal. Eso '
      + 'INVITA a buscar la forma de encenderlo. Cerrado dice lo contrario —no se va a poder '
      + 'mientras la regla siga— y el caso que lo motiva es de seguridad: quien reparte privilegios '
      + 'no puede conceder los que el mismo no tiene. '
      + 'El interruptor DESAPARECE y en su hueco va un candado del mismo tamaño, para que la '
      + 'columna no baile: un control que no puede cambiar nunca no es un interruptor, y dejarlo '
      + 'puesto y apagado es prometer una interaccion que no existe. Se pasa EL MOTIVO y no un '
      + 'booleano, porque un candado sin explicacion se lee como un fallo del sistema. Y la opcion '
      + 'no se oculta: si el privilegio no aparece, quien reparte no entiende por que su lista no '
      + 'coincide con la de al lado. '
      + 'DE PASO, R41 otra vez y en el mismo componente. Las reglas del interruptor deshabilitado '
      + 'existian, pero pedian el atributo disabled — y el componente usa aria-disabled a '
      + 'proposito, porque el nativo sale del tabulador y su estado se vuelve indescubrible con '
      + 'teclado—. Asi que NO casaban nunca: conservaba su color de encendido y solo se apagaba el '
      + 'rotulo. Es el tercer sitio donde el mismo defecto aparece con otra cara. '
      + 'Y el catalogo tambien lo pintaba con disabled mientras el componente emitia aria-disabled: '
      + 'corregido, ahora los dos dicen lo mismo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.57.0', fecha: '2026-08-16',
    que: 'R83: nace Mensaje —en flujo y con tono— con su glifo no cromatico · R65: la etiqueta del Interruptor admite marcado · icono informacion, el 46',
    porque:
      'R83 · Existia el CSS de los cuatro tonos y NO existia la pieza. Aviso flota, tiene tono y se '
      + 'va solo; Nota esta en flujo y se queda pero es neutra. Faltaba el tercero: en flujo, se '
      + 'queda, y con tono. Sin el, cada pantalla que no conociera el apano ajeno volvia a dibujar '
      + 'su caja a mano — seis mensajes en tres pantallas, medido por Control Administrativos V2.0. '
      + 'El glifo NO es adorno: el tono se decia solo con color, que es lo que prohibe SC 1.4.1. '
      + 'Quien no distingue el rojo del ambar no sabe si lo que lee es un fallo o una advertencia. '
      + 'De los cuatro glifos que pedian, TRES ya existian —visto, alerta y cerrar—; solo faltaba '
      + 'la i, que entra como icono 46. Su reporte decia que faltaban los cuatro y que el conjunto '
      + 'tenia 30 iconos: son 45, ahora 46. El glifo va oculto al lector, como todo icono del '
      + 'sistema, y el canal equivalente es el role. '
      + 'El role es elegible entre status y alert, con el error interrumpiendo por omision. Los dos '
      + 'sentidos tienen caso legitimo: un error ya leido que solo se repite no debe volver a '
      + 'interrumpir, y un aviso de sesion a punto de caducar si. '
      + 'R65 · la etiqueta del Interruptor era string y no se podia destacar nada dentro. Pasa a '
      + 'aceptar nodos. El nombre accesible no se resiente porque se calcula del subarbol completo, '
      + 'y hay prueba de ello; lo que NO cabe ahi es un control, porque el label se lleva el clic.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.56.0', fecha: '2026-08-15',
    que: 'R41: lo deshabilitado no se veia — el boton no tenia NINGUNA regla :disabled',
    porque:
      'Tercera vez que Control Administrativos V2.0 lo pedia, y era cierto. .btn no tenia ninguna '
      + 'regla :disabled, asi que un boton principal apagado se pintaba con el mismo --accion y el '
      + 'mismo color de texto que uno activo: identico. Lo unico que cambiaba era que no respondia, '
      + 'y eso se descubre pulsando. El campo de texto igual — solo select.campo tenia trato, asi '
      + 'que un input apagado se veia editable. '
      + 'LO MAS REVELADOR: el par accion-texto-desh / accion-deshabilitada YA estaba en el contrato '
      + 'de contraste, declarado como «Boton deshabilitado. Exento por 1.4.3». Se midio y se '
      + 'documento el color de un boton que la hoja nunca llego a pintar. No fue un olvido de '
      + 'diseno: fue un olvido de implementacion sobre una decision ya tomada. '
      + 'El hover no lo resucita —sin eso, .btn-1:hover volvia a pintarlo de azul— y se cubre '
      + '[aria-disabled] ademas del atributo, porque el sistema lo prefiere donde el control tiene '
      + 'que seguir siendo alcanzable. El terciario NO se rellena: es un boton de texto, y darle '
      + 'fondo gris lo convertiria en solido justo cuando deja de poder pulsarse. '
      + 'El campo reutiliza el trato que ya tenia .cg-in en vez de inventar otro: dos tratos '
      + 'distintos para el mismo estado es la deriva que este sistema existe para evitar.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.55.0', fecha: '2026-08-15',
    que: 'R50: el Aviso nacia INVISIBLE y nadie lo veia nunca · R81: EstadoPantalla gana acceso-suspendido · R82: .enlace no marcaba el foco del teclado',
    porque:
      'R50 ES EL PEOR DEFECTO ENTREGADO HASTA HOY. La hoja pone .av con opacity 0 y '
      + 'translateY(-16px) para que entre deslizando, y .av-dentro es lo que lo trae a la vista. El '
      + 'componente NO la anadia nunca. En el catalogo se ve porque alli la pone el guion de la '
      + 'pagina; en cada producto el aviso se montaba, ocupaba su sitio, se anunciaba al lector de '
      + 'pantalla — y no se veia. Ni uno. Control Administrativos V2.0 lo suplia con una pieza '
      + 'propia que recorre el DOM anadiendo la clase desde fuera, y lo habia reportado ya. Ese '
      + 'apano ahora sobra y NO choca: React manda en className, asi que anadir una clase que ya '
      + 'esta no hace nada. Va en un fotograma aparte porque ponerla en el mismo en que se inserta '
      + 'el elemento no anima. '
      + 'R81 · sin-permiso significa «tu cuenta no tiene este privilegio» y su salida es quien '
      + 'administra la aplicacion. Un acceso suspendido por contrato es otra cosa: el privilegio '
      + 'EXISTE y esta suspendido por algo ajeno, y el administrador no puede levantarlo. El propio '
      + 'componente exige que ningun estado sea un callejon sin salida — y con el tipo prestado, la '
      + 'linea de salida decia a quien acudir MAL. El sistema no nombra a quien acudir: eso es del '
      + 'negocio de cada aplicacion, pero obliga a decirlo. '
      + 'R82 · mismo hueco que R70 y por el mismo motivo: .enlace no tenia regla de foco y la '
      + 'generica solo alcanza lo que vive dentro del marco. Y .enlace es la accion de FILA —el '
      + 'manual manda usarlo ahi para no convertir la tabla en una rejilla de botones—, asi que en '
      + 'una tabla de veinte filas el anillo es lo unico que dice en cual estas.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.54.0', fecha: '2026-08-15',
    que: 'R71: la nota de CargaImagen se retira cuando ya hay imagen',
    porque:
      'Lo reporto el responsable con un caso concreto: una nota de tres frases —donde se ve el '
      + 'logo, quien lo mantiene y que pesa hasta 8 MB— que no cabia debajo de la vista previa. '
      + 'El texto NO es del sistema: llega por la prop nota y lo escribe el producto. Lo que si es '
      + 'del sistema es CUANDO se ensena, y ahi tenian razon. La nota es instruccion para ELEGIR un '
      + 'archivo, y cumplida esa funcion se queda debajo de cada campo lleno ocupando sitio sin '
      + 'decir nada nuevo. '
      + 'Se retira con la imagen presente y NO con el avatar de reserva: el avatar significa que la '
      + 'foto todavia falta, y ahi la instruccion sigue haciendo falta. El error no se retira nunca '
      + '—eso hay que verlo siempre—, y hay prueba de las dos cosas. '
      + 'NO se movio al dialogo, que es lo que se pidio literalmente, y conviene decir por que: el '
      + 'orden real es clic → selector de archivos del sistema → dialogo de encuadre, asi que una '
      + 'nota que viviera en el dialogo diria «hasta 8 MB» DESPUES de haber elegido el archivo. La '
      + 'restriccion se lee antes de elegir o no sirve de nada. '
      + 'Se anade al contrato que la REDACCION es del proyecto: el sistema decide cuando se ve, y '
      + 'tres frases no caben debajo de una vista previa de 96px.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.53.2', fecha: '2026-08-14',
    que: 'R70: la tarjeta pulsable no marcaba el foco del teclado — WCAG 2.2 SC 2.4.7',
    porque:
      'PRIORITARIO, y es una regla. .tn-pulsable no tenia NINGUNA regla de foco, y la generica del '
      + 'sistema solo alcanza lo que vive dentro del marco de aplicacion —[data-marco], .marco, '
      + '.lat—: una tarjeta en una pantalla de aterrizaje esta FUERA, asi que no la tocaba nada. Se '
      + 'quedaba con el anillo por defecto del navegador sobre una tarjeta que ya trae su propio '
      + 'borde de 1px, y ahi apenas se distingue. '
      + 'El agravante, que es lo que lo hace prioritario: al pasar el RATON si cambia el borde a '
      + 'color de accion. Quien navega con teclado recibia MENOS señal que quien usa raton, y es al '
      + 'reves de como tiene que ser — §1.3 del documento dice que con teclado te pierdes, y este '
      + 'era un caso literal. Aparecio en la pantalla de aterrizaje del responsable. '
      + 'Mismo anillo que el resto del sistema: 2px de --foco con 2px de separacion. Y se suma al '
      + 'hover en vez de sustituirlo, asi que las dos formas de navegar tienen su señal.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.53.1', fecha: '2026-08-13',
    que: 'El publicador comprueba que ACTUALIZAR.md hable de la version que se publica',
    porque:
      'Se descubrio publicando la v1.53.0: el documento seguia mandando instalar la v1.51.1, cuyo '
      + 'ZIP la poda acababa de borrar. O sea que el documento que explica como descargar mandaba a '
      + 'una descarga que ya no existia — y era exactamente la clase de fallo que el publicador se '
      + 'acababa de escribir para impedir. Ahora se niega si ACTUALIZAR.md no nombra la etiqueta que '
      + 'se va a publicar. '
      + 'Se corrigen ademas dos cifras que el reemplazo global habia estropeado: el ZIP son 51 '
      + 'archivos y no 53 —dos candados dejaron de viajar en la v1.52.0— y los treinta componentes '
      + 'viajan desde la v1.50.0, no desde la que toque publicar hoy. Y se documenta la poda para '
      + 'quien la sufra: solo la ultima version conserva su ZIP, la etiqueta se queda, y el ZIP de '
      + 'una version vieja se reconstruye desde su etiqueta si hace falta.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.53.0', fecha: '2026-08-13',
    que: 'R65: publicar deja de ser tres pasos a mano — las dos vias garantizadas y los ZIP viejos podados',
    porque:
      'ORDEN DEL RESPONSABLE: siempre garantizar que se pueda actualizar por npm Y descargando '
      + 'directamente, y borrar los ZIP de versiones anteriores. '
      + 'Subir a main NO es publicar. El area de sistemas instala de dos formas —por etiqueta con '
      + 'npm, y bajando el ZIP— y las dos dependian de que alguien se acordara de tres pasos '
      + 'sueltos. Ya fallo: las etiquetas se cortaban en v1.38.0 con el sistema en v1.48.0, y '
      + 'ACTUALIZAR.md mandaba instalar una etiqueta que no existia. Nadie podia actualizar, y nada '
      + 'lo comprobaba. Es el MISMO defecto que la lista de componentes del empaquetador (R60) y '
      + 'que la lista de candados del CLAUDE.md: un paso que depende de acordarse. '
      + 'Ahora es un comando que pone la etiqueta, publica con el ZIP adjunto y poda los ZIP '
      + 'anteriores. Se niega si el arbol esta sucio, si HEAD no coincide con origin/main, o si la '
      + 'etiqueta ya existe apuntando a otro commit — y eso ultimo NO se arregla moviendo la '
      + 'etiqueta, que es el defecto abierto de la v1.10.5: se sube de version. '
      + 'La poda toca los ZIP y NADA MAS. Las etiquetas y las publicaciones se quedan, porque '
      + 'borrarlas romperia el npm install de una version vieja, que es lo contrario de lo que se '
      + 'pide garantizar. Y un ZIP borrado no se pierde: se reconstruye desde su etiqueta.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.52.1', fecha: '2026-08-13',
    que: 'R64: el medio de la tarjeta es SU PROPIO bloque contenedor',
    porque:
      'Lo reporto Control Administrativos V2.0 al aceptar la entrega, y es una sola declaracion. '
      + '.tna-editar es position absolute y .tn-medio no declaraba position, asi que su bloque '
      + 'contenedor era .tna: la tarjeta entera. En el catalogo se veia bien POR ACCIDENTE —el medio '
      + 'es el primer hijo y esta pegado arriba, asi que top 8px caia donde parecia—, y por eso ni '
      + 'la captura ni el candado de la promesa lo delataron. '
      + 'Dos formas de romperse. Si algo se cuela por encima del medio, el boton se queda donde '
      + 'estaba. Y la peor, que no estaba en el reporte: medioAccion es prop PUBLICA de Tarjeta, y '
      + 'una Tarjeta normal no lleva .tna, asi que ahi no habia NINGUN ancestro posicionado y el '
      + 'boton se iba al primero que encontrase, fuera del componente.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.52.0', fecha: '2026-08-13',
    que: 'R62: nace el candado del ELEMENTO — lo que el catalogo ensena y lo que el componente emite',
    porque:
      'Lo pidio el responsable tras verse el hueco dos veces en la misma semana. R56 y R58 se '
      + 'colaron por el MISMO sitio: el catalogo pintaba la tarjeta pulsable como <a> y el '
      + 'componente la emitia como <button>, y la hoja estilizaba h4 donde el componente emitia h3. '
      + 'En los dos casos la tarjeta se veia perfecta en el catalogo y mal en cada producto, y el '
      + 'candado de la promesa NO PODIA VERLOS: resuelve la cascada sobre el MISMO marcado, asi que '
      + 'cuando lo que difiere es el elemento, le das lo mismo a las dos hojas y responden lo mismo. '
      + 'Nada mas escribirlo encontro CINCO divergencias mas que nadie habia visto, la peor '
      + '.sel-notas: la hoja trae una regla .sel-notas p que el componente no puede casar nunca, asi '
      + 'que la tipografia de la ayuda del selector no se aplica en ningun producto. Se declaran con '
      + 'su dano real en vez de arreglarse a la carrera, y el candado falla tambien si una entrada '
      + 'de deuda deja de divergir y no se poda. '
      + 'Se retiro una segunda comprobacion —el nivel de encabezado— porque daba un falso positivo '
      + 'en .pant-fila: saber que encabezado es de que caja pide entender el anidado, y la '
      + 'aproximacion por cercania se colaba en el elemento siguiente. Un candado que grita en falso '
      + 'se desactiva a la semana.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.51.1', fecha: '2026-08-13',
    que: 'La via de DESCARGA entra en el manual, y se declara el hueco de etiquetas',
    porque:
      'El area de sistemas actualiza por npm, pero tiene que poder BAJAR la version igual, y '
      + 'ACTUALIZAR.md solo documentaba npm. El ZIP de entrega esta en .gitignore, asi que quien '
      + 'clonaba el repositorio no tenia de donde descargarlo: ahora cada version se adjunta a su '
      + 'publicacion en GitHub y el documento dice como, con las dos vias y la diferencia entre '
      + 'ellas. '
      + 'Se declara ademas lo que faltaba y nadie habia escrito: las etiquetas entre v1.39.0 y '
      + 'v1.50.0 NO EXISTEN. Un documento que manda instalar por etiqueta sin avisar de que hay '
      + 'doce sin crear manda a un 404. '
      + 'Y es version aparte, no un retoque de la v1.51.0, porque el commit de documentacion salio '
      + 'DESPUES de etiquetar: quien instalara la v1.51.0 recibiria el manual sin la seccion de '
      + 'descarga. Mover la etiqueta habria sido mas comodo y es exactamente el defecto que este '
      + 'mismo dia se le reprocho a la v1.10.5 —una etiqueta movida entrega cosas distintas segun '
      + 'cuando la bajes—. Se corrige avanzando, no reescribiendo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.51.0', fecha: '2026-08-13',
    que: 'R61: la cuadricula de tarjetas se entrega, y el manual pasa a mandar a los componentes en vez de describir su anatomia',
    porque:
      'ORDEN DEL RESPONSABLE: «actualiza todo para usar las nuevas cards». Y al recorrer el sistema '
      + 'para hacerlo aparecio lo que faltaba para que fueran usables. '
      + 'La cuadricula estaba resuelta en el catalogo y NO viajaba, por un motivo que nadie habia '
      + 'mirado: se llamaba .tn-rejilla, y el extractor trata como andamiaje toda clase acabada en '
      + '-rejilla —lo hace por una razon buena, ahi viven las rejillas de muestras del catalogo—. '
      + 'Asi que el catalogo tenia la disposicion hecha y cada producto la rehacia con su propio '
      + 'grid-template-columns. Con nombre propio, tn-cuadricula, sale del filtro y se entrega. Es '
      + 'la quinta implementacion de cuadricula del paquete y la primera publicada. '
      + 'El manual §5.4 describia la anatomia de la tarjeta de movil —«nombre, metadatos, chip, '
      + 'monto, divisor y Ver detalle»— sin decir que eso YA ES TarjetaPersona: un manual que '
      + 'describe la anatomia en vez de nombrar el componente esta pidiendo que lo reconstruyan. '
      + 'Ahora hay una §5.5 que dice cual de las tres tarjetas usar, entrega la cuadricula y '
      + 'explica por que TarjetaAccion existe —tres botones con el mismo onClick son tres paradas '
      + 'de tabulador para una sola accion—.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.50.0', fecha: '2026-08-13',
    que: 'R58: el titulo de la tarjeta salia sin estilo · R59: TarjetaAccion, una accion y cuatro sitios donde pulsarla · R60: seis componentes publicados que NO viajaban en el ZIP',
    porque:
      'R58 es el hermano de R56 y aparecio por el mismo camino: la hoja estilaba `h4`, el componente '
      + 'emitia `h3` y el catalogo usaba `h4`. Asi que el titulo de la tarjeta salia SIN NINGUN '
      + 'ESTILO en cada producto —con el h3 por defecto del navegador, grande y con margenes— '
      + 'mientras el catalogo se veia bien. La correccion no es cambiar el numero: es que la hoja '
      + 'DEJE DE ELEGIR el nivel. Ahora estiliza h2, h3 y h4 igual y el nivel lo pone quien conoce '
      + 'la jerarquia de su pagina, que es el producto. '
      + 'R59 lo pidio el responsable: foto arriba con hover, titulo, texto y boton, y que pulsar la '
      + 'imagen, el titulo o el boton lleve A LO MISMO. La forma directa —tres <button> con el mismo '
      + 'onClick— es la mala: tres paradas de tabulador y tres anuncios para UNA accion, y en una '
      + 'cuadricula de veinte tarjetas son sesenta paradas para veinte destinos. Asi que hay un '
      + 'unico control real, el titulo, y su zona pulsable se estira sobre toda la tarjeta con '
      + '::after. El boton del pie es la SEÑAL de la accion, no un control: aria-hidden y fuera del '
      + 'tabulador. Editable por defecto NO, y bloquear la edicion no apaga la navegacion. '
      + 'R60 tampoco lo pidio nadie: salio al verificar el ZIP para responder si las tarjetas '
      + 'estaban entregadas. AreaTexto, CampoContrasena, CargaId, CargaImagen, CargaPdf y ZonaAvisos '
      + 'existian, tenian pagina en el catalogo y sus pruebas en verde — y NO viajaban en el '
      + 'paquete. La causa: `CONTENIDO` era una lista escrita a mano y cada componente nuevo habia '
      + 'que acordarse de añadirlo. Mismo defecto que la lista incompleta de candados y que las '
      + 'etiquetas cortadas en v1.38.0: un inventario a mano al lado de una realidad que crece. '
      + 'Deja de ser inventario y pasa a ser un recorrido del directorio, y `verificar-entrega` '
      + 'gana una segunda mitad: tener pagina no es estar entregado.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.49.0', fecha: '2026-08-12',
    que: 'R56: la tarjeta pulsable heredaba la tipografia del navegador · R57: la Tarjeta gana ranura de medio',
    porque:
      'R56 NO LO PIDIO NADIE: aparecio al ir a construir R57. Durante 48 versiones el catalogo pinto '
      + 'la tarjeta pulsable como <a href="#"> y el componente la emitio como <button>. Un ancla '
      + 'hereda tipografia; un boton no. Como .tn era el UNICO control de la hoja sin font: inherit '
      + '—los otros 16 si lo llevan—, en cada producto la tarjeta pulsable salia con la fuente del '
      + 'navegador (~13,3px Arial), el texto centrado y relleno propio, mientras en el catalogo se '
      + 'veia perfecta. El candado de la promesa no lo vio porque resuelve la cascada sobre EL MISMO '
      + 'marcado: aqui lo que difiere es el elemento, no el CSS. Y bloqueaba R57, porque el medio no '
      + 'puede ir a ras del borde dentro de un boton con relleno del navegador. '
      + 'R57 · lo pidio Control Administrativos V2.0, y el argumento no era la imagen: era que la '
      + 'AUSENCIA de la ranura PRODUCIA marcado propio. Sin sitio donde poner la imagen, el unico '
      + 'hueco era children —debajo del titulo—, asi que quien quisiera la disposicion normal tenia '
      + 'que copiar el <article class="tn"> a mano y perdia con ello tn-pulsable y el <button> '
      + 'accesible. Un sistema que obliga a reconstruir su componente para un caso corriente fabrica '
      + 'la divergencia que existe para impedir. La proporcion la declara el sistema (16:9) y no cada '
      + 'producto, porque con imagen dentro un recorte mal elegido deforma o corta la cara; y '
      + 'CargaImagen gana el formato medio-tarjeta 320x180 para que las dos piezas encajen en vez de '
      + 'ser dos componentes nuestros que no se hablan.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.48.0', fecha: '2026-08-11',
    que: 'R54: el selector en solo lectura mientras se consulta · R55: foto de la persona con una sola prop',
    porque:
      'DOS PETICIONES DEL RESPONSABLE, y las dos con el mismo fondo: lo que el producto tiene que '
      + 'acordarse de hacer, acaba sin hacerse. '
      + 'R54 · «el selector de documento, al consultar el documento, colocalo en solo lectura para '
      + 'que no cambien y se pierda la consulta a la api». Entra la prop soloLectura, y NO es '
      + 'disabled: deshabilitado dice «esto no es para ti», se sale del recorrido del tabulador y '
      + 'el navegador NO LO ENVIA con el formulario — justo el dato que aqui hay que conservar. '
      + 'Solo lectura se ve, se lee, se enfoca y viaja. Y hay que decirlo porque no es gratis: HTML '
      + 'no tiene readonly para <select>, solo para input y textarea, asi que el componente lo '
      + 'construye — aria-readonly para el lector y bloqueo de lo que abre o cambia la lista, '
      + 'dejando pasar Tab y Escape, porque salir nunca se bloquea. '
      + 'Ademas, el estilo de solo lectura solo existia para .cg-in: un campo readonly del producto '
      + '—que emite .campo— no se veia distinto de uno editable. Ahora los dos, y tambien el select '
      + 'por su aria-readonly. '
      + 'R55 · «en contrato, al buscar el dni del trabajador lo muestra con avatar, pero el '
      + 'trabajador ya tiene foto». Era trampa mia: la prop persona llevaba quien es —id y nombre— '
      + 'pero no su retrato, asi que al enganchar el resultado de la consulta lo natural era pasar '
      + 'persona y dejarse valor, y el hueco enseñaba iniciales de alguien que si tiene foto. Ahora '
      + 'persona lleva foto y la regla se cumple con una sola prop: foto si la hay, avatar si no. '
      + 'valor sigue mandando cuando llega, porque es el recorte recien hecho que aun no se guardo. '
      + '324.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.47.0', fecha: '2026-08-11',
    que: 'R53: el campo y el selector de la entrega no se veian como los del catalogo',
    porque:
      'Lo reporto el responsable: «la entrega del selector o select no es igual que la promesa». '
      + 'La causa: el grupo de campo tenia DOS NOMBRES y DOS BLOQUES DE REGLAS. Se llama .cg-* en '
      + 'las paginas de campo, selector, fecha y maquetas, y .campo-* en area de texto, casos y en '
      + 'TODOS los componentes de React. Con el tiempo se separaron tambien por dentro, y eso es lo '
      + 'que se veia. '
      + 'Medido con la hoja que viaja, catalogo contra entrega: la ETIQUETA salia rgb(0,0,0) en el '
      + 'producto contra rgb(44,42,37) en el catalogo —porque .cg-et declara color y .campo-etiqueta '
      + 'no, asi que heredaba lo que hubiera en la pagina: la enfermedad del line-height del boton, '
      + 'otra vez—. Y el ERROR salia como texto suelto (display:block, sin icono) contra el renglon '
      + 'con icono de 14px del catalogo. '
      + 'Ahora los dos nombres COMPARTEN declaracion: es el mismo bloque, no un alias que haya que '
      + 'acordarse de mantener, asi que volver a separarlos exige borrarlo a proposito. Y el error '
      + 'lleva su icono tambien en React — un renglon rojo suelto se confunde con una ayuda, y el '
      + 'color por si solo no dice que algo falla (SC 1.4.1). '
      + 'El candado de la cascada volvio a cazar lo suyo: al pasar el error a flex, [hidden] dejaba '
      + 'de ocultarlo. Entra .campo-error[hidden]. Tres pruebas nuevas, vistas en rojo. 317.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La etiqueta del campo pasa a llevar color propio (texto-principal) en vez de heredarlo, y el '
      + 'error gana su icono. Los dos cambios acercan el producto a lo que el catalogo enseña.',
    ],
  },
  {
    v: '1.46.0', fecha: '2026-08-11',
    que: 'R52: todos los iconos de la entrega salian 2px mas pequeños que en el catalogo',
    porque:
      'Lo vio el responsable mirando la barra de la tabla: «los botones filtro, columnas, CSV '
      + '¿tienen el mismo ancho? En la entrega el boton CSV es mas ancho». '
      + 'NO tienen el mismo ancho, y no deben: cada uno mide lo que mide su texto — medido en el '
      + 'catalogo, 97, 119 y 84 px—. Pero el CSV PARECIA mas grande, y la causa es otra y peor: el '
      + 'catalogo dibuja TODOS los iconos de la interfaz a 18px —el paso «texto», el que Icono da '
      + 'por omision— y la entrega los pasaba a tam="control", 16px, en 24 sitios. Como el boton de '
      + 'CSV lo pone el producto siguiendo el catalogo, su icono salia 2px mayor que el de sus dos '
      + 'vecinos, que son nuestros. '
      + 'Medido antes de tocar nada, con la hoja que viaja: iconos de 16px en la entrega contra '
      + '18px en el catalogo, en la barra de la tabla, el menu del marco, el selector, la '
      + 'contraseña, las cargas y el menu de usuario. '
      + 'El 18 no es un gusto: es el mismo numero que el line-height del boton (v1.40.1), y por eso '
      + 'un boton mide lo mismo lleve icono o no. Los otros pasos siguen teniendo su sitio — 14 en '
      + 'la paginacion, 32 en el hueco vacio— pero se eligen porque el hueco mide eso, no por '
      + 'costumbre. '
      + 'NINGUN CANDADO PODIA VERLO: el de la promesa compara la cascada, y esto es un atributo del '
      + 'svg. Lo fijan ahora dos pruebas de la tabla y la regla transversal 0. 314.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Los iconos de la interfaz pasan de 16px a 18px en el producto — que es como el catalogo los '
      + 'enseño siempre. Los botones con icono crecen ~2px de ancho; la altura no cambia, porque el '
      + 'boton ya reservaba 18px de renglon.',
    ],
  },
  {
    v: '1.45.0', fecha: '2026-08-11',
    que: 'R51: nace CargaId — las dos caras del documento de identidad, con su proporcion real',
    porque:
      'Lo pidio el responsable con el guion entero: un boton «Subir ID» que abre el dialogo, se '
      + 'elige la imagen, se acerca, se aleja y se mueve para hacerla coincidir con el recuadro de '
      + 'la proporcion del documento, se graba, el mismo dialogo pide entonces el REVERSO, se graba '
      + 'y se cierra; las miniaturas quedan al costado y el boton se desactiva, y solo vuelve si el '
      + 'back lo autoriza; al pulsar una miniatura se ve en grande y al cerrar se oculta. '
      + 'LA PROPORCION NO ES UN NUMERO BONITO: el documento es una tarjeta ID-1 (ISO/IEC 7810), '
      + '85,60 x 53,98 mm, o sea 1,5858:1. El marco mide 428x270 px — 1,5852:1—, y una prueba '
      + 'comprueba que no se aleja mas de una milesima del nominal. Encuadrar un carne en un '
      + 'cuadrado seria encuadrar a ciegas. '
      + 'Y ANTES DE ESCRIBIRLO SE EXTRAJO EL EDITOR. El lienzo, el arrastre, el zoom, las flechas, '
      + 'el acotado y la salida en WebP vivian dentro de CargaImagen, y esto necesitaba lo mismo '
      + 'con otro marco. Copiarlo habria dado dos editores parecidos: el dia que uno arregle el '
      + 'acotado, el otro se queda con el defecto. Ahora hay uno solo —EditorEncuadre, interno— y '
      + 'las 13 pruebas de CargaImagen pasaron sin tocar ni una, que es la comprobacion de que la '
      + 'extraccion no cambio nada. '
      + 'Volver a subir se autoriza DESDE ATRAS, no desde la pantalla: un documento ya entregado no '
      + 'se reemplaza porque a alguien se le ocurra. El componente se gobierna solo —con las dos '
      + 'caras, el boton se cierra— y el producto baja la prop bloqueado cuando su back se lo dice. '
      + 'Hasta grabar el reverso, el anverso es un BORRADOR y no se avisa: un anverso suelto es un '
      + 'documento a medias que nadie pidio. Misma regla que CargaPdf. '
      + 'Dos candados salieron en rojo y los dos tenian razon: el de la entrega, porque meter la '
      + 'pagina nueva corrio los indices del menu y tiro «Panel de la barra» fuera del ultimo tramo '
      + '—una pagina publicada que dejaba de verse—; y el de la cascada, porque .btn declara su '
      + 'display desde v1.41.1 y sin .btn[hidden]{display:none} un <Boton hidden> se seguia viendo. '
      + 'Las dos correcciones viajan. 312.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.44.0', fecha: '2026-08-11',
    que: 'R50: la carga de imagen se centra, y sin foto de una persona el hueco lo ocupa su avatar',
    porque:
      'Dos cosas pedidas por el responsable. La primera, centrar: la columna estaba en flex-start, '
      + 'asi que el rotulo, la vista previa y el boton se alineaban por la izquierda midiendo cada '
      + 'uno una cosa distinta y salia una escalera. Centrada, la caja manda y los tres caen sobre '
      + 'su eje. '
      + 'La segunda es la que importa: SIN FOTO PERO CON PERSONA DETRAS, el hueco deja de decir '
      + '«Sin foto» y pasa a enseñar el AVATAR de esa persona. «Sin foto» no dice nada que no se '
      + 'sepa ya; las iniciales con su color dicen DE QUIEN es el hueco. Y es EL MISMO Avatar del '
      + 'sistema, compuesto y no rehecho: mismo color por identificador estable, mismas iniciales, '
      + 'asi que la ficha, la tabla y esta carga pintan a la misma persona igual. En cuanto llega '
      + 'la foto, la foto manda. '
      + 'Se activa con la prop persona y SOLO con formato foto: un logo no tiene iniciales, y '
      + 'ponerle un avatar seria inventar una persona donde hay una institucion. El estado se sigue '
      + 'anunciando para lector de pantalla — el avatar se ve, pero no dice que la foto falte. '
      + 'Promesa y entrega a la vez: el catalogo estrena la tarjeta con el avatar en la misma fila '
      + 'de muestras, asi que el estado se puede VER, y el candado de la promesa lo compara con lo '
      + 'que viaja como a cualquier otro elemento que el catalogo pinta. Cuatro pruebas nuevas, y '
      + 'una comprueba que el color del avatar es el mismo que pinta el Avatar suelto: si alguien '
      + 'lo reconstruyera, la misma persona saldria de dos colores segun la pantalla. 302.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La columna de CargaImagen se centra. Un producto que la montara contando con que el rotulo '
      + 'y el boton quedaban pegados a la izquierda vera los tres centrados sobre la vista previa.',
    ],
  },
  {
    v: '1.43.0', fecha: '2026-08-11',
    que: 'R49: con la tabla ancha se desplazaba el componente entero, mandos incluidos',
    porque:
      'Lo pidio el responsable: «al desplazar la barra horizontal que se crea, que solo se '
      + 'desplace la fila de nombres y las filas de datos; lo que debe quedar fijo son la busqueda, '
      + 'el select mostrar, el numero de filas, los botones filtros, columnas y CSV, y en la parte '
      + 'inferior la cantidad de filas y la navegacion». '
      + 'La causa era estructural y otra vez del mismo tipo: .tb-envoltura ES el deslizador —lleva '
      + 'el overflow-x— y en el componente envolvia el arbol ENTERO. Arrastrar a la derecha se '
      + 'llevaba por delante el buscador, el Mostrar, el recuento, Filtros, Columnas, CSV, el rango '
      + 'y la paginacion: justo lo que hay que poder alcanzar mientras se mira una columna del '
      + 'final. El catalogo NUNCA lo hizo asi — alli la barra, la envoltura y el pie son hermanos—, '
      + 'de modo que la promesa y la entrega volvian a contar cosas distintas. '
      + 'Ahora el componente emite .tb-bloque como contenedor y .tb-envoltura envuelve la tabla y '
      + 'nada mas. La cabecera va dentro a proposito: columnas y datos se mueven juntos o dejan de '
      + 'estar alineados. Medido en el navegador con la hoja que viaja, tabla de 1145px en una caja '
      + 'de 650: al desplazar 400px, la cabecera y las celdas se mueven -400 y la barra, el pie y la '
      + 'paginacion se mueven 0. El catalogo, medido igual, hace lo mismo. '
      + 'NINGUN CANDADO PODIA VERLO: el de la promesa resuelve la cascada sobre el marcado del '
      + 'catalogo y no mira el arbol que emite el componente. La estructura la fijan ahora tres '
      + 'pruebas del componente, vistas en rojo con la estructura vieja. 298.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'El arbol de TablaDatos cambia: el contenedor pasa a ser .tb-bloque y .tb-envoltura queda '
      + 'solo alrededor de la tabla. Un producto que enganche CSS propio a .tb-envoltura contando '
      + 'con que envuelve todo el componente —un borde, un fondo, un padding— tiene que moverlo a '
      + '.tb-bloque. El borde y el radio de .tb-envoltura pasan a rodear la tabla, que es donde el '
      + 'catalogo los enseño siempre.',
    ],
  },
  {
    v: '1.42.0', fecha: '2026-08-11',
    que: 'R48: el menu seguia comprimido y sacaba a la vez las opciones de extendido',
    porque:
      'Lo reporto el responsable a 900px: «esta el menu comprimido, pero el boton de expandir se '
      + 'muestra; al dar clic sigue comprimido pero se ven las opciones de extendido». Reproducido '
      + 'en el navegador con la hoja que viaja y medido: la lateral seguia en 56px con su clase '
      + 'de plegada, y los CUATRO '
      + 'paneles flotantes encima del contenido a la vez. '
      + 'La causa: el clic re-sincronizaba la apertura de los grupos con el valor PEDIDO. Sin '
      + 'control de fuera da igual —pedir es aplicar—, pero controlado (R21) el que manda es el '
      + 'producto: si no devuelve el valor nuevo, el carril se queda plegado y los grupos se abrian '
      + 'igual. Plegado, un grupo abierto ES un panel flotante. Ahora los grupos siguen al plegado '
      + 'que QUEDA, no al que se pide, y un marco que nace plegado nace con los grupos cerrados. '
      + 'No hace falta que el producto se equivoque: guardar la preferencia en el perfil —que es lo '
      + 'que el sistema recomienda— hace que el valor vuelva tarde, y ese hueco bastaba. '
      + 'Y LA PROMESA NO ENSEÑABA ESE ANCHO. R38a movio el riel de ≤900 al componente y el catalogo '
      + 'se quedo sin el: medido antes de tocar nada, a 900px el catalogo estaba desplegado a 236px '
      + 'y la entrega plegada a 56px. El catalogo aprende las dos bandas —≤900 y ≤700—, su boton '
      + 'gana el aria-expanded que nunca tuvo y su etiqueta deja de mentir, y plegar y desplegar '
      + 'pasan por un solo sitio. '
      + 'Y EL CANDADO DE LA PROMESA DEJA DE MIRAR UNA LISTA A MANO. El marco no tenia NI UN CASO '
      + '—184 reglas de las 707 que viajan, la pieza que mas se reconstruye, sin vigilar—, y eso es '
      + 'lo que pasa con una lista que alguien escribe: vigila lo que alguien se acordo de mirar. '
      + 'Ahora se RECORRE EL MARCADO del catalogo y se compara cada elemento que pinta con su '
      + 'cadena de antepasados real: 828 elementos, 170.194 propiedades resueltas a cinco anchos. '
      + 'Se dice ademas cuantos se saltan por ser mobiliario de la pagina, para que el verde no se '
      + 'lea como lo que no es. En su primera pasada completa saco un defecto que la lista a mano no '
      + 'veia: PanelBarra emite us-menu y pb-panel, pesan igual, y gana la que va despues — en el '
      + 'catalogo .us-menu, en la entrega .pb-panel—, asi que el panel de la barra salia en el '
      + 'producto con 320px de min-width y otro relleno del que se enseñaba. Las dos declaraciones '
      + 'muertas se retiran. '
      + 'Y el compresor de PDF viaja por fin con su declaracion de tipos: el index.ts del paquete '
      + 'reexporta un .mjs sin tipos, asi que cualquier producto que compile sin allowJs se caia '
      + 'con TS7016 sin usar el compresor. Reproducido con un tsconfig de consumidor y verificado '
      + 'que se apaga. '
      + '295.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'El catalogo pliega la lateral entre 701 y 900px, como hace el producto. Quien leia el '
      + 'catalogo en tableta vera el carril de iconos: es el estado real del sistema a ese ancho.',
      'El panel de PanelBarra pasa a verse en el producto como se ve en el catalogo: min-width '
      + '248px y relleno 4px, en vez de 320px y 4px 0 0. No es un cambio de diseño — es que el '
      + 'catalogo lo enseño siempre asi y la entrega no lo cumplia.',
    ],
  },
  {
    v: '1.41.3', fecha: '2026-08-11',
    que: 'R47: el panel flotante del menu plegado cerraba en seco y no se podia llegar a el',
    porque:
      'Lo reporto el responsable probando a 900px con el menu comprimido: «ese cambio en la '
      + 'entrega no se puede, se cierra rapido el menu que aparece». Plegado, el panel nace al '
      + 'otro lado del carril y el cursor tiene que CRUZAR sus 56px para alcanzarlo; cerrando en '
      + 'el mouseleave a secas, el panel desaparece por el camino. Se abre, vas a por el, y ya no '
      + 'esta. '
      + 'El catalogo llevaba 220ms de margen DESDE EL PRINCIPIO, con la razon escrita al lado, y '
      + 'la entrega cerraba al instante. Medido en el navegador antes de tocar nada: el catalogo '
      + 'sigue abierto a 120ms y cierra antes de 320. Ahora el componente hace lo mismo, y volver '
      + 'a entrar dentro del margen cancela el cierre — que es justo lo que permite cambiar de un '
      + 'menu a otro. '
      + 'Y con TECLADO tampoco abria: el catalogo usa focusin/focusout y la entrega no lo llevaba, '
      + 'asi que tabulando dentro de un grupo plegado sus opciones eran inalcanzables. '
      + 'LA PRUEBA QUE HABIA EXIGIA EL DEFECTO. Decia «cierra al salir» y comprobaba que el panel '
      + 'desaparecia en el mismo mouseLeave. Una prueba que fija el comportamiento equivocado no '
      + 'protege: lo blinda, y ademas explica por que ninguno de los nueve candados dijo nada. '
      + 'Reescrita en las tres que hacen falta: el margen, la cancelacion al volver a entrar, y el '
      + 'teclado. 292.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.41.2', fecha: '2026-08-11',
    que: 'La tira de filtros de la tabla se entregaba vacia: banda azul sin valor y sin la x de quitar',
    porque:
      'Lo reporto el responsable: «cuando un filtro esta activo aparece una linea azul con una x '
      + 'para borrar el filtro, asi aparece en la promesa; en la entrega solo aparece la linea '
      + 'azul, no muestra el valor tampoco la x». La banda azul es el FONDO de .tb-activos, no una '
      + 'ficha: lo que faltaba era su contenido. El catalogo arma una ficha .tb-act por criterio '
      + 'con el valor en negrita, su boton .tb-act-x y un .tb-act-todo; el React pintaba un Chip '
      + 'por filtro y NINGUN boton de quitar. '
      + 'Ahora emite el marcado que el catalogo promete, y no un Chip: un chip es un estado, esto '
      + 'es un criterio puesto que se puede retirar — llevan cosas distintas dentro y una de ellas '
      + 'es un boton. Cada x lleva el NOMBRE DE LA COLUMNA en su rotulo accesible, porque cuatro '
      + '«Quitar» iguales no dicen cual se llevan. La busqueda global se lista igual que un filtro '
      + 'y se quita igual, y «Quitar todos» las suelta a la vez. Quitar uno vuelve a la pagina 1, '
      + 'por lo mismo que ponerlo: el resultado cambia de tamaño. '
      + 'NO ERA UN HUECO DE CSS —las reglas .tb-act viajaban perfectamente— sino de MARCADO, que '
      + 'es la enfermedad R34 otra vez y la que el candado de la promesa NO cubre: ese compara las '
      + 'dos hojas, no lo que cada lado pinta. Lo que si lo listaba era promesa-vs-entrega.mjs, la '
      + 'herramienta de auditoria, con .tb-act, .tb-act-x y .tb-act-todo entre las clases que el '
      + 'catalogo pinta y el React no emite. Estaba escrito y nadie lo habia leido; queda '
      + 'pendiente decidir cuales de las otras que lista son deuda y cuales mobiliario. '
      + 'Cinco pruebas nuevas, vistas en rojo reintroduciendo el defecto exacto: 290.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.41.1', fecha: '2026-08-11',
    que: 'El boton declara su propio display: sin .btn-ic, el icono y el texto se apilaban',
    porque:
      'Lo diagnostico el responsable desde su producto, y con la causa exacta: «El .btn que '
      + 'entrega el paquete no declara display. Filtros y Columnas se alinean porque llevan '
      + '.btn-ic (inline-flex); nuestro CSV no la lleva, cae en display:block, el icono y el texto '
      + 'se apilan y el boton mide 55px contra 37px». La alineacion vivia en una clase OPCIONAL, '
      + 'asi que un boton con icono y sin ella quedaba a merced del display que le pusiera la '
      + 'pagina. Ahora la alineacion es DEL BOTON — inline-flex, align-items y gap en .btn— y '
      + '.btn-ic se queda por compatibilidad pero deja de ser imprescindible. '
      + 'ES LA SEGUNDA VEZ QUE EL MISMO CIMIENTO FALLA POR LO MISMO (la primera fue el '
      + 'line-height en la v1.40.1), y ninguno de los candados podia verlo: el de la promesa '
      + 'compara las dos hojas y aqui LAS DOS CALLAN — coinciden en no decir nada. La diferencia '
      + 'no esta entre catalogo y entrega, esta entre el catalogo y CUALQUIER OTRA PAGINA. '
      + 'Por eso el candado nuevo, SIN-ANFITRION: toda clase que lleve un icono dentro tiene que '
      + 'declarar display y align-items. La lista NO esta escrita a mano —se deduce de la hoja: '
      + 'toda clase dentro de la cual se estiliza un .ic— y admite place-items, que es la forma '
      + 'corta correcta; obligar a escribirlo largo habria sacado media hoja en rojo sin arreglar '
      + 'nada. Saco 15 casos a la primera; 13 ya lo resolvian con place-items y quedaban DOS de '
      + 'verdad: .ep-ico, sin display ninguno, y .pgn-flecha, que declaraba gap SIN display y '
      + 'dependia de que la acompañara .pgn-btn — la misma dependencia entre clases que dejo el '
      + 'CSV apilado. Los dos se sostienen ya solos. '
      + 'Medido con un reset de producto realista (button{display:block}, sin !important): los '
      + 'tres botones —sin icono, con icono y sin .btn-ic, y con .btn-ic— miden lo mismo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.41.0', fecha: '2026-08-11',
    que: 'El reset box-sizing por fin viaja, y nace el candado que compara promesa contra entrega',
    porque:
      '«no veo el boton csv como lo veo en el cascaron, asegurate que la entrega sea igual que la '
      + 'promesa, NO LO DEJES A CRITERIO». La ultima frase es la que manda, porque ya habia una '
      + 'herramienta que cruzaba promesa y entrega y no lo vio: comparaba QUE CLASES pinta cada '
      + 'lado, y el defecto no era una clase que faltara sino una DECLARACION que no llegaba. Dos '
      + 'listas de clases identicas pueden acompañar a dos botones que se ven distinto. '
      + 'El candado nuevo resuelve la cascada DOS VECES sobre el mismo marcado —con la hoja del '
      + 'catalogo y con la que viaja— y compara valor a valor. Sin lista de propiedades '
      + '«importantes»: compara la UNION de todo lo que cualquiera de las dos declare, porque '
      + 'elegir que mirar es exactamente dejarlo a criterio. 18 casos, 5 anchos, ~210 propiedades '
      + 'por caso. '
      + 'LO QUE ENCONTRO A LA PRIMERA, y en los DIECIOCHO casos a la vez —que es lo que delata '
      + 'que no era de un componente sino del cimiento—: `*, *::before, *::after { box-sizing: '
      + 'border-box }` estaba en el catalogo y NO VIAJABA. El extractor reparte por clase y esa '
      + 'regla no tiene ninguna, asi que se caia por el mismo agujero que las sombras. Todo '
      + 'producto que instalaba el sistema maquetaba en content-box: relleno y borde SUMANDO al '
      + 'ancho declarado, y cada caja de tamaño fijo midiendo distinto de lo enseñado. Ahora viaja '
      + 'por la via de las dependencias sueltas. '
      + 'De paso, el candado delato DOS DEFECTOS DEL MOTOR de la cascada, que llevaban ahi desde '
      + 'que existe: partia los selectores por TODAS las comas —convirtiendo `.cat-cuerpo '
      + ':where(a, button, input)` en una regla « button» que casaba con todos los botones del '
      + 'sistema— y partia los compuestos por todos los espacios, incluidos los de dentro de un '
      + 'parentesis. Los dos arreglados; el motor se saca a export para que los dos candados usen '
      + 'EL MISMO resolvedor y no puedan discrepar.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Los componentes ya llegan en border-box, como en el catalogo. Quien haya compensado a mano '
      + 'el content-box —restando relleno de un ancho, cuadrando una altura— tiene que retirar la '
      + 'compensacion: ahora sobra.',
    ],
  },
  {
    v: '1.40.1', fecha: '2026-08-11',
    que: 'El boton fija su propio line-height: en la entrega el de CSV salia mas alto que los demas',
    porque:
      'Lo vio el responsable EN LA ENTREGA, no en el catalogo, y esa diferencia era el defecto '
      + 'entero: .btn no declaraba line-height, asi que su altura la decidia LA PAGINA QUE LO '
      + 'MONTABA. El catalogo hereda 1,45 —un renglon de 18,8px, mas alto que el icono de 18— y '
      + 'todos los botones median igual; en un producto que no fija nada, el renglon de normal '
      + 'cae a ~16,9px, el icono sigue midiendo 18 y ESTIRA solo a los que lo llevan. Medido: '
      + '1,2px de mas en el normal y otro tanto en el mini. Ahora .btn declara line-height:18px '
      + '—el tamaño exacto del icono de texto—, asi que mide lo mismo lleve icono o no, y las dos '
      + 'alturas caen en la rejilla de 4: 36px el normal y 28px el mini. '
      + 'POR QUE NO LO VIO NINGUN CANDADO, que es lo que habia que arreglar de verdad: el cruce '
      + 'que compara catalogo y hoja los mide A LOS DOS DENTRO DEL CATALOGO, y una propiedad '
      + 'HEREDADA DEL ANFITRION vale lo mismo en los dos lados — no hay diferencia que encontrar. '
      + 'Y prueba-componentes.html, que existe para demostrar que las dos hojas bastan solas, no '
      + 'tenia NI UN boton con icono. Se arreglan los dos: verificar-cascada gana la afirmacion '
      + 'ALTURA-PROPIA (vista en rojo por sus dos vias: sin declarar, y declarada por debajo del '
      + 'icono) y el banco gana los cuatro botones que faltaban.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'El boton normal pasa de ~36,9px a 36px exactos y el mini de ~27 a 28. Quien haya fijado '
      + 'alturas a mano contando con las de antes, las retira: ahora son deterministas.',
    ],
  },
  {
    v: '1.40.0', fecha: '2026-08-11',
    que: 'CargaPdf cabe en un formulario: boton fuera, panel que empuja, y borrador que solo confirma Grabar',
    porque:
      'Seis correcciones del responsable probandolo, y la primera invalidaba la forma entera: '
      + '«porque mostrar un campo tan grande, rompera todo formulario». Tenia razon — un recuadro '
      + 'de soltar de 100px entre dos campos de 34px rompe la rejilla. Ahora en formulario el '
      + 'componente ES UN BOTON y el recuadro vive en un panel que se despliega EN SU SITIO, '
      + 'empujando lo de abajo. NO una ventana flotante: «nosotros no trabajamos con pop up». Y '
      + 'como grabar es lo que cierra, la eleccion pasa a ser BORRADOR: onCambio se dispara al '
      + 'Grabar, no al elegir — si emitiera al elegir, cancelar dejaria el formulario ya '
      + 'cambiado. Volver a abrir arranca de lo ya guardado, o pareceria que se perdio. '
      + 'R45: maximoArchivos —1, N o sin-limite—; si no caben todos se rechazan TODOS, no se '
      + 'cogen los que quepan en silencio. El tachito va EN LA LINEA DEL NOMBRE, que fue otra '
      + 'correccion: al final de la fila no decia a que archivo pertenecia. Cancelar existe '
      + 'porque el responsable vio el agujero que abrio Grabar: «cuando es error como salimos» — '
      + 'con un .docx elegido, Grabar apagado y el otro boton reabriendo el dialogo de archivos, '
      + 'se quedaba encerrado. Y el pie queda en EXACTAMENTE DOS BOTONES, elegido por el '
      + 'responsable con el riesgo delante: «Subir» siempre, y un segundo que MUTA —Cancelar sin '
      + 'contenido o con error, Grabar con un PDF valido—. Se aviso de que un boton asi puede '
      + 'confirmar cuando se iba a descartar; se amortigua haciendo que los dos estados no se '
      + 'parezcan (terciario plano frente al principal macizo). Consecuencia declarada y con '
      + 'prueba: con un PDF puesto ya no hay Cancelar, y salir sin guardar son dos pasos. '
      + 'DOS DEFECTOS QUE SALIERON POR EL CAMINO. «le di clic en quitar, no quito el pdf»: '
      + 'display:flex gana a [hidden], la leccion R16 por tercera vez. Se arreglo y se le puso '
      + 'CANDADO — verificar-cascada gana la afirmacion OCULTABLE, que resuelve la cascada con '
      + 'el atributo puesto para toda clase que lleve hidden en el catalogo. Encontro un cuarto '
      + 'caso YA PUBLICADO: .cf-banda colapsada a 0fr PARECIA oculta pero seguia en el arbol de '
      + 'accesibilidad, con su region aria-live viva y sus botones tabulables. '
      + 'Dialogo.accion gana `deshabilitada`: a la vista y apagado no es lo mismo que ausente. '
      + 'Tres iconos: documento, papelera y pdf. 285 pruebas.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'CargaPdf.onCambio recibe AHORA LA LISTA ENTERA (PdfListo[]), no un archivo suelto, y en '
      + 'formulario se dispara al Grabar, no al elegir. La v1.39.0 se publico esta misma manana '
      + 'y con un solo archivo; quien ya la consuma cambia `r` por `lista[0]`.',
      'CargaPdf ya no pinta el recuadro por defecto: pinta un boton. Para la forma anterior, '
      + 'presentacion="en-linea".',
      'Se retiro `valor` como objeto suelto: ahora es una lista.',
    ],
  },
  {
    v: '1.39.0', fecha: '2026-08-11',
    que: 'CargaPdf comprime de verdad y sin dependencias, y nace AreaTexto',
    porque:
      'R43: subir un PDF era la pieza que cada producto iba a construir a mano, y la parte que '
      + 'nadie iba a construir bien era comprimirlo. Se escribio el compresor a mano —el paquete '
      + 'no tiene NI UNA dependencia de ejecucion y meter pdf-lib se la habria puesto a todos '
      + 'los productos que lo instalan—: lee el PDF, recomprime las imagenes JPEG incrustadas '
      + '(lo unico que mueve la aguja en un escaneo, y necesita navegador: en Node se salta y se '
      + 'DICE en imagenesOmitidas), tira lo que ya no alcanza nadie —un PDF firmado varias veces '
      + 'arrastra todas sus revisiones—, tira XMP y PieceInfo, desinfla lo que viajaba en crudo '
      + 'y reempaqueta en ObjStm. Sin lo ultimo un PDF moderno SALDRIA MAS GRANDE. Medido en las '
      + 'pruebas: 88-91% en PDF crudo, 0% y original intacto en uno ya optimizado. Tres promesas '
      + 'con prueba: nunca devuelve algo mas grande, nunca devuelve algo que no sepa releer '
      + '(relee su propia salida y exige el mismo numero de paginas), nunca toca un PDF cifrado. '
      + 'Y solo PDF comprobado EN LOS BYTES, porque accept no ve lo que se arrastra ni un docx '
      + 'renombrado. El peso maximo se mide DESPUES de comprimir: al reves se rechaza lo que si '
      + 'habria cabido. R44: AreaTexto compone el envoltorio de Campo —no lo reconstruye— y '
      + 'aporta las tres cosas que un textarea hace distinto: crece con lo escrito CON CSS (la '
      + 'altura desde JavaScript exigiria style, que el candado prohibe), el limite es BLANDO '
      + '(maxlength corta al pegar en silencio y sin deshacer) y el contador solo se anuncia en '
      + 'el ultimo tramo. Icono documento nuevo: usar libro habria enseñado dos significados con '
      + 'el mismo dibujo. Campo.ayuda admite nodos para que el contador entre en su '
      + 'aria-describedby en vez de quedarse fuera.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.38.0', fecha: '2026-08-10',
    que: 'R42: el tercer nivel del menu por fin se emite, y la tabla simple vuelve a ser UNA tabla',
    porque:
      'Dos huecos que Control Administrativos vio montando. R42a: la hoja publicaba nav-rama, '
      + 'nav-nietos y nav-nieto desde siempre y el React no podia expresarlos — OpcionNav gana '
      + 'hijos y una opcion con hijos se dibuja como rama plegable con aria-expanded y la '
      + 'animacion de la hoja. Las ramas arrancan CERRADAS -doce items seguidos no se leen- '
      + 'salvo la que contiene a la activa: llegar a una pantalla y no ver donde estas en el '
      + 'menu es peor que un clic de mas. Su pantalla intermedia declarada se jubila. R42b: '
      + 'thead y tbody eran display:table CADA UNO — dos tablas independientes repartiendo '
      + 'columnas por su cuenta, y los rotulos no caian sobre las celdas; lo vio su responsable '
      + 'a la primera. Ahora los dos grupos comparten UNA tabla anonima (alineados por '
      + 'construccion) y dentro de tb-envoltura vuelve a ser tabla plena a todo lo ancho. '
      + 'tb-sub tenia el mismo defecto y se curo igual. Reglas 5 del marco y 26 de la tabla, '
      + 'dos pruebas nuevas: 231.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'tabla-simple suelta ya no se estira al 100% con contenido corto (la tabla anonima toma '
      + 'el ancho de su contenido): quien la quiera plena, la envuelve en tb-envoltura, que '
      + 'ademas le resuelve el desbordamiento. Los anchos fijos por columna que los consumidores '
      + 'pusieron de rodeo pueden retirarse.',
    ],
  },
  {
    v: '1.37.0', fecha: '2026-08-10',
    que: 'Campo recorta al salir (pedido esta vez ANTES de implementar) y nace CampoContrasena, que jamas normaliza',
    porque:
      'Dos piezas que nacieron juntas y la segunda existe POR la primera. El responsable '
      + 'pregunto si el trim si podia ir en los inputs — y si: recortar AL SALIR es del '
      + 'componente (interaccion, no politica de datos): tecleando no se toca nada, al abandonar '
      + 'el campo el espacio accidental se va y onChange se entera; solo extremos, los espacios '
      + 'internos son contenido; y a un type=password jamas. Luego pidio el campo de contrasena: '
      + 'CampoContrasena se COMPONE con el render-prop de Campo y pone su propio input, exento '
      + 'del trim por construccion — la regla del 6bis existia antes que el campo. Trae el '
      + 'conmutador ver/no ver con aria-pressed (solo pantalla: el valor no cambia), '
      + 'autoComplete current-password o new-password con la prop nueva, y pegar NO se bloquea. '
      + 'Dos iconos nuevos, pareja: ojo y ojoTachado (42). De paso, un defecto dormido: el tipo '
      + 'de CampoProps hacia inutilizable su render-prop (children de InputHTMLAttributes en la '
      + 'interseccion) y nadie lo habia consumido hasta hoy. Reglas 6 y 7 del contrato de '
      + 'campos, seis pruebas nuevas: 229.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.36.0', fecha: '2026-08-10',
    que: 'alGuardar SE RETIRA: la frontera de escritura es del producto, y falto la decision del responsable',
    porque:
      'Dos razones, y la segunda es la que importa. La primera: el propio analisis de la v1.35.0 '
      + 'lo decia — como entra un dato a la base es del producto, no del sistema de diseno; el '
      + 'paquete pinta y se comporta en pantalla, persistir lo decide quien tiene la base. La '
      + 'segunda, de proceso: la normalizacion en reposo era una REGLA DE NEGOCIO (lowercase '
      + 'destruye la caja de los nombres) y las reglas de negocio se consultan — se consulto y '
      + 'se implemento EN EL MISMO MENSAJE, con la propuesta del agente. El responsable: «falto '
      + 'mi decision». Consultar y actuar a la vez no es consultar. La entrada de la v1.35.0 se '
      + 'queda en este registro, como manda su cabecera: los errores se dejan escritos en vez de '
      + 'disimularlos. La GUIA queda en el manual (6bis) para quien escriba su frontera: '
      + 'normalizar al grabar y no al teclear, trim para todo, minusculas solo donde son '
      + 'canonicas, los nombres conservan su caja, la contrasena jamas.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'alGuardar y TipoDato desaparecen del paquete tras una version. Nadie los consumia aun: '
      + 'se publicaron hoy mismo.',
    ],
  },
  {
    v: '1.35.0', fecha: '2026-08-10',
    que: 'alGuardar: la frontera de escritura viaja en el paquete — trim y minusculas decididos UNA vez',
    porque:
      'Pedido del responsable: que de igual como escriba la persona o como llegue de una API — '
      + 'a la base entra normalizado. La decision de SITIO: ni en el CSS ni dentro de Campo (el '
      + 'componente no sabe a donde viaja el dato, y normalizar en vivo cambia lo que la persona '
      + 've al teclear); es funcion de frontera de escritura que el producto aplica al grabar, y '
      + 'viaja en el paquete para que dos productos no normalicen distinto. POR TIPO, no a '
      + 'ciegas: todo recibe trim y colapso de espacios; texto/correo/usuario/codigo bajan a '
      + 'minusculas; el NOMBRE conserva su caja -en minusculas es perdida de dato en un registro '
      + 'que se exhibe ante inspeccion, y la busqueda insensible ya la da la consulta con '
      + 'unaccent/pg_trgm-; dni/ruc/telefono quedan en digitos. Y la contrasena JAMAS se '
      + 'normaliza: hoy no existe el campo y la regla queda escrita para cuando exista. Manual '
      + '6bis con las dos reglas de sitio. Seis pruebas nuevas: 229.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.34.0', fecha: '2026-08-10',
    que: 'R38a: el riel de tableta es estado, no CSS forzado — el aria dice la verdad y la marca conmuta',
    porque:
      'El frente mas visible de R38, resuelto por el camino que DISUELVE el problema en vez de '
      + 'parchearlo. La hoja forzaba el riel de 56px entre 701 y 900 con :not(.colapsado): el '
      + 'React no se enteraba, aria-expanded decia «desplegada» con la barra estrujada, y '
      + 'MarcaMenu no conmutaba el logo — el lockup aplastado, el caso exacto contra el que '
      + 'MarcaMenu existe. Ahora cruzar ≤900 PLIEGA de verdad (matchMedia, avisando por '
      + 'onPlegar): la clase, el aria y el logo compacto salen del MISMO estado, y quien quiera '
      + 're-desplegar a ese ancho puede, porque los 236px caben en linea. El bloque forzado se '
      + 'retiro con lapida explicativa que conserva sus dos lecciones (el corte en 900 y el '
      + 'escudo de 1063px). La referencia se actualizo al mecanismo real — la opcion que el '
      + 'propio R34 sanciono. Regla 4 del contrato, una prueba nueva: 223.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La hoja pierde el bloque @media 701-900 que forzaba el riel con :not(.colapsado). Un '
      + 'consumidor de hoja-sola (sin los componentes React) pierde el riel automatico de '
      + 'tableta: el comportamiento es del componente, como todo lo demas que la hoja no lleva.',
    ],
  },
  {
    v: '1.33.0', fecha: '2026-08-10',
    que: 'R39: el cajon de pantalla estrecha gana velo de verdad, salida con raton y pliegue automatico',
    porque:
      'R39 de Control Administrativos, con el diagnostico hecho y confirmado linea por linea: '
      + 'MarcoApp pintaba el velo con su onClick y la hoja no traia NI UNA regla — un div de 0x0 '
      + 'ni vela ni se puede pulsar. Y el unico cierre con raton (top-plegar, z 10) quedaba '
      + 'tapado por el propio cajon (lat, z 60): con el cajon abierto solo salvaba Escape, que '
      + 'nadie descubre. Entra el velo real en el mismo @media del cajon (fixed inset 0, fondo '
      + 'del marco con opacidad, z 55 bajo el cajon, clicable), pulsarlo pliega, y al CRUZAR de '
      + 'ancho a angosto el marco se pliega solo con matchMedia — avisando por onPlegar para que '
      + 'el producto que persiste se entere. Montado ya en angosto, arranca plegado. Regla 3 del '
      + 'contrato del marco y cuatro pruebas nuevas: 222. Anotado ademas el limite que ellos '
      + 'senalaron: responsive-vs-entrega compara clases, no cajas — un selector presente con '
      + 'cero reglas se le escapa.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.32.0', fecha: '2026-08-10',
    que: 'En pantalla muy ancha la columna se centra y la barra la acompana',
    porque:
      'Reportado por el responsable con captura a 1900px: el contenido pegado al lateral con un '
      + 'desierto a la derecha, y el menu de usuario exiliado en la esquina, a media pantalla de '
      + 'lo que se lee. La columna de lectura conserva su medida (1056px interiores, la misma de '
      + 'siempre) pero se CENTRA en el espacio libre, y la barra superior — pintada de lado a '
      + 'lado, que es lo que la hace barra — alinea sus mandos con la columna, con su saliente '
      + 'de 16px de siempre: el correo, la campana y el avatar caen sobre el borde derecho del '
      + 'contenido, donde el ojo ya esta. Se centra con RELLENO y no con margen porque el '
      + 'contenedor debe seguir pintando su fondo completo. En pantallas hasta ~1150px no cambia '
      + 'NADA: el max() cae a los rellenos actuales. Promesa igual a entrega: las tres reglas '
      + 'valen para el catalogo (cat-cuerpo) y para los productos (app-contenido y top viajan en '
      + 'la hoja, y MarcoApp ya emite ambas).',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.31.0', fecha: '2026-08-10',
    que: 'SelectorBusqueda entrega su promesa: lupa, chevron, visto — y el resaltado de teclado POR FIN se pinta',
    porque:
      'Verificacion promesa-vs-entrega de los selectores, pedida por el responsable. El Selector '
      + 'simple estaba entero (la flecha oscura ya viajaba desde v1.28.0). El SelectorBusqueda '
      + 'debia cuatro: la lupa que dice «escribe para buscar», el chevron que dice «esto se '
      + 'despliega», el visto en la opcion elegida -aria-selected se lo decia al lector pero '
      + 'nada a la vista- y el peor: el React marcaba la opcion resaltada con la clase «activa» '
      + 'y la hoja solo estiliza .sel-op.marcado, asi que NAVEGAR CON FLECHAS NO RESALTABA NADA '
      + 'en ningun producto. El candado de huerfanas no lo vio porque .pgn-btn.activa declara '
      + '«activa» en otra familia: la ceguera de prefijo, otra vez. Tres pruebas nuevas: 218, '
      + 'incluida la que fija que .sel-op.activa no vuelva.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.30.4', fecha: '2026-08-10',
    que: 'CargaImagen: promesa y entrega vuelven a contarse igual tras las iteraciones',
    porque:
      'Verificacion pedida por el responsable con la herramienta de promesa-vs-entrega, en las '
      + 'dos direcciones. Tres desvios, dos nacidos de las iteraciones del dia: .ci-ayuda quedo '
      + 'HUERFANA en la hoja al retirar el texto de ayuda (regla muerta: fuera), el estado de '
      + 'ERROR desaparecio de la promesa al hacer la demo interactiva aunque el React lo entrega '
      + '(vuelve como muestra estatica), y ci-l viajaba sin muestra (la muestra de error va en '
      + 'talla l y cierra ambos). Confirmado el limite: el dato del PESO es solo del cascaron '
      + '-el componente no lo manda- y el tamano del encuadre es presentacion del editor, no '
      + 'API. La promesa y la entrega de CargaImagen quedan iguales, clase por clase.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.30.3', fecha: '2026-08-10',
    que: 'La demo de carga ensena el peso al grabar: la prueba de que WebP adelgaza',
    porque:
      'Pedido del responsable: las tres notas fijas de la demo se van y en su lugar, al grabar, '
      + 'aparece el dato que prueba la conversion — «image/webp · 1.8 MB → 46 KB» — debajo del '
      + 'boton. SOLO en el cascaron: el componente no manda el peso, es dato de demostracion, '
      + 'no de la pieza.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.30.2', fecha: '2026-08-10',
    que: 'Los tres encuadres comparten ancho: 318, y el alto lo pone la proporcion',
    porque:
      'Iteracion del responsable probando: el encuadre del logo extendido a 260x54 se veia '
      + 'enano al lado del cuadrado de 260, y tras probar 424x88 la regla buena resulto ser '
      + 'otra: UN ancho para los tres formatos y que solo el alto varie con la proporcion. '
      + '318 no es capricho: es multiplo exacto de la proporcion del hueco (53:11 → 318x66, '
      + 'sin redondeo), cabe holgado en el dialogo de 520 y no es inmenso. La foto y el '
      + 'comprimido encuadran a 318x318.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.30.1', fecha: '2026-08-10',
    que: 'El difuminado del encuadre ya no se queda pegado a la pagina tras guardar la foto',
    porque:
      'Reportado por el responsable probando la foto en el catalogo: al elegir aparecia el '
      + 'sombreado del encuadre circular y NO terminaba al guardar. Dos defectos trenzados. '
      + 'Uno: la leccion R16 otra vez — .ci-editor{display:flex} le gana a [hidden] del '
      + 'navegador, asi que el editor y su mascara no se ocultaban nunca; se anade la regla '
      + '.ci-editor[hidden]{display:none}, la misma cura que los grupos del marco. Dos: la '
      + 'mascara difumina con una sombra de 999px y su marco no tenia overflow:hidden, asi que '
      + 'el difuminado se derramaba sobre la pagina entera tambien DURANTE el encuadre. El '
      + 'difuminado es del encuadre, no del mundo. Y el boton de confirmar pasa de «Usar este '
      + 'encuadre» a «Grabar», que es como lo nombra quien lo usa: al grabar, el encuadre se '
      + 'oculta y se vuelve a la pantalla con la foto grabada en su hueco.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.30.0', fecha: '2026-08-10',
    que: 'CargaImagen gana los tres formatos con la proporcion del hueco real, y el catalogo deja PROBARLOS',
    porque:
      'Pedido del responsable mirando la demo: la foto se muestra en CIRCULO (y se encuadra con '
      + 'mascara circular — receta del velo: token del marco con opacidad, ningun color a mano), '
      + 'el logo extendido lleva la proporcion del hueco REAL de la marca del lateral (212x44: '
      + '236 de lateral menos 24 de relleno) y el comprimido el cuadrado del plegado. El editor '
      + 'adopta la proporcion del formato porque encuadrar un logo apaisado en un cuadro cuadrado '
      + 'es encuadrar a ciegas, y el recorte exportado sale con esa misma proporcion. El boton '
      + 'gana icono: camara para la foto, subir para los logos — subir es icono NUEVO (el 40), '
      + 'pareja semantica de descargar2 con la flecha invertida. Y el catalogo deja PROBAR los '
      + 'tres: eliges imagen, encuadras con la mascara o la proporcion del caso, y el resultado '
      + 'se pinta EN SU HUECO para ver como se vera. La vista previa es el hueco, no una '
      + 'aproximacion. Cuatro pruebas nuevas: 215, incluida la del recorte 512x106.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'El texto del disparador cambia: «Elegir imagen» pasa a «Subir foto»/«Subir logo» segun '
      + 'formato (textoBoton lo sustituye). El recorte del logo-extendido ya no es cuadrado: '
      + 'sale 512x106.',
    ],
  },
  {
    v: '1.29.0', fecha: '2026-08-10',
    que: 'R37: elegir una opcion del menu de usuario lo cierra · el recorte de CargaImagen sale en WebP',
    porque:
      'R37 de Control Administrativos: las opciones que el producto mete por children no podian '
      + 'cerrar el menu -su rodeo era un Escape sintetico- y una opcion «Mi cuenta» dejaba el '
      + 'menu flotando sobre la pantalla nueva. Resuelto SIN API nueva: pulsar cualquier '
      + 'role=menuitem de dentro cierra, que es el rol que las opciones ya deben llevar dentro '
      + 'de un role=menu. El corte es deliberado: el selector de tema NO lleva menuitem porque '
      + 'fija estado en vez de navegar, y conmutar el tema no cierra — el menu se queda para '
      + 'seguir eligiendo. Y por pedido del responsable, toda imagen cargada se convierte: el '
      + 'recorte de CargaImagen sale en WebP a calidad 0,85 -pesa bastante menos que PNG- con '
      + 'caida a PNG por especificacion donde el navegador no sepa producirlo; el producto lee '
      + 'blob.type y no asume extension. Una prueba nueva: 211.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'CargaImagen entregaba PNG y ahora entrega WebP donde el navegador sabe. Quien fijara la '
      + 'extension .png al guardar, que lea blob.type.',
    ],
  },
  {
    v: '1.28.0', fecha: '2026-08-10',
    que: 'R35: CargaImagen con encuadre · el modo oscuro del select POR FIN viaja · el catalogo se agrupa en ramas',
    porque:
      'R35 de Control Administrativos ampliado por el responsable: elegir imagen, ENCUADRARLA '
      + '-arrastrar para mover, botones para acercar- y entregar el recorte CUADRADO como Blob '
      + 'mas URL local. La subida es del producto. Se compone, no se reconstruye: el disparador '
      + 'y el zoom son Boton, el editor vive en Dialogo con pulsar-fuera apagado, y el encuadre '
      + 'se pinta en canvas porque mover la imagen con style en linea lo prohibe el candado. El '
      + 'lienzo es enfocable y las flechas mueven: un recorte solo-raton deja gente fuera. '
      + 'DE VERIFICAR EL SELECT salio un defecto gordo: el extractor saltaba [data-tema] EN '
      + 'BLOQUE -el tema viaja por tokens- y se llevaba por delante lo que los tokens no pueden '
      + 'dar: la flecha del select y el icono del calendario llevan su color DENTRO de un SVG '
      + 'data-URI que no puede usar var(), y sus reglas oscuras se quedaban en el catalogo. En '
      + 'todo producto en oscuro: flecha #6A6864 sobre fondo oscuro, invisible -«el select no '
      + 'tiene estilos»-. Y las sombras oscuras del marco tampoco viajaban. Ahora se salta solo '
      + 'la redefinicion pura de tokens de color. '
      + 'Y el catalogo: veintitres elementos seguidos no se leen -el responsable busco la carga '
      + 'de imagen y no la encontro-, asi que Elementos se parte en cinco ramas (Acciones, '
      + 'Formulario, Datos, Respuesta, Marco y navegacion) con el mecanismo que el Manual ya '
      + 'usaba. Cinco pruebas nuevas: 210.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La hoja gana las reglas [data-tema=oscuro] estructurales (flecha del select, icono del '
      + 'calendario) y las sombras oscuras del marco como dependencia. Ningun selector se va: '
      + 'solo entra lo que faltaba. Los anclajes #hash del catalogo dentro de Elementos '
      + 'conservan sus id; solo cambia el agrupamiento del menu.',
    ],
  },
  {
    v: '1.27.0', fecha: '2026-08-10',
    que: 'R34: TablaDatos pinta lo que su catalogo promete — busqueda global, Mostrar con recuento, iconos, N.o y el pie',
    porque:
      'R34 de Control Administrativos, medido lado a lado: el catalogo es la promesa y el '
      + 'componente es la entrega, y se contaban distinto en cinco piezas. Todas eran del '
      + 'componente, ninguna deliberada del catalogo. Entra la BUSQUEDA GLOBAL (mira todas las '
      + 'columnas, se SUMA a los filtros y vuelve a la pagina 1; en servidor solo se emite), el '
      + '«Mostrar [N]» sube del pie a la barra con el recuento CON SUSTANTIVO al lado -«X de Y '
      + 'trabajadores» siempre que haya criba, aunque X sea igual que Y: un filtro que no '
      + 'descarta nada parece no haber hecho nada-, Filtros y Columnas ganan su icono y se van a '
      + 'la DERECHA con la ranura de acciones (donde el catalogo pone su CSV), la columna N.o '
      + 'localizadora y CONTINUA entre paginas (con numerada={false} para quitarla), y el pie '
      + 'queda rango izquierda + paginacion derecha. porPagina=0 significa «Todas». Reglas 22-25 '
      + 'del contrato, diez pruebas nuevas: 205.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La barra cambia de disposicion: los mandos pasan a la derecha y el rango baja al pie. '
      + 'EstadoTabla gana el campo busqueda, y alCambiar lo emite. La tabla trae N.o y busqueda '
      + 'por omision -es lo que el catalogo prometia-; quien no los quiera: numerada={false}, '
      + 'buscable={false}. El selector «Filas» del pie desaparece: «Mostrar» vive arriba.',
    ],
  },
  {
    v: '1.26.0', fecha: '2026-08-10',
    que: 'El flotante del plegado gana hover y titulo, y los dos candados que faltaban en la lista vuelven a correr',
    porque:
      'Reportado por el equipo de desarrollo leyendo el fuente: plegado, el panel flotante solo '
      + 'abria con clic y no decia de que grupo eran sus opciones. Ahora abre al pasar el cursor '
      + 'y cierra al salir -el clic sigue ahi para el teclado, y el manejador va en el grupo '
      + 'entero para que entrar al panel no lo cierre- y lleva el titulo del grupo, que la hoja '
      + 'ya estilizaba (.nav-flot-tit) sin que el React lo emitiera. De propina, un defecto que '
      + 'nadie reporto: plegar con grupos abiertos -y arrancan TODOS abiertos- dejaba todos los '
      + 'paneles flotantes visibles a la vez; al plegar los grupos se re-sincronizan, como hace '
      + 'el catalogo. Y la causa raiz de otra cosa: verificar-contrato y verificar-entrega '
      + 'faltaban en la lista de CLAUDE.md y LEVANTAR -la memoria si los contaba- y pasaron el '
      + 'dia sin correrse; al correrlos, rojos los dos (una regla obligatoria sin prueba '
      + 'nombrada, y ZonaAvisos sin pagina declarada). Corregidos los dos y la lista completa. '
      + 'Cuatro pruebas nuevas: 199.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.25.1', fecha: '2026-08-10',
    que: 'El catalogo recupera los logos: seis versiones salieron sin ellos por regenerar en un clon sin activos',
    porque:
      'Los activos de marca no viajan en git (propiedad del cliente) y este clon de Windows no '
      + 'los tenia: cada regeneracion de hoy embebia CERO imagenes y caia al marcador, y asi se '
      + 'commiteo seis veces — el responsable lo vio en el cascaron. Recuperados byte a byte del '
      + 'historial: los PNG viajan en base64 dentro del index.html de la v1.19.0 (lockup 350x94, '
      + 'escudo 1063x1291 — el mismo 1063 que motivo MarcaMenu). El generador ahora AVISA cuando '
      + 'genera sin activos, con la receta de recuperacion en el propio aviso: la regresion pudo '
      + 'ser silenciosa porque nada gritaba. Ningun componente nuevo: MarcaMenu ya es el '
      + 'componente que sube los dos logos sin poder romper el marco -caja fija de 44/40px, '
      + 'contain, overflow hidden, respaldo en texto- y sus clases viajan en la hoja.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.25.0', fecha: '2026-08-10',
    que: 'R31-R33: la tabla gana columnas controladas, ranura de acciones y dominio cerrado — y el vacio que le faltaba',
    porque:
      'Los tres pedidos de tabla de Control Administrativos, y un hueco que salio de verificar '
      + 'que toda la tabla se compone de componentes. R31: la eleccion de columnas es una '
      + 'preferencia de la persona y una que no persiste no es una preferencia — la pareja '
      + 'ocultas/onOcultas la siembra desde el perfil y la emite al cambiar, con el mismo patron '
      + 'controlado que el plegado del marco. R32: la ranura acciones pone la exportacion DENTRO '
      + 'de la barra, junto a Filtros y Columnas; solo el sitio, el comportamiento es del '
      + 'producto. R33: columna con opcionesFiltro filtra con Selector -que ya existia: se '
      + 'compone, no se rehace- y casa por IGUALDAD, porque «activo» esta contenido en «inactivo» '
      + 'y la inclusion devolveria a los dos. Y el vacio: el catalogo decia por que y daba la '
      + 'salida («quitalos todos») y el componente dejaba cero filas sin explicacion, que parece '
      + 'un fallo. Siete pruebas nuevas: 195, incluida la trampa activo/inactivo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.24.0', fecha: '2026-08-10',
    que: 'R30: el pie del lateral con la identidad de la sesion, y las iniciales dejan de mentir',
    porque:
      'R30 de Control Administrativos, detectado a la vista comparando su producto con el '
      + 'cascaron: el cascaron pintaba al pie del lateral la identidad de la sesion -avatar, '
      + 'nombre, correo- y MarcoApp no lo renderizaba ni tenia ranura. En un producto con varios '
      + 'perfiles, saber quien esta dentro DE UN VISTAZO evita operar con la sesion equivocada; '
      + 'el avatar de la barra lo dice solo tras un clic. Los datos ya viajaban en la propiedad '
      + 'usuario: ninguna API nueva. El circulo del pie es EL MISMO Avatar de la barra -misma '
      + 'persona, mismo color por id, mismas iniciales- en vez del .lat-av propio que tenia el '
      + 'cascaron, y la replica del cascaron adopta las clases reales del avatar. De paso, tres '
      + 'iniciales que mentian en el catalogo: la sesion es JOSE ISIDRO PINEDA y los avatares '
      + 'decian JH o JP donde iniciales() produce JI. Con el lateral plegado el texto se va y '
      + 'queda el circulo, como el resto del lateral. Tres pruebas nuevas: 188.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La clase .lat-av desaparece de la hoja: el pie usa las clases del Avatar '
      + '(.avatar .avatar-m .avatar-N). Quien copiara .lat-av del catalogo, que componga el '
      + 'Avatar real.',
    ],
  },
  {
    v: '1.23.0', fecha: '2026-08-10',
    que: 'R29: ZonaAvisos — la zona existe desde la carga y son dos regiones hermanas',
    porque:
      'R29 de Control Administrativos: el Aviso estaba publicado pero su zona no, y cada producto '
      + 'la reescribia perdiendo lo que no es de estilo. Dos exigencias: la region viva existe '
      + 'DESDE LA CARGA aunque este vacia -una creada en el momento del fallo no la anuncian la '
      + 'mayoria de lectores de pantalla- y son DOS regiones hermanas, alert para el error que '
      + 'interrumpe y status para lo que espera turno. La advertencia estaba escrita en el propio '
      + 'Aviso desde su creacion («van en zonas hermanas, no anidadas») y el CATALOGO la incumplia: '
      + 'una sola zona aria-live=polite con el role=alert del error anidado dentro. Corregido en '
      + 'los dos lados a la vez. El Aviso dentro de la zona no repite rol -se lo quita por '
      + 'contexto- y suelto conserva el suyo: cero cambios para quien ya lo usaba. El reparto de '
      + 'referencia queda en el contrato: tres a la vista y el cuarto expulsa al mas antiguo QUE '
      + 'NO SEA UN ERROR, porque un error expulsado en silencio es un error que nadie leyo. '
      + 'Cinco pruebas nuevas: 185.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.22.0', fecha: '2026-08-10',
    que: 'R27: tokens de movimiento — el tiempo entra al sistema y reduced-motion se resuelve una vez',
    porque:
      'R27 de Control Administrativos: el sistema definia color, tipografia y espacio pero no '
      + 'tiempo, asi que cada producto inventaba duraciones y reimplementaba prefers-reduced-motion '
      + 'regla a regla — la misma deriva que los hex a mano. La escala NO se invento: el inventario '
      + 'del catalogo tenia seis duraciones (.14/.15/.18/.22/.24/.3s) para tres intenciones, y se '
      + 'consolidan en rapida 140ms, media 180ms y lenta 220ms — los 220ms del lateral que Control '
      + 'Administrativos midio en R26 siguen siendo 220ms. Las dos animaciones infinitas conservan '
      + 'su tiempo con nombre (giro 700ms, onda 1300ms). La curva estandar es la que el sistema ya '
      + 'usaba en todas partes: ease, tokenizada como --curva; adoptar otra es decision de diseno '
      + 'pendiente y el token es el asidero. prefers-reduced-motion cae a 0.01ms en el mismo :root '
      + 'que define los tokens —no a 0: un transitionend que nunca llega cuelga a quien lo espera— '
      + 'y la permanencia del aviso (5s) no se reduce, porque leer no es moverse. Todo viaja en '
      + 'componentes.css por la via de las sombras, y el auditor del cascaron gana el chequeo '
      + 'MOVIMIENTO: una duracion literal bloquea igual que un hex crudo. Probado en fallo con un '
      + '.22s a mano: rojo, senalando la regla exacta.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Las duraciones del sistema cambian de valor donde estaban repartidas: .14/.15s pasan a '
      + '140ms, .24/.3s pasan a 220ms. Diferencias de 10 a 80ms en transiciones; ningun cambio '
      + 'de comportamiento. Quien copiara una duracion literal del catalogo puede sustituirla '
      + 'por su token.',
    ],
  },
  {
    v: '1.21.0', fecha: '2026-08-10',
    que: 'R28: .bloque viaja · el andamiaje del catalogo deja de viajar, por regla y no por lista',
    porque:
      'R28 de Control Administrativos: el marco que encierra barra + tabla + pie -.bloque- estaba '
      + 'en la lista de SOLO_CATALOGO y cada consumidor copiaba sus declaraciones a mano. La '
      + 'auditoria de composicion encontro la otra cara del mismo defecto: la clasificacion por '
      + 'prefijo dejaba viajar ~196 lineas de andamiaje del catalogo, porque .sw-rejilla empieza '
      + 'por sw- igual que .sw-bolita. La ironia medida: la unica regla con .bloque que viajaba '
      + 'era la del andamio (.cat-cuerpo, .pagina, .bloque, .app-main). El extractor corta ahora '
      + 'POR PARTE de selector -esa regla viaja como .bloque, .app-main- y el andamio se reconoce '
      + 'por regla: [data-vista] y [data-app] son el simulador del catalogo y nada los pone en un '
      + 'producto, y las clases -demo y -rejilla son muestrario. Verificado antes de cortar: '
      + 'ninguna de las 27 clases retiradas la emite un TSX ni la documentan el manual o el '
      + 'contrato. La cascada a once anchos y las 180 pruebas siguen en verde tras el corte.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'La hoja que viaja pierde 27 clases de andamiaje del catalogo: anatomia, app-atras, '
      + 'app-camara, app-gestos, atajos, avatar-rejilla, campos-rejilla, cat-cuerpo, cf-demo, '
      + 'chip-fila-demo, ep-marco-demo, ep-rejilla, estado-rejilla, mal-rejilla, pagina, '
      + 'pr-rejilla, rejilla, sel-demo-fila, sw-rejilla, tabla-escala, tabla-escala-caja, '
      + 'tabla-manual, tn-rejilla, top-cascaron, tp-rejilla, tp-rejilla-1 y tp-rejilla-2. '
      + 'Ningun componente las emite y ningun documento las ensena; si un producto copio una '
      + 'del catalogo, que la pida con su caso -como R28- en vez de heredarla de polizon.',
    ],
  },
  {
    v: '1.20.0', fecha: '2026-08-10',
    que: 'RangoFecha viajaba con el calendario roto · el candado de huerfanas ve dentro de los arrays',
    porque:
      'La auditoria de composicion del 2026-08-10 encontro que RangoFecha emitia tres clases sin '
      + 'regla en ninguna hoja -fc-dia, fc-otro-mes, fc-extremo-: el catalogo pinta los dias con '
      + 'fc-d, fc-ini y fc-fin, y el React habia divergido. Cualquier consumidor recibia el '
      + 'calendario sin altura, sin hover y sin rango visible; las 180 pruebas pasaban porque '
      + 'prueban comportamiento, no estilo. El TSX emite ahora las clases que existen, con ini y '
      + 'fin separados para que cada extremo redondee su lado, y fc-otro-mes gana regla en el '
      + 'catalogo con texto-secundario -no texto-pista, cuyo uso declarado dice «nunca contenido '
      + 'real», y los dias del mes vecino son fechas pulsables-. Sus pares ya eran bloqueantes. '
      + 'La via de escape era el limite documentado del candado de huerfanas de extraer.mjs: no '
      + 'veia clases dentro de un array. Cerrado recorriendo el contenido completo de cada '
      + 'className={...} con contador de llaves; probado en fallo con una clase inexistente en el '
      + 'array exacto por el que se escapo, y el limite que queda -className={variable} armada en '
      + 'otra linea- esta declarado en el codigo.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'RangoFecha: las clases de celda cambian de nombre. fc-dia pasa a fc-d, fc-extremo se parte '
      + 'en fc-ini y fc-fin, fc-otro-mes se mantiene y gana regla. Quien tuviera CSS o pruebas '
      + 'apuntando a fc-dia o fc-extremo debe renombrar; quien usaba el componente sin tocar sus '
      + 'clases no nota nada salvo que el calendario POR FIN se pinta.',
    ],
  },
  {
    v: '1.19.0', fecha: '2026-08-09',
    que: 'Modo oscuro APROBADO · R25 · el desplegable que no se cerraba · candado de la cascada',
    porque:
      'MODO OSCURO APROBADO por el responsable. Deja de estar en la lista de «no hacer» de la '
      + 'MMI-DS §9 y pasa a ser superficie mantenida: sus pares entran en el candado de contraste '
      + 'igual que los de claro y ninguna version sube con uno en rojo. Lo que la prohibicion decia '
      + 'sigue siendo cierto —duplica la superficie de prueba—, asi que lo que se compra con la '
      + 'aprobacion es trabajo: 178 pares en vez de 89. El selector sigue siendo opt-in, pero por '
      + 'otra razon: la preferencia la guarda el producto, que es quien tiene sesion. '
      + 'R25, reportado por Control Administrativos V2.0 con la medicion hecha y el diagnostico '
      + 'correcto: el boton de plegar ensenaba SUS DOS ICONOS a la vez en escritorio. La causa no '
      + 'era la que se ve. Las reglas base empezaban por .ic-, y el extractor reparte por la primera '
      + 'clase; ic esta declarado como estructura del catalogo, asi que NO VIAJABAN. Si viajaba la '
      + 'consulta de movil, porque empieza por .top-plegar. En el paquete los dos iconos solo tenian '
      + 'reglas por debajo de 700px, y por encima ninguna: ambos caian a display por omision. '
      + 'Se acotan bajo .top-plegar —es donde viven— y la consulta se trae pegada a la base, porque '
      + 'a igual especificidad ganaba quien el extractor colocara despues. '
      + 'EL DESPLEGABLE QUE NO SE CERRABA, reportado por el responsable: con el menu de usuario '
      + 'abierto, pulsar la campana dejaba los dos encima del contenido. Era SOLO DEL CATALOGO. En '
      + 'React estaba resuelto desde la v1.15.0 con un registro a nivel de modulo que comparten '
      + 'MenuUsuario y PanelBarra, y sus cuatro pruebas pasan. El catalogo tenia dos cierres a mano '
      + 'que no se conocian: uno cerraba menus, otro cerraba paneles. La deriva de siempre. '
      + 'Y el CANDADO DE LA CASCADA, que es la parte que durara. Los siete anteriores leen lo que '
      + 'HAY; R25 era lo que NO habia, y por eso ninguno lo vio. Este resuelve la cascada de la hoja '
      + 'QUE VIAJA contra el marcado que se emite, a once anchos, y dice que declaracion gana. '
      + 'Apuntado a la v1.17.0 saca R25 en rojo a los siete anchos de escritorio.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.18.0', fecha: '2026-08-09',
    que: 'En modo oscuro el marco pasa a la escala de negros: el azul se va',
    porque:
      'Decision del responsable, y es la correcta: un azul saturado sobre una pagina casi ' +
      'negra NO LEE COMO MODO OSCURO. Hasta aqui el marco se conservaba identico al claro ' +
      '«porque se distingue por matiz», y eso era verdad y aun asi estaba mal. ' +
      'Ademas la separacion tampoco la daba el matiz: el marco quedaba a 1,49:1 de la tarjeta. ' +
      'Se probaron los DIEZ escalones de indigo y los CATORCE de negro, y ninguno separa. La ' +
      'pagina en oscuro es #1E1D1C, y cualquier marco lo bastante oscuro para leer como modo ' +
      'oscuro queda a menos de 1,6:1 de ella. Quien separa es la ELEVACION que entro en la ' +
      'v1.16.0, no el color; y aceptado eso, el color queda libre para ser neutro. ' +
      'Seis tokens cambian SOLO en oscuro —el claro no se toca—: fondo negro_700, activo ' +
      'negro_800, nivel-1 negro_600, nivel-2 negro_500, borde negro_500 y texto-tenue ' +
      'negro_100. El tenue tuvo que subir de indigo_200: sobre los neutros mas claros caia a ' +
      '3,39:1 y era el unico par que impedia el cambio. ' +
      'EL ACENTO DORADO SE QUEDA: es lo unico que sigue diciendo de quien es el producto ' +
      'cuando el azul se va. Da entre 7,6 y 9:1 sobre los cuatro neutros. ' +
      'Ningun color nuevo: los seis salen de la familia negro, ya autorizada.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'El marco en modo oscuro cambia de azul a neutro. Es visible y es a proposito',
    ],
  },
  {
    v: '1.17.0', fecha: '2026-08-09',
    que: 'Los ocho de Control Administrativos V2.0, y DOS textos invisibles',
    porque:
      'Lote salido de migrar su marco a MarcoApp en once pantallas con datos reales. Dos son ' +
      'de contraste 1,00:1 —texto del color exacto de su fondo— y ninguno lo cazaba el candado. ' +
      'R19: la caja de la marca usaba fondo-tarjeta y el respaldo en texto usa marco-texto ' +
      '—blanco sobre blanco en modo claro—. El respaldo existe justo para el producto que aun ' +
      'no tiene logotipo, que es como se monta un sistema nuevo, y lo que no se leia era de ' +
      'quien son los datos. Pasa a marco-fondo: 10,43:1 en los dos modos. ' +
      'R20: el hover del boton secundario usaba marco-acento, y en oscuro marco-acento vale ' +
      'EXACTAMENTE lo mismo que accion-2. El rotulo desaparecia sobre su propio fondo. Ahora ' +
      'invierte dentro de su familia: 7,77:1 y 10,15:1. ' +
      'Y su observacion sobre el metodo es la parte que mas vale: el candado daba 174 de 174 ' +
      'en verde y tenia razon, porque verifica los pares DECLARADOS. Una regla :hover que cruza ' +
      'dos familias fabrica un par que nadie declaro. Los dos pares entran al contrato. ' +
      'R16: el grupo de navegacion no se abria NUNCA. El componente marcaba el estado con ' +
      'hidden sobre los hijos y la hoja lo abre con la clase `abierto` sobre el grupo: dos ' +
      'piezas que no se hablaban. Y el hidden tampoco ocultaba, porque display grid gana a la ' +
      'regla del navegador. Un menu de dos niveles roto entero. ' +
      'R17 icono en las opciones hijas · R18 grupo al pie con separador · R21 plegado ' +
      'controlable y persistible · R22 la clase de la barra alcanza al componente de la barra ' +
      '· R23 iniciales de dos palabras cuando el nombre no lleva coma.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.16.0', fecha: '2026-08-09',
    que: 'El marco y la barra se elevan, y los paneles de la barra por fin se abren',
    porque:
      'Sale de una medicion incomoda. En modo oscuro la pagina es casi negra, y CUALQUIER ' +
      'marco lo bastante oscuro para leer como modo oscuro queda a menos de 1,6:1 de ella: se ' +
      'probaron los diez escalones de indigo y los catorce de negro, y ninguno separa. La ' +
      'luminancia no puede hacerlo ahi. ' +
      'La SOMBRA si, porque no depende del contraste entre los dos colores: es una pista de ' +
      'profundidad y funciona igual sobre negro que sobre blanco. Entran --sombra-marco y ' +
      '--sombra-barra, con DOS valores: en oscuro una sombra al 18 % sobre casi negro no ' +
      'existe, asi que sube al 55 % y se acompana de un filete claro en el canto que da al ' +
      'contenido —luz arriba, sombra abajo, que es como se dibuja el relieve en una interfaz ' +
      'oscura—. La elevacion va en el lateral y no en un pseudoelemento, asi que acompana al ' +
      'panel extendido Y plegado sin una regla por estado. ' +
      'Y los botones de mensajes y notificaciones de la barra del cascaron, que estaban ' +
      'dibujados y no hacian nada: ahora abren su panel. Un catalogo que dibuja un boton ' +
      'muerto ensena a construir botones muertos.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.15.1', fecha: '2026-08-09',
    que: 'Auditoria estricta del cascaron: el propio auditor tenia un agujero',
    porque:
      'El hallazgo grave es sobre el candado, no sobre el catalogo: auditar-cascaron.mjs leia ' +
      'SOLO la hoja de estilos, asi que todo lo escrito en style= le era invisible. Al ' +
      'ampliarlo apareceieron DOCE infracciones que llevaban meses ahi mientras el auditor ' +
      'decia cero: once espaciados fuera de la rejilla de 4 y un tamano fuera de la escala. ' +
      'Es peor que no auditar, porque el cero se cree. ' +
      'Ademas el catalogo pintaba 85 muestras con style="background: var(--token)", y un ' +
      'catalogo que se salta la regla de los estilos en linea no puede exigirla: se generan 56 ' +
      'clases de token semantico. Los estilos en linea bajan de 197 a 112, y los que llevan ' +
      'color, de 90 a CERO. ' +
      'Y la misma decision escrita dos veces: chip-exito y msj-exito declaraban lo mismo, y asi ' +
      'los cuatro estados. No es ahorro de lineas —la pareja fondo/texto/filete de un estado es ' +
      'UNA decision, y escrita dos veces se separa—. Igual el arbol de navegacion. ' +
      'Lo que NO se toca tambien se decide: las otras 20 duplicaciones son coincidencia, no ' +
      'duplicacion, y fundirlas acoplaria elementos ajenos.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.15.0', fecha: '2026-08-09',
    que: 'PanelBarra para mensajes y notificaciones, y el logo con nombre propio',
    porque:
      'Los dos botones de la barra —el sobre y la campana— estaban dibujados y no hacian nada. ' +
      'Entra PanelBarra: la misma ventana del menu de usuario, con el contador anunciado en el ' +
      'NOMBRE del boton y no solo en la burbuja, porque quien usa lector no ve la burbuja y ' +
      'saber que hay tres sin leer es lo que hace que merezca la pena abrir. ' +
      'UN SOLO componente para los dos, y es decision: tienen la misma forma, y hacer ' +
      'PanelMensajes y PanelNotificaciones por separado seria tener dos y verlos divergir. ' +
      'Es role="dialog" y no menu: dentro hay texto que se lee, no opciones entre las que se ' +
      'elige, y con menu el lector entra en modo de opciones y el texto de cada aviso deja de ' +
      'leerse. ' +
      'De paso se saca a interno/desplegable el abrir, cerrar fuera, Escape y devolver el foco, ' +
      'que estaban escritos dos veces entre el menu de usuario y esto. Dos copias divergen. ' +
      'Y el LOGO: las propiedades pasan a llamarse `logo` y `logoCompacto`, que es la palabra ' +
      'que usa la gente. Ademas el texto de respaldo tampoco podia romper el marco —era el ' +
      'mismo agujero que la imagen, cerrado tarde—: un nombre largo se recorta a dos lineas ' +
      'con line-clamp, y overflow-wrap anywhere cubre el caso peor, una sola palabra sin ' +
      'espacios que no parte por ningun sitio.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'MarcoApp: `marca` y `marcaCompacta` pasan a `logo` y `logoCompacto`. MarcaMenu: ' +
        '`expandida` y `comprimida`, a lo mismo',
    ],
  },
  {
    v: '1.14.0', fecha: '2026-08-09',
    que: 'CabeceraPantalla, y un candado para que no se repita lo que ya paso tres veces',
    porque:
      'Control Administrativos V2.0 senalo un PATRON, no solo una pieza: tres veces algo se ' +
      'veia en el catalogo, un proyecto lo daba por disponible y acababa reconstruyendolo ' +
      '—la tabla, los iconos y ahora la cabecera de pantalla—. Reconstruido diverge, que es ' +
      'lo que el sistema existe para impedir. ' +
      'Entra verificar-entrega.mjs. La frecuencia bruta no servia: .num sale 515 veces y es ' +
      'una celda de tabla comparativa. Lo que distingue un patron ESTRUCTURAL es aparecer en ' +
      'casi todas las PAGINAS, y con ese criterio .pag-cab —39 de 39— salta y .num no. Lo que ' +
      'salta se decide: se publica, o se declara ESTRUCTURA_CATALOGO con su motivo escrito. ' +
      'Lo que no se puede es dejarlo en silencio. ' +
      'Y CabeceraPantalla: migas, titulo, accion y descripcion. El argumento que decide es ' +
      'suyo y es el bueno: el titulo de pantalla es el <h1> y debe haber UNO por pagina. Un ' +
      'componente lo garantiza; una nota pidiendo que no se usen dos a la vez es disciplina, ' +
      'no mecanismo. Por eso el titulo es texto y no children: con marcado libre, un proyecto ' +
      'podria meter otro encabezado dentro y volveriamos al principio. ' +
      'El catalogo pasa a usar la MISMA clase que viaja: dos clases para lo mismo era el ' +
      'problema, no la solucion. ' +
      'Y la comprobacion INVERSA, que salio de aplicarme a mi mismo lo que ellos pedian: ' +
      'CUATRO componentes publicados que el catalogo no ensenaba —Nota, Dialogo, Migas y ' +
      'CabeceraPantalla—. Es el mismo fallo del reves y hace el mismo dano: el area de ' +
      'sistemas se guia del catalogo, asi que lo que no aparece ahi no existe para ellos y ' +
      'lo reconstruyen aunque este publicado. Las cuatro paginas escritas, y el candado ' +
      'ahora vigila los dos sentidos.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.13.2', fecha: '2026-08-09',
    que: 'Tres defectos de portado, el contrato con candado, y los iconos sin puerta insegura',
    porque:
      'Segundo lote de Control Administrativos V2.0, montando el sistema en un producto real. ' +
      'Los tres defectos son el mismo fallo: clases que el catalogo emite y el componente ' +
      'perdio al portarse. MarcoApp emitia app-cascaron y no `app`, que es la que lleva el ' +
      'display flex: sin ella la lateral ocupaba todo el ancho y el contenido caia bajo el ' +
      'pliegue. SelectorBusqueda perdio el envoltorio `.sel`, que es el ancla: la lista es ' +
      'absolute y sin antepasado posicionado se desplegaba contra el viewport. ' +
      'Y el CONTRATO. comportamiento.md prometia cinco cosas que el codigo no hacia, y su ' +
      'peticion era la correcta: no que se implementaran hoy, sino que el contrato se ' +
      'verificara antes de publicar igual que se verifica el contraste. Entra ' +
      'verificar-contrato.mjs, y al primer intento encontro DOS MAS que ellos no vieron ' +
      '—R9 y R12, implementadas pero sin prueba—. Las cinco quedan marcadas PENDIENTE, que ' +
      'es decir la verdad. ' +
      'Y los iconos: el modulo devuelve cadenas y en React eso obliga a ' +
      'dangerouslySetInnerHTML, doce veces en su codigo. Hoy inofensivo porque el contenido ' +
      'es nuestro; el problema es que normaliza el patron. Se genera Icono.tsx desde los ' +
      'MISMOS trazos, con elementos de React de verdad. Envolver la cadena habria escondido ' +
      'la puerta sin cerrarla.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.13.1', fecha: '2026-08-09',
    que: 'ARREGLO URGENTE: el boton se quedaba deshabilitado para siempre en modo estricto',
    porque:
      'Lo reporto Control Administrativos V2.0 tras migrar a la v1.13.0, y midiendo el ' +
      'estado interno del componente montado: enVuelo=true y vivo=false a la vez, con el ' +
      'boton vivo en pantalla. ' +
      'La causa es una linea que escribi mal: `useEffect(() => () => { vivo.current = false }, [])` ' +
      'apaga la bandera en la limpieza y NADA la vuelve a encender. En modo estricto —activado ' +
      'por omision— React monta, limpia y vuelve a montar, asi que desde el primer segundo la ' +
      'bandera ya estaba en false y la liberacion no ocurria nunca. Tras la primera accion, el ' +
      'boton quedaba muerto. ' +
      'Y no se podia sortear desde fuera, como bien senalan: `trabajando` es `ocupado || enVuelo` ' +
      'y enVuelo solo baja por ese camino. ' +
      'El arreglo es poner la bandera a true EN EL CUERPO del efecto, no solo al declararla. ' +
      'Va con prueba en <StrictMode> vista en rojo antes de arreglar: sin verla fallar no ' +
      'protegeria de la reaparicion. Se comprobo que el mismo patron no estuviera en ningun ' +
      'otro componente; no lo estaba. ' +
      'AFECTA A LA v1.13.0 UNICAMENTE, y solo a quien use `Boton` con una accion que devuelva ' +
      'promesa. Quien este en esa version debe actualizar.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.13.0', fecha: '2026-08-09',
    que: 'Dialogo, Migas, la vista de app, y el aviso del extractor vuelve a significar algo',
    porque:
      'Revisando el cascaron aparecieron tres cosas que estaban EN el catalogo y no eran ' +
      'componente, mas un aviso que llevaba dias saliendo y nadie atendia. ' +
      'DIALOGO: §7 dice que el sistema acepta primitiva accesible para exactamente tres ' +
      'casos —dialogo, menu y selector con busqueda—. Los otros dos existian y este no, asi ' +
      'que el sistema pedia algo que no daba. Se apoya en <dialog> del navegador, que ya ' +
      'resuelve el foco inerte, Escape y la capa superior; lo que se anade a mano es que el ' +
      'foco ENTRE en el titulo y VUELVA al origen al cerrar. ' +
      'MIGAS: 6 reglas y ningun comportamiento, y aun asi se reconstruian mal porque lo que ' +
      'hay que copiar no se ve —el rotulo de la region, las barras con aria-hidden y el ' +
      'aria-current del nivel actual—. Decision cerrada: el ultimo nivel NUNCA es enlace. ' +
      'VISTA DE APP: los estilos ya viajaban pero MarcoApp no los usaba. Ahora vista="app" ' +
      'da pestanas abajo, sin lateral, con tope de cinco y el resto en «Mas». Y respeta las ' +
      'zonas del dispositivo con env(safe-area-inset-*) en vez de DIBUJARLAS: el catalogo ' +
      'las pinta para ensenar donde no poner nada, pero un producto que las pintara estaria ' +
      'tapando con un rectangulo justo lo que el sistema operativo ya ocupa. ' +
      'Y los 15 prefijos sin clasificar del extractor, decididos: los .color-* no se ' +
      'extraen porque ya viajan por tokens.css, y sacarlos aqui daria dos declaraciones del ' +
      'mismo color en dos archivos. ' +
      'Y `textoOcupado` en Boton, pedido por Control Administrativos V2.0: con dos acciones ' +
      'cerca —Consultar y Guardar— el giro solo dice que algo pasa, no CUAL, y quien pulso ' +
      'una y ve girar la otra lee mal el estado del sistema. La objecion de que cambiar el ' +
      'texto mueve el ancho era real pero no tumbaba el requerimiento: se resuelve dibujando ' +
      'LOS DOS textos apilados desde el principio, uno visible y otro reservando sitio. El ' +
      'boton mide igual antes, durante y despues. Y se resuelve dentro porque fuera cada ' +
      'proyecto tendria que envolver el boton y duplicar un estado que ya vive aqui.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.12.1', fecha: '2026-08-09',
    que: 'La marca del cliente es componente y ya no puede romper el marco',
    porque:
      'El logo lo sube el cliente, asi que es un archivo de fuera y no se puede confiar en ' +
      'que sea razonable. Ya rompio el diseno una vez en este proyecto: el escudo llego a ' +
      'dibujarse a 1063px porque su altura solo estaba declarada bajo el estado plegado. ' +
      'Y lo que habia tampoco lo garantizaba —height 44px con max-width 100 % DEFORMA una ' +
      'imagen ancha, porque recorta el ancho dejando la altura clavada—. ' +
      'MarcaMenu cierra la decision: caja de tamano fijo, la imagen con max-width y ' +
      'max-height al 100 % y las dimensiones en auto —solo puede encogerse—, object-fit ' +
      'contain y overflow hidden de cinturon. Da igual lo que suban: 4000x40, 40x4000 o un ' +
      'cuadrado. Cabe o se encoge. ' +
      'Y `marca` deja de ser React.ReactNode para ser una URL: con un nodo libre cada ' +
      'proyecto ponia su img con sus medidas y la garantia se evaporaba. ' +
      'Lo que el CSS no puede arreglar se avisa en vez de callarse: un logo muy apaisado no ' +
      'se lee a 40px, y el componente lo dice en desarrollo. Si la imagen no carga, cae al ' +
      'nombre —plegado, a sus iniciales— en vez de dejar el icono roto.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'MarcoApp: `marca` pasa de React.ReactNode a string con la URL, y se anade ' +
        '`marcaCompacta` para el menu plegado',
    ],
  },
  {
    v: '1.12.0', fecha: '2026-08-09',
    que: 'El marco de aplicacion es componente: menu lateral, barra y menu de usuario',
    porque:
      'Era el hueco mas grande que quedaba y el que mas costaba: 198 de las 652 reglas del ' +
      'paquete son del marco, y hasta hoy se entregaba COMO SE VE y cada proyecto rehacia ' +
      'COMO SE COMPORTA. Todos los productos tienen menu y barra, asi que ese trabajo se ' +
      'repetia entero en cada uno. Entran MarcoApp y MenuUsuario con el plegado, los grupos ' +
      'con aria-expanded, la opcion activa anunciada con aria-current -no solo pintada-, el ' +
      'velo, Escape con devolucion del foco, y el selector de tema. ' +
      'Densidad, vista y descarga de la entrega NO viajan: son del catalogo, que existe para ' +
      'exhibir el sistema, no para operar un producto. «Salir del sistema» SI viaja, porque ' +
      'esta en todos y debe estar siempre en el mismo sitio. El selector de tema es opt-in: ' +
      'el modo oscuro sigue CALCULADO Y NO APROBADO (§9), y ofrecerlo por omision seria ' +
      'saltarse esa decision desde el componente. ' +
      'Con esto los 21 elementos del catalogo tienen componente, salvo dos que son solo ' +
      'estilo a proposito: la tabla simple y las utilidades.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.11.1', fecha: '2026-08-09',
    que: 'Campo con contenido propio, Nota permanente, y los iconos dejan de dibujarse dos veces',
    porque:
      'Segunda revision de Control Administrativos V2.0. Campo resolvia el 90 % de los casos ' +
      'con su input y ante el 10 % restante obligaba a reconstruir el envoltorio o a deformar ' +
      'el dato: ahora acepta contenido propio conservando rotulo, ayuda, error y el vinculo de ' +
      'accesibilidad. Nota es texto que EXPLICA y se queda, sin tono de estado: usar un aviso ' +
      'para algo permanente le quita el significado al ambar —si siempre esta, deja de querer ' +
      'decir «mira esto»— y reutiliza tokens ya existentes, ningun color nuevo. ' +
      'Y comprobando su peticion de iconos aparecio que el catalogo dibujaba OCHO a mano ' +
      'teniendolos publicados. Los trazos coincidian exactamente —se midio— pero eran dos ' +
      'fuentes para lo mismo, que es lo que este sistema no admite en ningun otro sitio.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.11.0', fecha: '2026-08-09',
    que: 'Los requerimientos de Control Administrativos V2.0, resueltos',
    porque:
      'Primer lote bajo su regla nueva de «100 % sistema de diseño»: lo que les falta llega ' +
      'como requerimiento en vez de convertirse en CSS suyo. Se atiende lo que es del ' +
      'sistema y se rechaza con medicion lo que no. ' +
      'Boton impide el DOBLE ENVIO por si mismo: si onClick devuelve una promesa se ocupa y ' +
      'se libera al terminar, resuelva o falle, y descarta los clics que lleguen mientras ' +
      'tanto. No es otro componente a proposito: un BotonServidor aparte seria una garantia ' +
      'de la que se puede salir eligiendo el otro boton. ' +
      'Confirmacion arranca el foco en CANCELAR, y cambia para todos: con el foco en la ' +
      'accion, el Enter que se acababa de pulsar para llegar ahi ejecuta lo irreversible. ' +
      'TablaDatos gana modo servidor —ordenar en el navegador con paginacion de servidor ' +
      'ordena solo la pagina visible y el resultado parece ordenado sin estarlo— y selector ' +
      'de columnas con columnas fijas. Y SelectorBusqueda, que el catalogo documentaba desde ' +
      'el principio y no existia como componente.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'Confirmacion arranca el foco en «Cancelar» y ya no en la accion. Es a proposito y ' +
        'es mas seguro; quien necesite lo anterior pasa `focoInicial="accion"`',
    ],
  },
  {
    v: '1.10.7', fecha: '2026-08-09',
    que: 'Cero clases huerfanas: los componentes dejan de invocar estilos que no existen',
    porque:
      'Dieciocho clases que un componente escribia y NADIE definia. El elemento salia sin ' +
      'estilo en cualquier proyecto que importara la hoja, y no daba ningun error: React la ' +
      'escribe, el navegador no protesta. Casi todas existian con OTRO nombre —.tb-caja por ' +
      '.tb-envoltura, .ms por .ms-grupo, .fc-titulo por .fc-mes-tit—, que es lo que pasa ' +
      'cuando el marcado se escribe mirando en vez de copiando. Se renombran, no se crean. ' +
      'Solo DOS faltaban de verdad y se crean: .tb-th-btn y .tb-th-flecha, el disparador de ' +
      'orden y su flecha, que el catalogo nunca tuvo porque su tabla es estatica. Y queda ' +
      'candado: extraer.mjs falla si un componente invoca una clase que nadie declara.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.10.6', fecha: '2026-08-09',
    que: 'La entrega explica como usarse, y el manual deja de dar por pendiente lo hecho',
    porque:
      'La v1.10.5 metio los trece componentes en el ZIP pero no decia como consumirlos. ' +
      'Entra `manual/ACTUALIZAR.md`: el comando con la etiqueta, por que la etiqueta es ' +
      'obligatoria, el orden de los dos import de CSS, que resuelve cada componente, la ' +
      'diferencia entre color autorizado y conocido, lo que se rompe al subir desde la ' +
      'v1.7.0 y los tres candados que hay que pasar. El manual pasa a 1.1.0: decia ' +
      '«MMI-DS v1.1.0» estando en la 1.10.5 y daba por PENDIENTE la iconografia y la ' +
      'densidad, que salieron en la v1.7.0 —se borran en vez de dejarlas de pendiente ' +
      'eterno—. Version nueva y no reetiquetado: cambiar el contenido de una entrega ya ' +
      'publicada sin subir version es exactamente lo que prohibe la regla 8.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.10.5', fecha: '2026-08-09',
    que: 'El interruptor apagado pasa entero a la familia `rojo`',
    porque:
      'Se pidio `rojo_300` para el estado en falso. El relleno lo toma tal cual. El ' +
      'CONTORNO no puede: `rojo_300` mide 2,18:1 sobre `fondo-encabezado` y SC 1.4.11 ' +
      'exige 3:1 para el limite de un control, asi que sube a `rojo_500` —3,77:1 en el ' +
      'peor fondo—. Y la bolita tuvo que bajar a `rojo_900`: sobre un relleno mas ' +
      'brillante, el `alerta_800` de antes se quedaba en 3,70:1 y el blanco en 2,51:1. ' +
      'Subir el brillo del relleno OBLIGA a oscurecer lo que va encima; no son tres ' +
      'decisiones sueltas. Los tres escalones salen de la misma rampa: mezclar `rojo` de ' +
      'relleno con `alerta` de contorno habria dejado un interruptor de dos familias.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.10.4', fecha: '2026-08-09',
    que: 'El aviso temporal se pinta como lo describe su propia tabla de tonos',
    porque:
      'La documentación define el aviso como filete intenso MÁS fondo tenue, igual que el ' +
      'chip del mismo estado. En pantalla solo cambiaba el filete: era una tarjeta blanca ' +
      'con una raya de color. El sistema describía una cosa y pintaba otra, y el candado no ' +
      'podía verlo porque verifica PARES DE TOKENS, no si el token correcto está enchufado. ' +
      'El texto se queda en `texto-principal` y no pasa al del estado: medido, 12,03:1 en el ' +
      'peor tono frente a 7,82:1. El chip usa el del estado porque es una etiqueta corta ' +
      'donde el color refuerza; el aviso lleva una frase, y ahí manda la legibilidad. Entran ' +
      'nueve pares al contrato —la frase, el botón «Deshacer» y el aspa sobre cada fondo—, ' +
      'que hasta ahora no medía nadie.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.10.3', fecha: '2026-08-09',
    que: 'negro_1000 autorizado y las funciones de color permitidas SOLO en sombras',
    porque:
      'El sistema incumplia su propia regla: el candado de lint prohibe rgb() y hsl(), y las ' +
      'sombras del catalogo eran rgba(0,0,0,.16) con un negro que ademas no estaba en la rampa. ' +
      'Prohibirlas del todo obligaba a esa contradiccion, porque una sombra no es color de ' +
      'superficie: no lleva texto encima y ningun criterio de WCAG la mide. El usuario autorizo ' +
      'las dos cosas. Al relajarlo se cerro un agujero mayor: el candado de color solo miraba ' +
      'HEXADECIMALES, asi que un background: rgb(59,130,246) se le escapaba entero, y el de lint ' +
      'no lo veia porque solo lee JS y TS. Ahora las funciones de color se resuelven a hexadecimal ' +
      'y se comprueban contra las familias. El blanco NO se anadio: ya existia como gris_0, y ' +
      'duplicarlo seria el mismo valor con dos nombres.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.10.2', fecha: '2026-08-09',
    que: 'Los tres hexadecimales de marca que vivían solo en prosa reciben nombre',
    porque:
      'El barrido del repositorio los sacó a la luz: `#004AAD` —el azul institucional ' +
      'del que deriva la rampa `azul`— estaba citado en cuatro documentos y un comentario ' +
      'sin escalón, y `#EC2027` y `#1D1D1B` —los dos del lockup— vivían en prosa de cinco. ' +
      'Nada impedía sacarlos del PNG y escribirlos a mano: lo que no tiene nombre no se ' +
      'puede vigilar. Entran en la familia `marca`, que es CONOCIDA y NO autorizada, así ' +
      'que quedan bajo el candado sin ganar permiso. Sustituirlos por el color autorizado ' +
      'más cercano habría borrado el hecho que documentan: el defecto §8.5 es justamente ' +
      'que el rojo del lockup NO coincide con el del escudo.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.10.1', fecha: '2026-08-09',
    que: 'El interruptor apagado deja de pedir prestada la paleta de error',
    porque:
      'Usaba `error-*` para pintarse: rojo correcto, significado equivocado. Un chip ' +
      '«Deuda» avisa de un problema; un interruptor en «no» es una elección del ' +
      'usuario. Compartir token ataba dos cosas que no tienen por qué moverse juntas. ' +
      'Separarlos permitió además atender la petición de un rojo más vivo donde sí ' +
      'cabe: el RELLENO sube de `alerta_50` a `alerta_100`. El CONTORNO se queda en ' +
      '`alerta_500` porque es límite de control (SC 1.4.11, 3:1) y el `#FF4C37` pedido ' +
      'mide 2,88:1 sobre `fondo-encabezado` —no entra, y `alerta_400` tampoco con 2,90:1—. ' +
      'El contorno pasa a medirse contra los TRES fondos donde aparece, no solo la tarjeta.',
    tokens: { alta: ['apagado-fondo', 'apagado-borde', 'apagado-bolita'], baja: [] },
    rompe: [],
  },
  {
    v: '1.10.0', fecha: '2026-08-09',
    que: 'Seis rampas nuevas, y el token declara el escalón en vez del hexadecimal',
    porque:
      'Solo existían las cuatro rampas de la MARCA, y el resto del sistema elegía ' +
      'valores sueltos verificados uno a uno: 29 de 53 salían de rampa en claro y ' +
      '11 de 53 en oscuro. Funcionaba, pero no era derivable, y por eso pedir un ' +
      'rojo para el interruptor no tenía respuesta: la única fuente era una ' +
      'primitiva prohibida o un token de marca prohibido. Ahora son 49 de 53 en los ' +
      'DOS modos. Las seis rampas se construyeron hacia atrás alrededor de los ' +
      'valores ya verificados, así que ningún color cambió.',
    tokens: { alta: [], baja: [] },
    rompe: [
      '`semanticos` declara el ESCALÓN —`ambar_900`— en vez del hexadecimal, y ' +
        '`origen` se deriva en vez de escribirse. Quien lea `./fuente` en crudo verá ' +
        'referencias en lugar de valores; los valores resueltos siguen igual en ' +
        '`./lock`, en `tokens.css` y en el preset, que es lo que consume un proyecto',
    ],
  },
  {
    v: '1.9.0', fecha: '2026-08-08',
    que: 'Los componentes se entregan, y el candado de lint por fin funciona',
    porque:
      'Control Administrativos V2.0 adoptó la v1.7.0 en una aplicación real y midió ' +
      'el coste: construyeron 3.983 líneas para consumir 1.464. Ahora se entregan ' +
      'componentes.css con 627 reglas de 20 elementos y comportamiento.md con el ' +
      'contrato de comportamiento. Además reportaron que el candado de ESLint no ' +
      'funcionaba tal como se distribuía: duplicaba las barras invertidas al ' +
      'incrustar el patrón en el selector, y siete de los ocho patrones cambiaban de ' +
      'significado mientras el octavo hacía reventar a ESLint. Fallaba en silencio ' +
      'desde la v1.1.0. Nueve iconos más, que el catálogo usaba y el módulo no publicaba.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.8.0', fecha: '2026-08-08',
    que: 'El origen de cada token se verifica en vez de documentarse',
    porque:
      'Una auditoría demostró, ejecutándolo, que un token podía declarar `origen` ' +
      'apuntando a una familia de color inexistente y todo el sistema salía en verde. ' +
      '`origen` pasa de cadena a { claro, oscuro } y el generador comprueba que la ' +
      'primitiva exista Y que su valor coincida. `texto-invertido` entra en el contrato: ' +
      'era el único token cuyo contraste no se verificaba nunca.',
    tokens: { alta: [], baja: [] },
    rompe: ['`origen` cambia de cadena a objeto en `paleta.lock.json` y en `./fuente`'],
  },
  {
    v: '1.7.0', fecha: '2026-08-08',
    que: 'Identidad, iconografía con regla, séptimo estado y densidad',
    porque:
      'Cuatro requerimientos del proyecto Control de Asistencia. La paleta de identidad ' +
      'es nueva porque no se podía reutilizar la de estado: un avatar rojo diría que esa ' +
      'persona tiene un problema.',
    tokens: { alta: ['identidad-1', 'identidad-2', 'identidad-3', 'identidad-4', 'identidad-texto'], baja: [] },
    rompe: [],
  },
  {
    v: '1.6.0', fecha: '2026-08-07',
    que: 'Capas del marco de aplicación',
    porque: 'El marco es una superficie oscura y encima había que apilar niveles sin perder contraste.',
    tokens: { alta: ['marco-nivel-1', 'marco-nivel-2', 'marco-borde', 'marco-texto-tenue'], baja: [] },
    rompe: [],
  },
  {
    v: '1.5.0', fecha: '2026-08-07',
    que: 'La cebra existe en modo oscuro',
    porque: '`fondo-fila-alt` valía lo mismo que `fondo-tarjeta` en oscuro: 1:1. No había banda cebra.',
    tokens: { alta: [], baja: [] },
    rompe: [],
  },
  {
    v: '1.4.0', fecha: '2026-08-07',
    que: 'Botones tonales: relleno más borde',
    porque: 'El borde es quien identifica el control; el relleno solo acompaña y no alcanza 3:1 a propósito.',
    tokens: { alta: ['accion-2-fondo', 'neutra-fondo', 'neutra-texto'], baja: [] },
    rompe: [],
  },
  {
    v: '1.3.0', fecha: '2026-08-07',
    que: 'Botón destructivo',
    porque: 'Eliminar y anular no pueden compartir color con la acción principal.',
    tokens: { alta: ['destructiva', 'destructiva-hover', 'destructiva-texto'], baja: [] },
    rompe: [],
  },
  {
    v: '1.2.0', fecha: '2026-08-07',
    que: 'Cascarón navegable con los dos modos',
    porque: 'Primer catálogo consultable, con conmutador de tema.',
    tokens: { alta: [], baja: [] },
    rompe: [
      'El objeto `marca` pasó de `{ valor }` a `{ claro, oscuro }`. **La clave `valor` se eliminó**: quien la leyera obtiene `undefined` sin error de compilación',
      'El archivo entregado `sistema/tokens/tokens-light.css` pasó a llamarse `tokens.css`. Ruta pública retirada sin aviso',
    ],
  },
  {
    v: '1.1.0', fecha: '2026-08-07',
    que: 'Motor de tokens y candado de contraste',
    porque:
      'Primera versión del código. Corrige dos valores de MMI-DS v1.0.0 que no cumplían: ' +
      '`borde-campo` a 1,70:1 y `texto-pista` a 3,49:1. Ver `correcciones`.',
    tokens: { alta: ['38 tokens iniciales'], baja: [] },
    rompe: [],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PRIMITIVAS — escalas completas. PROHIBIDO usarlas en un componente (§2.5.1).
// Existen para que los semánticos tengan de dónde elegir.
// ─────────────────────────────────────────────────────────────────────────────

export const primitivas = {
  // Azul — derivado de #004AAD con corrección de matiz.
  // Sin la corrección los tonos claros derivan a violeta.
  azul: {
    50: '#E9F5FF', 100: '#CFE8FF', 200: '#A0D0FF', 300: '#6CB2FF', 400: '#3A92F4',
    500: '#1A79E1', 600: '#0063CB', 700: '#004EB2', 800: '#003B91', 900: '#002A6F',
  },
  // Rojo — derivado de #E30613, el rojo real del escudo (medido en el archivo).
  rojo: {
    50: '#FFECE5', 100: '#FFD5C6', 200: '#FFAD95', 300: '#FF7D62', 400: '#FF4C37',
    500: '#EE1F1B', 600: '#D40006', 700: '#B40000', 800: '#930000', 900: '#700000',
  },
  // Oro — derivado de #DEBD68 (mediana del degradado del escudo).
  // En interfaz siempre plano: el degradado metálico no se reproduce.
  oro: {
    50: '#F9F3E7', 100: '#F1E4CA', 200: '#DFCA9C', 300: '#C6AB6B', 400: '#AA8E41',
    500: '#917724', 600: '#7B630D', 700: '#655000', 800: '#4F3E00', 900: '#3B2D00',
  },
  // ── v1.10.0 · LAS RAMPAS QUE FALTABAN ─────────────────────────────────────
  // Hasta aquí solo existían las cuatro de la MARCA —azul, rojo y oro del
  // escudo, más el gris cálido derivado del oro—, y el resto del sistema
  // elegía valores sueltos que se verificaban uno a uno. Funcionaba, con 0
  // fallos, pero NO ERA DERIVABLE: cuando hacía falta un tono nuevo no había
  // de dónde sacarlo, y la única fuente era una primitiva prohibida (§2.5.1) o
  // un token de marca prohibido en interfaz (§2.3).
  //
  // Las seis se construyeron HACIA ATRÁS, alrededor de los valores que ya
  // estaban verificados: ninguno cambia de valor, solo queda colocado en su
  // escalón. Por eso esto no obliga a re-verificar nada.

  // Verde. NO está en la marca: existe porque «éxito» lo necesita.
  // Anclas claras 50·700·900 y oscuras 200·500·950 — los dos modos en la
  // MISMA familia, que es lo que faltaba.
  verde: {
    50: '#E3F4E1', 100: '#D3EDCF', 200: '#B3DCAE', 300: '#96CC92',
    400: '#78BB78', 500: '#5FA862', 600: '#46974A', 700: '#338136',
    800: '#226B27', 900: '#14521A', 950: '#233521',
  },
  // Ámbar de advertencia y de foco. Distinto del oro de marca —tono 31-40
  // frente a 46-48—: comparten familia, no papel.
  ambar: {
    50: '#FFEBD6', 100: '#FEDFBF', 200: '#FBC894', 300: '#F0C060',
    400: '#DFA54B', 500: '#C88A3C', 600: '#BE7A14', 700: '#A46300',
    800: '#884E00', 900: '#6B3B00', 950: '#402C16',
  },
  // Índigo del marco de aplicación. No es el azul de acción: aquel dice «pulsa
  // aquí» y este es una superficie grande de navegación.
  // Anclas: 200 texto-tenue · 500 borde · 600 nivel-2 · 700 nivel-1 · 800 fondo · 900 item-activo.
  indigo: {
    50: '#F8F9FC', 100: '#E5E8F2', 200: '#B9C2DC', 300: '#8D9BC6', 400: '#6174B0',
    500: '#45558A', 600: '#41507F', 700: '#39497A', 800: '#2C3D71', 900: '#1D3163',
  },
  // Rojo de alerta. Misma familia que el rojo de marca, distinto papel: este
  // está afinado para leerse sobre fondo teñido, no para el escudo.
  alerta: {
    50: '#FFE6DF', 100: '#FFB8A9', 200: '#F99B8C', 300: '#EF8072',
    400: '#E2665C', 500: '#D63231', 600: '#C32123', 700: '#AA181D',
    800: '#8F1017', 900: '#4D241F', 950: '#33231F',
  },
  // Azul de información. Mismo caso que el rojo: el de marca es de acción.
  informacion: {
    50: '#E9EEFF', 100: '#BFD0FF', 200: '#9FBAF9', 300: '#84A7EE',
    400: '#6D97DE', 500: '#2F71CE', 600: '#1C63BC', 700: '#0D55A5',
    800: '#02468A', 900: '#273048', 950: '#303030',
  },
  // Negro cálido — LOS NEUTROS DEL MODO OSCURO. Es la familia que faltaba, y
  // la razón de que el modo oscuro fuera una lista de excepciones en vez de un
  // sistema: sus 13 valores estaban sueltos, uno a uno.
  //
  // Lleva cuatro escalones de más —650, 750, 850 y 950— y no es capricho.
  // Entre el 26 % y el 11 % de luz viven OCHO superficies que tienen que
  // distinguirse entre sí: la cebra necesita 1,06:1 contra la tarjeta, y esa
  // diferencia no cabe entre dos escalones de década. En el extremo oscuro el
  // contraste se comprime, y una escala que lo ignore obliga a inventar valores
  // fuera de ella —que es justo lo que pasaba—.
  //
  // Salvo el 400, TODOS los escalones son valores que el sistema ya usaba y
  // tenía verificados. La rampa no inventó ninguno: los ordenó.
  negro: {
    50: '#EFEEEB', 100: '#C3C1BD', 200: '#989692', 300: '#8A8681', 400: '#6E6B67',
    500: '#575451', 600: '#44423F', 650: '#3A3835', 700: '#363532',
    750: '#2C2B29', 800: '#2A2927', 850: '#242422', 900: '#20201E', 950: '#1E1D1C', 1000: '#000000',
  },

  // Gris cálido — matiz del oro, croma mínimo. No es neutro: el azul frío sobre
  // gris cálido es lo que evita la interfaz administrativa genérica.
  gris: {
    0: '#FFFFFF', 50: '#F8F8F6', 100: '#F0EFEE', 200: '#E0DFDE', 300: '#C8C6C4',
    400: '#A7A6A3', 500: '#8B8985', 600: '#6A6864', 700: '#5C5955', 800: '#474440', 900: '#2C2A25',
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// SEMÁNTICOS — lo único que un componente consume.
// `origen` documenta de qué primitiva sale, o 'directo' si es un valor propio.
// ─────────────────────────────────────────────────────────────────────────────

const declarados = {
  // ── Superficies ──────────────────────────────────────────────────────────
  'fondo-pagina':      { claro: 'gris_50', oscuro: 'negro_950',  uso: 'Fondo detrás de las tarjetas' },
  'fondo-tarjeta':     { claro: 'gris_0', oscuro: 'negro_850',   uso: 'Tarjeta, panel, cuerpo de tabla, modal' },
  'fondo-encabezado':  { claro: 'gris_100', oscuro: 'negro_750', uso: 'Encabezado de tabla' },
  // v1.5.0 — En oscuro valía #242422, idéntico a `fondo-tarjeta`: 1:1. No había
  // cebra en modo oscuro. Ahora da 1,06 contra la tarjeta, la misma sutileza
  // que la cebra en claro, y 1,18 contra el hover.
  'fondo-fila-alt':    { claro: 'gris_50', oscuro: 'negro_800', uso: 'Fila alterna de la banda cebra' },
  // v1.5.0 — Se probó reforzarlo a azul-100 #CFE8FF porque sobre la fila
  // alterna solo daba 1,04:1. El candado lo rechazó: `texto-secundario` caía a
  // 4,40:1. El valor más fuerte que aún cumple es #D4EAFF, y da 1,16 sobre la
  // alterna — perceptualmente casi lo mismo que 1,04.
  //
  // Conclusión: la cebra y el resaltado compiten en el mismo canal, la
  // luminancia del fondo, y ahí no hay margen. El resaltado se resuelve con un
  // FILETE de 3px en `accion`, igual que el chip y la tarjeta de persona: un
  // signo estructural es inequívoco sobre cualquier fondo y no cuesta contraste.
  // El valor se queda en azul-50, que da 5,02:1 con `texto-secundario`.
  'fondo-fila-hover':  { claro: 'azul_50', oscuro: 'negro_700', uso: 'Fila bajo el cursor y fila seleccionada. Acompañado de filete `accion` de 3px' },

  // ── Texto ────────────────────────────────────────────────────────────────
  'texto-principal':   { claro: 'gris_900', oscuro: 'negro_50', uso: 'Contenido, títulos, celdas de tabla' },
  'texto-secundario':  { claro: 'gris_600', oscuro: 'negro_100', uso: 'Datos de apoyo, columnas no primarias' },
  // v1.1.0 — corregido SOLO en claro. En oscuro el #989692 del documento cumple
  // (5,26:1 sobre tarjeta), así que la jerarquía del placeholder SÍ es
  // expresable en oscuro y no en claro: el fondo oscuro deja más recorrido.
  'texto-pista':       { claro: 'gris_600', oscuro: 'negro_200', uso: 'Solo placeholder y ayuda. Nunca contenido real' },
  'texto-invertido':   { claro: 'gris_0', oscuro: 'negro_900',   uso: 'Sobre acción. NUNCA sobre el marco: ahí va marco-texto' },

  // ── Bordes ───────────────────────────────────────────────────────────────
  'borde':             { claro: 'gris_200', oscuro: 'negro_600', uso: 'Divisor de filas, contorno de tarjeta' },
  'borde-fuerte':      { claro: 'gris_300', oscuro: 'negro_500', uso: 'Hover de contorno, separadores con peso' },
  // v1.1.0 — corregido en claro. v1.2.0 — corregido también en oscuro.
  'borde-campo':       { claro: 'gris_500', oscuro: 'negro_300', uso: 'Contorno de input, select, textarea' },
  // SPEC 03 · Borde y letra del `CuadroEstado` sin estado. No tiene relleno propio:
  // se ve sobre lo que haya debajo, así que se mide contra los cinco fondos.
  // `negro_200` se descartó en oscuro: no llega a 4,5:1 sobre `fondo-fila-hover`.
  'sin-estado':        { claro: 'gris_700', oscuro: 'negro_100', uso: 'Borde y letra del cuadro sin estado' },

  // ── Acción ───────────────────────────────────────────────────────────────
  // En oscuro la acción SE INVIERTE: azul claro con texto oscuro. Ningún azul
  // oscuro alcanza 4,5:1 sobre superficie oscura (§2.4).
  'accion':            { claro: 'azul_600', oscuro: 'azul_300', uso: 'Botón principal. UNO por pantalla' },
  'accion-hover':      { claro: 'azul_700', oscuro: 'azul_200', uso: 'Hover del botón principal' },
  'accion-activa':     { claro: 'azul_800', oscuro: 'azul_100', uso: 'Estado presionado' },
  'accion-texto':      { claro: 'gris_0', oscuro: 'negro_900',   uso: 'Texto dentro del botón principal' },
  'accion-deshabilitada': { claro: 'gris_300', oscuro: 'negro_600', uso: 'Sin permiso o sin datos válidos' },
  'accion-texto-desh': { claro: 'gris_500', oscuro: 'negro_200', uso: 'Texto del botón deshabilitado' },
  'accion-2':          { claro: 'oro_700', oscuro: 'oro_200',  uso: 'Acción secundaria: borde y texto, sin relleno' },
  'enlace':            { claro: 'azul_600', oscuro: 'azul_300', uso: 'Enlaces y acciones de fila tipo «Editar»' },

  // v1.3.0 — El sistema no tenía botón destructivo. «Eliminar» no puede ir en
  // `accion` azul: el azul no significa peligro. Se elige rojo-600 y no
  // `error-acento` (#D63231) porque este último da 4,81:1 con blanco, que pasa
  // pero sin margen. rojo-600 da 5,52:1 y sale de la rampa primitiva.
  // En oscuro se invierte igual que la acción principal (§2.4).
  // v1.4.0 — Secundaria y neutra pasan a TONAL: relleno suave + borde.
  // Ningún relleno tonal alcanza 3:1 contra la tarjeta (oro-100 da 1,25:1),
  // así que el relleno NO puede ser lo que identifica el control. Por eso el
  // borde se conserva: es él quien cumple SC 1.4.11. Relleno y borde, no uno
  // de los dos.
  'accion-2-fondo':     { claro: 'oro_100', oscuro: 'oro_800',  uso: 'Relleno de la acción secundaria. El borde sigue siendo obligatorio' },
  'neutra-fondo':       { claro: 'gris_100', oscuro: 'negro_650', uso: 'Relleno de la acción neutra. El borde sigue siendo obligatorio' },
  'neutra-texto':       { claro: 'gris_900', oscuro: 'negro_50', uso: 'Texto de la acción neutra' },

  'destructiva':        { claro: 'rojo_600', oscuro: 'rojo_300', uso: 'Botón de acción irreversible: Eliminar, Anular' },
  'destructiva-hover':  { claro: 'rojo_700', oscuro: 'rojo_200', uso: 'Hover del botón destructivo' },
  'destructiva-texto':  { claro: 'gris_0', oscuro: 'negro_900',   uso: 'Texto dentro del botón destructivo' },

  // ── Marco de aplicación ──────────────────────────────────────────────────
  // #2C3D71 se eligió por intensidad medida: separa navegación de contenido
  // sin borde y sin dominar la pantalla.
  //
  // EN OSCURO EL AZUL SE VA, y pasa a la familia `negro`. Hasta la v1.17.0 se
  // conservaba idéntico al claro «porque se distingue por matiz». Eso era
  // verdad y aun así estaba mal:
  //
  //   · un azul saturado sobre una página casi negra NO LEE COMO MODO OSCURO.
  //     Es la decisión del usuario y es la correcta: en oscuro las superficies
  //     van a neutro.
  //   · y la separación tampoco la daba el matiz. Medido: el marco quedaba a
  //     1,49:1 de la tarjeta. Se probaron los DIEZ escalones de indigo y los
  //     CATORCE de negro, y ninguno separa: la página en oscuro es #1E1D1C, y
  //     cualquier marco lo bastante oscuro para leer como modo oscuro queda a
  //     menos de 1,6:1 de ella.
  //
  // Lo que separa es la ELEVACIÓN —`--sombra-marco` con su filete, v1.16.0—, no
  // el color. Una vez aceptado eso, el color queda libre para ser lo que debe
  // ser: neutro.
  //
  // EL ACENTO DORADO SE QUEDA. Es lo único que sigue diciendo de quién es el
  // producto cuando el azul se va; sin él, el marco es un gris cualquiera. Da
  // entre 7,6 y 9:1 sobre los cuatro neutros.
  //
  // Y `marco-texto-tenue` sube de `indigo_200` a `negro_100`: en los neutros
  // más claros caía a 3,39:1 y era el único par que impedía el cambio.
  'marco-fondo':       { claro: 'indigo_800', oscuro: 'negro_700',  uso: 'Barra de navegación. ÚNICO azul en superficie grande' },
  'marco-texto':       { claro: 'gris_0', oscuro: 'gris_0',   uso: 'Nombre del colegio e ítems de navegación' },
  'marco-acento':      { claro: 'oro_200', oscuro: 'oro_200',  uso: 'Ítem activo: texto y filete inferior. También avatar' },
  'marco-item-activo': { claro: 'indigo_900', oscuro: 'negro_800',  uso: 'Fondo del ítem activo en desplegable' },

  // v1.6.0 — Cierra el hueco P-11. El marco es una superficie oscura y encima
  // vivían tres cosas sin token: los niveles de anidamiento del menú, el
  // separador y el texto atenuado. Hasta ahora se resolvían con blanco y alfa.
  //
  // El TECHO lo pone el acento dorado, no el texto blanco: aclarando el marco
  // hacia blanco, `marco-acento` cae por debajo de 4,5:1 pasado el 10 %.
  // Por eso hay sitio para exactamente dos niveles y no para tres.
  'marco-nivel-1':     { claro: 'indigo_700', oscuro: 'negro_600', uso: 'Fondo de las subopciones de primer nivel del menú' },
  'marco-nivel-2':     { claro: 'indigo_600', oscuro: 'negro_500', uso: 'Fondo de las subopciones de segundo nivel. No hay tercero: el acento dejaría de cumplir' },
  'marco-borde':       { claro: 'indigo_500', oscuro: 'negro_500', uso: 'Separador dentro del marco' },
  'marco-texto-tenue': { claro: 'indigo_200', oscuro: 'negro_100', uso: 'Correo del usuario y textos de apoyo dentro del marco' },

  // ── Foco ─────────────────────────────────────────────────────────────────
  // Son dos tokens y no uno por una razón medida: el ámbar oscuro no alcanza
  // 3:1 sobre el marco, y el ámbar claro no lo alcanza sobre blanco.
  // En oscuro el ámbar oscuro desaparece: `foco` se aclara a #F0C060 (§2.4).
  'foco':              { claro: 'ambar_600', oscuro: 'ambar_300',  uso: 'Anillo sobre superficies de contenido' },
  'foco-en-marco':     { claro: 'ambar_300', oscuro: 'ambar_300',  uso: 'Anillo dentro del marco de navegación' },

  // ── Estados — siempre en pares fondo/texto (§2.5.2) ──────────────────────
  'exito-fondo':  { claro: 'verde_50', oscuro: 'verde_950', uso: 'Chip «Activo», confirmación' },
  'exito-texto':  { claro: 'verde_900', oscuro: 'verde_200', uso: 'Texto sobre exito-fondo' },
  'exito-acento': { claro: 'verde_700', oscuro: 'verde_500', uso: 'Solo filete del borde. Adorno' },
  'aviso-fondo':  { claro: 'ambar_50', oscuro: 'ambar_950', uso: 'Chip «Parcial», advertencia recuperable' },
  'aviso-texto':  { claro: 'ambar_900', oscuro: 'ambar_200', uso: 'Texto sobre aviso-fondo' },
  'aviso-acento': { claro: 'ambar_700', oscuro: 'ambar_500', uso: 'Solo filete del borde. Adorno' },
  'error-fondo':  { claro: 'alerta_50', oscuro: 'alerta_900', uso: 'Chip «Deuda», validación fallida' },
  'error-texto':  { claro: 'alerta_800', oscuro: 'alerta_100', uso: 'Texto sobre error-fondo' },
  'error-acento': { claro: 'alerta_500', oscuro: 'alerta_400', uso: 'Solo filete del borde. Adorno' },
  'info-fondo':   { claro: 'informacion_50', oscuro: 'informacion_900', uso: 'Aviso neutro, ayuda contextual' },
  'info-texto':   { claro: 'informacion_800', oscuro: 'informacion_100', uso: 'Texto sobre info-fondo' },
  'info-acento':  { claro: 'informacion_500', oscuro: 'informacion_400', uso: 'Solo filete del borde. Adorno' },

  // ── Interruptor apagado · v1.10.1 ─────────────────────────────────────────
  //
  // Antes el interruptor apagado pedía prestados `error-*`. Rojo, sí, pero con
  // el significado equivocado: «apagado» es un estado que el usuario eligió, no
  // un fallo. Un chip «Deuda» y un interruptor en «no» no son la misma cosa y no
  // deben compartir token, porque el día que la deuda cambie de rojo el
  // interruptor cambiará con ella sin que nadie lo haya decidido.
  //
  // Separarlos permite además subir el rojo del RELLENO, que es donde cabe:
  //
  //   · el CONTORNO es límite de control → SC 1.4.11, mínimo 3:1. Ahí `#FF4C37`
  //     no entra: mide 2,88:1 sobre `fondo-encabezado`. `alerta_500` es el rojo
  //     más vivo que pasa (4,19:1 en el peor fondo claro).
  //   · el RELLENO no delimita nada → es informativo, sin umbral propio. Sube de
  //     `alerta_50` a `alerta_100` y el apagado se lee rojo de un vistazo.
  //
  // Lo único que el relleno sí condiciona es la bolita que va encima, y ese par
  // está en el contrato: 5,62:1 claro · 7,98:1 oscuro.
  // v1.10.5 — pasa a la familia `rojo`, que es el rojo pedido para el apagado.
  // Los tres escalones salen de la MISMA rampa: mezclar `rojo` de relleno con
  // `alerta` de contorno habría sido un interruptor de dos familias.
  //
  // El relleno es `rojo_300` tal cual se pidió. Lo que NO puede ser `rojo_300`
  // es el contorno: mide 2,18:1 sobre `fondo-encabezado` y SC 1.4.11 exige 3:1
  // para el límite de un control. Sube a `rojo_500`, que da 3,77:1 en el peor
  // de los tres fondos y sigue siendo el mismo rojo.
  //
  // Y la bolita tuvo que bajar: sobre `rojo_300`, el `alerta_800` de antes daba
  // 3,70:1 —por debajo del 4,5:1 de texto— y el blanco 2,51:1. `rojo_900` da
  // 4,95:1. Subir el brillo del relleno OBLIGA a oscurecer lo que va encima:
  // no son tres decisiones sueltas, es una sola.
  'apagado-fondo':  { claro: 'rojo_300', oscuro: 'rojo_900', uso: 'Vía del interruptor en «no»' },
  'apagado-borde':  { claro: 'rojo_500', oscuro: 'rojo_300', uso: 'Contorno del interruptor en «no». Límite de control' },
  'apagado-bolita': { claro: 'rojo_900', oscuro: 'rojo_100', uso: 'Bolita sobre apagado-fondo' },

  // ── IDENTIDAD · v1.7.0 ────────────────────────────────────────────────────
  // Colores decorativos. Existen porque NO se puede reutilizar la paleta de
  // estado: un avatar rojo diría que esa persona tiene un problema sin que
  // nadie lo haya dicho. Estos no significan NADA.
  //
  // QUÉ PUEDEN HACER, corregido en v1.63.0 (R88). Hasta aquí decía «nunca
  // informan, agrupan ni filtran», escrito pensando solo en el avatar, y
  // Control Administrativos trajo el caso que lo desbordaba: colorear cada
  // bloque del horario por SEDE, para que un profesor repartido entre tres
  // locales se lea de un vistazo. Eso es agrupar, y el argumento es bueno.
  //
  //   · AGRUPAR, SÍ — una sede, un turno, un responsable.
  //   · INFORMAR, NO — el color no puede ser el único medio (SC 1.4.1). Lo
  //     agrupado va TAMBIÉN en texto dentro de la pieza, y una leyenda dice
  //     qué es cada color. Sin las dos cosas, no se usa.
  //   · FILTRAR, NO — no son un valor: no se ordena ni se criba por ellos.
  //
  // La condición no es burocracia. Cuatro colores sin leyenda son cuatro
  // adornos, y quien no distinga dos de ellos —o no vea color— se queda sin
  // el dato. Está como regla obligatoria en el contrato, con prueba detrás.
  //
  // Son cuatro y no seis porque cuatro es lo que la paleta de estado deja
  // libre. Medido en tono: estado ocupa rojo (0°/358°), ámbar (36°/48°), verde
  // (122°) y azul (211°/215°/225°). Cada identidad queda a 30° o más del tono
  // de estado más cercano, salvo pizarra, que va al 17 % de saturación y por
  // eso se lee como ausencia de color y no como uno.
  //
  // Mismo valor en los dos modos, como el marco: es un disco relleno con texto
  // blanco encima, y cambiarlo por tema no aporta nada.
  'identidad-1':     { claro: 'identidad_1', oscuro: 'identidad_1', uso: 'Decorativo: avatar, y agrupar con leyenda. Verde azulado, tono 173°' },
  'identidad-2':     { claro: 'identidad_2', oscuro: 'identidad_2', uso: 'Decorativo: avatar, y agrupar con leyenda. Violeta, tono 267°' },
  'identidad-3':     { claro: 'identidad_3', oscuro: 'identidad_3', uso: 'Decorativo: avatar, y agrupar con leyenda. Magenta, tono 328°' },
  'identidad-4':     { claro: 'identidad_4', oscuro: 'identidad_4', uso: 'Decorativo: avatar, y agrupar con leyenda. Pizarra, saturación 17 %' },
  // Blanco en los DOS modos. texto-invertido no sirve: en oscuro vale #20201E
  // y las iniciales quedarían oscuras sobre un disco oscuro.
  'identidad-texto': { claro: 'gris_0', oscuro: 'gris_0',  uso: 'Texto sobre un color de identidad pleno — hoy, las iniciales del avatar' },

  // ── SPEC 07 · Piezas del tablero (R169) ──────────────────────────────────
  // Panel del `GraficoTendencia`. CAMBIA con el tema: en claro un indigo muy
  // suave con la linea en indigo oscuro; en oscuro el indigo hondo con la linea
  // de oro. Todo apunta a rampas YA autorizadas; ningun primitivo nuevo.
  'grafico-fondo':          { claro: 'indigo_100', oscuro: 'indigo_900', uso: 'Fondo del panel del grafico de tendencia' },
  'grafico-texto':          { claro: 'gris_900',   oscuro: 'gris_0',     uso: 'Titulo, valor grande y valores sobre los puntos del grafico' },
  'grafico-texto-tenue':    { claro: 'gris_700',   oscuro: 'indigo_200', uso: 'Rotulos del eje, unidad y resumen de la tabla desplegable del grafico' },
  'grafico-linea':          { claro: 'indigo_800', oscuro: 'oro_200',    uso: 'Trazo de la tendencia y contorno de sus puntos' },
  'grafico-rejilla':        { claro: 'indigo_200', oscuro: 'indigo_700', uso: 'Cuadricula y contorno del panel del grafico. Adorno' },
  'grafico-base':           { claro: 'indigo_300', oscuro: 'indigo_500', uso: 'Linea base (cero) del grafico. Adorno' },
  'grafico-ref':            { claro: 'gris_700',   oscuro: 'gris_0',     uso: 'Linea punteada de referencia del grafico' },
  'grafico-guia':           { claro: 'gris_700',   oscuro: 'gris_0',     uso: 'Guia vertical y anillo del punto activo del grafico' },
  'grafico-halo':           { claro: 'oro_400',    oscuro: 'oro_200',    uso: 'Halo del punto 0 del grafico (translucido)' },
  'grafico-punto0':         { claro: 'gris_0',     oscuro: 'gris_0',     uso: 'Relleno del punto 0 del grafico' },
  'grafico-ventana-fondo':  { claro: 'indigo_900', oscuro: 'gris_0',     uso: 'Fondo de la ventana que sale al pasar por un punto' },
  'grafico-ventana-texto':  { claro: 'gris_0',     oscuro: 'gris_900',   uso: 'Texto de la ventana del grafico' },
  // Claro: ambar_600 (el `foco` general) daba 2,86:1 sobre indigo_100; ambar_700 llega.
  'grafico-foco':           { claro: 'ambar_700',  oscuro: 'ambar_300',  uso: 'Anillo de foco dentro del panel del grafico' },
  // Barra proporcional del `ListaRanking`.
  'barra-relleno':          { claro: 'indigo_500', oscuro: 'indigo_300', uso: 'Relleno de la barra proporcional del ranking' },
  'barra-pista':            { claro: 'gris_200',   oscuro: 'negro_600',  uso: 'Pista de la barra proporcional del ranking' },
  // Escala del `MapaCalor`: cinco pasos de UN tono. El texto de la celda cambia
  // en el paso 4: 1-3 llevan `texto-principal`, 4-5 `texto-invertido`.
  'mapa-1':                 { claro: 'indigo_100', oscuro: 'indigo_900', uso: 'Mapa de calor, paso 1 (el mas bajo). Texto: texto-principal' },
  'mapa-2':                 { claro: 'indigo_200', oscuro: 'indigo_700', uso: 'Mapa de calor, paso 2. Texto: texto-principal' },
  'mapa-3':                 { claro: 'indigo_300', oscuro: 'indigo_500', uso: 'Mapa de calor, paso 3. Texto: texto-principal' },
  'mapa-4':                 { claro: 'indigo_500', oscuro: 'indigo_300', uso: 'Mapa de calor, paso 4. Texto: texto-invertido' },
  'mapa-5':                 { claro: 'indigo_800', oscuro: 'indigo_200', uso: 'Mapa de calor, paso 5 (el mas alto). Texto: texto-invertido' },
};

// ─────────────────────────────────────────────────────────────────────────────
// RESOLUTOR
//
// Un token declara el ESCALON —`ambar_900`— y aqui se convierte en su valor.
// Antes declaraba el hexadecimal y ademas un `origen` que decia de donde
// salia: dos datos para lo mismo, y el segundo podia mentir.
//
// Cambiar un token de ambar_800 a ambar_900 es ahora editar UNA PALABRA. Antes
// habia que copiar el hexadecimal a mano y confiar en no equivocarse.
//
// YA NO se admite el valor literal. Hasta la v1.10.1 se dejaba pasar «para lo
// que no esta en ninguna rampa», y ese hueco dejaba ocho hexadecimales sueltos:
// los cuatro de marca y los cuatro de identidad. Un hueco con buena excusa
// sigue siendo un hueco, y el candado no puede proteger lo que no pasa por el.
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// FAMILIAS CATEGORICAS
//
// Una RAMPA es un tono a muchas claridades: `ambar_50 … ambar_950`. Sirve para
// elegir contraste. Estas dos familias NO son eso, y forzarlas a rampa habria
// sido mentir sobre lo que son:
//
//   · `marca`      son medidas del escudo impreso. No se derivan de nada
//                  nuestro: se copian del original. Cada una es un tono
//                  distinto, no un escalon de otro.
//   · `identidad`  son colores CATEGORICOS. El avatar necesita tonos que se
//                  distingan ENTRE SI, todos a la misma claridad para que el
//                  mismo blanco funcione encima. Eso es una paleta categorica,
//                  no una secuencial, y por eso el paso es un indice sin
//                  significado —el 3 no es «mas» que el 2—.
//
// El escalon se escribe igual —`familia_paso`— para que haya UNA sola forma de
// nombrar un color en todo el sistema. Lo que cambia es que el paso puede ser
// palabra: `marca_rojo`, `identidad_3`.
// ─────────────────────────────────────────────────────────────────────────────

export const categoricas = {
  marca: {
    rojo:          '#E30613', // el del escudo
    rojo_claro:    '#FF4C37', // titular sobre pagina oscura
    rojo_panel:    '#930000', // panel de marca en oscuro
    oro:           '#DEBD68',
    amarillo:      '#FDF200',
    celeste:       '#01ADED',

    // El azul institucional del que sale la rampa `azul`, con correccion de
    // matiz. Estaba citado en cuatro documentos y en un comentario, y no tenia
    // nombre: era el hexadecimal mas repetido del repositorio sin escalon.
    azul:          '#004AAD',

    // LOS DOS DEL LOCKUP — el defecto de identidad §8.5, ahora con nombre.
    //
    // El escudo usa `marca_rojo` y el lockup usa OTRO rojo. Son dos rojos
    // distintos en la misma identidad, y el sistema adopta el del escudo por
    // ser el elemento primario. Nombrarlos no los autoriza: los mete bajo
    // vigilancia. Antes `#EC2027` solo vivia en prosa de cinco documentos, asi
    // que nada impedia que alguien lo sacara del PNG y lo escribiera a mano.
    //
    // Sustituirlos por el color autorizado mas cercano habria borrado el
    // hecho: lo que estos dos valores documentan es justamente que NO
    // coinciden con los nuestros.
    rojo_lockup:   '#EC2027',
    negro_lockup:  '#1D1D1B', // texto del lockup. 1,08:1 sobre pagina oscura

    // EL TERCERO, que nadie habia contado. §8.5 dice «dos rojos»; hay TRES.
    //
    // Salio de decodificar el PNG y localizar cada color por su caja. Este vive
    // en x 23-53, y 32-71 — DENTRO del escudo que el lockup lleva incrustado,
    // no en el texto. Y el escudo suelto (`AE.png`) usa `marca_rojo` #E30613.
    //
    // Es decir: no son «el rojo del escudo y el rojo del lockup». Es EL MISMO
    // ESCUDO pintado de dos rojos distintos segun de que archivo se saque.
    // Eso no es una decision de identidad, es deriva de reexportacion — se
    // separan 4 unidades de verde y 3 de azul, que es lo que deja un
    // recoloreado o un perfil de color distinto, no un criterio.
    //
    // Nombrarlo no lo autoriza: lo mete bajo vigilancia, que es justo lo que
    // no tenia. Mientras no tuviera nombre, nadie impedia que alguien lo
    // sacara del PNG y lo escribiera a mano en un producto.
    rojo_escudo_lockup: '#EC1C24',
  },
  identidad: {
    1: '#0E6F63', // verde azulado
    2: '#6A3FA0', // morado
    3: '#9B3B6E', // magenta
    4: '#4A5568', // pizarra
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// COLORES AUTORIZADOS
//
// El inventario plano de TODO color que existe en el sistema: rampas y
// familias categóricas, aplanadas a `familia_paso`. Estos y ninguno más.
//
// De aquí salen tres cosas, y por eso vive junto a la fuente y no en el
// generador: las variables CSS, las clases `.color-*` y la lista blanca que
// usa `candado/verificar-color.mjs` para decidir si un hexadecimal que
// aparece por ahí está autorizado o se coló.
// ─────────────────────────────────────────────────────────────────────────────

const aplanar = (tablas) =>
  tablas.flatMap(([familia, pasos]) =>
    Object.entries(pasos).map(([paso, hex]) => [`${familia}_${paso}`, hex])
  );

// AUTORIZADOS — los que pueden vivir en el sistema de diseño.
// Las diez rampas y la familia `identidad`. `identidad` entra porque el avatar
// es interfaz: si se queda fuera del panel vuelve a ser un hexadecimal suelto.
export const autorizados = aplanar([
  ...Object.entries(primitivas),
  ['identidad', categoricas.identidad],
]);

// CONOCIDOS PERO NO AUTORIZADOS — la familia `marca`.
//
// Estar definido y estar autorizado no son lo mismo, y usar una sola palabra
// para las dos cosas era el error: un panel llamado «autorizados» no puede
// contener cinco colores prohibidos.
//
// Tienen que estar NOMBRADOS igualmente. Si el sistema no sabe que `#E30613`
// se llama `marca_rojo`, tampoco puede impedir que alguien lo escriba a mano
// en una hoja de estilos: lo que no tiene nombre no se puede vigilar. Lo que
// cambia es el permiso, no el conocimiento — y el candado de color lo hace
// cumplir: un valor de marca fuera de la declaración de su propia variable es
// un fallo de build.
export const restringidos = aplanar([['marca', categoricas.marca]]);

// El inventario completo. De aquí salen las variables y las clases `.color-*`:
// para PINTAR la muestra de un color prohibido también hace falta el color.
export const escalones = [...autorizados, ...restringidos];

const REF = /^([a-z]+)_([a-z0-9_]+)$/;

const escalon = (v) => {
  const m = REF.exec(v);
  if (!m) return undefined;
  return primitivas[m[1]]?.[m[2]] ?? categoricas[m[1]]?.[m[2]];
};

const resolver = (v, token, modo) => {
  const paso = escalon(v);
  if (!paso) {
    throw new Error(
      `${token}.${modo} apunta a "${v}", que no existe.\n` +
      `  Todo color se nombra familia_paso. Familias disponibles:\n` +
      `    rampas      ${Object.keys(primitivas).join(' ')}\n` +
      `    categoricas ${Object.keys(categoricas).join(' ')}\n` +
      (v.startsWith('#')
        ? `  "${v}" es un hexadecimal suelto. Si de verdad hace falta un color\n` +
          `  nuevo, se anade a una familia y se referencia por su escalon.`
        : '')
    );
  }
  return paso;
};

export const semanticos = Object.fromEntries(
  Object.entries(declarados).map(([k, t]) => [
    k,
    {
      claro: resolver(t.claro, k, 'claro'),
      oscuro: resolver(t.oscuro, k, 'oscuro'),
      // El origen ya no se escribe: ES lo declarado. Desde la v1.10.1 no hay
      // literales, asi que todo token tiene escalon y `directo` ya no existe.
      origen: { claro: t.claro, oscuro: t.oscuro },
      uso: t.uso,
    },
  ])
);


// ─────────────────────────────────────────────────────────────────────────────
// MARCA — fuera del sistema. Prohibidos en interfaz (§2.3).
// Se exponen aparte para que el candado pueda distinguirlos.
// ─────────────────────────────────────────────────────────────────────────────

const marcaDeclarada = {
  // En oscuro el titular sube a rojo-400: el #E30613 sobre página oscura
  // pierde legibilidad y el panel de marca se aplana (§2.4).
  // AUTORIZADO EL 2026-08-28 POR EL RESPONSABLE, y solo para esto: pintar los
  // iconos de redes sociales. Sigue prohibido como texto y como superficie.
  //
  // Se autorizo con la medida delante, y el motivo es que es el UNICO de la
  // familia `marca` que TIENE VERSION OSCURA PROPIA: 4,88:1 sobre la tarjeta
  // clara y 4,70:1 sobre la oscura. Los otros cuatro valen lo mismo en los dos
  // modos, y por eso se hunden en uno de ellos —oro 1,81, celeste 2,56,
  // amarillo 1,17 en claro; rojo-panel 1,66 en oscuro—. Lo mismo le pasa a los
  // cuatro `identidad-*`, que caen a 2,07-2,57 en oscuro.
  //
  // Un color que no cambia con el modo no es un color de interfaz: es un color
  // de papel.
  'marca-rojo':       { claro: 'marca_rojo', oscuro: 'marca_rojo_claro', uso: 'Escudo, titulares de landing, impresos · y desde v1.93.0 los iconos de redes sociales', prohibidoEn: 'Interfaz, salvo iconos de redes sociales (autorizado 2026-08-28)' },
  'marca-rojo-panel': { claro: 'marca_rojo', oscuro: 'marca_rojo_panel', uso: 'Panel de marca de la landing',           prohibidoEn: 'Interfaz' },
  'marca-oro':        { claro: 'marca_oro',      oscuro: 'marca_oro',      uso: 'Escudo, filete de landing',            prohibidoEn: 'Interfaz. En sistema usar accion-2 o marco-acento' },
  'marca-amarillo':   { claro: 'marca_amarillo', oscuro: 'marca_amarillo', uso: 'Campaña, afiches, redes',              prohibidoEn: 'Todo el sistema. 1,2:1 — no admite texto' },
  'marca-celeste':    { claro: 'marca_celeste',  oscuro: 'marca_celeste',  uso: 'Campaña',                              prohibidoEn: 'Todo el sistema. 2,6:1 — no admite texto' },
};

// La marca pasa por el MISMO resolutor que el resto. Antes era la excepción que
// escribía hexadecimales a mano, y una excepción sin vigilancia es por donde
// vuelve el desorden.
export const marca = Object.fromEntries(
  Object.entries(marcaDeclarada).map(([k, t]) => [
    k,
    {
      claro: resolver(t.claro, k, 'claro'),
      oscuro: resolver(t.oscuro, k, 'oscuro'),
      origen: { claro: t.claro, oscuro: t.oscuro },
      uso: t.uso,
      prohibidoEn: t.prohibidoEn,
    },
  ])
);

// ─────────────────────────────────────────────────────────────────────────────
// PARES A VERIFICAR — el contrato.
// minimo 4.5 = texto normal · 3.0 = texto grande, control o adorno estructural
// informativo = se mide y se reporta, pero no bloquea (estados deshabilitados
// están exentos de WCAG 2.2, y los acentos son adorno §2.3)
// ─────────────────────────────────────────────────────────────────────────────

export const pares = [
  // Texto sobre superficies
  ['texto-principal',  'fondo-tarjeta',    4.5, 'Contenido y celdas sobre tarjeta'],
  ['texto-principal',  'fondo-pagina',     4.5, 'Contenido sobre fondo de página'],
  ['texto-principal',  'fondo-encabezado', 4.5, 'Encabezado de tabla'],
  ['texto-principal',  'fondo-fila-hover', 4.5, 'Celda en fila bajo el cursor'],
  ['texto-principal',  'fondo-fila-alt',   4.5, 'Celda en banda cebra'],
  ['texto-secundario', 'fondo-fila-alt',   4.5, 'Dato de apoyo en banda cebra'],
  ['fondo-fila-alt',   'fondo-tarjeta',    'informativo', 'Cebra: debe distinguirse de la fila blanca'],
  ['fondo-fila-hover', 'fondo-fila-alt',   'informativo', 'El hover debe verse también sobre la fila alterna'],
  ['texto-secundario', 'fondo-tarjeta',    4.5, 'Dato de apoyo sobre tarjeta'],
  ['texto-secundario', 'fondo-pagina',     4.5, 'Dato de apoyo sobre página'],
  ['texto-secundario', 'fondo-encabezado', 4.5, 'Etiqueta de columna no primaria'],
  ['texto-secundario', 'fondo-fila-hover', 4.5, 'Dato de apoyo en fila activa'],
  ['texto-principal',  'borde',            4.5, 'Título de banda de módulo bajo el cursor'],
  ['texto-pista',      'fondo-tarjeta',    4.5, 'Placeholder dentro de campo'],
  ['texto-pista',      'fondo-pagina',     4.5, 'Texto de ayuda sobre página'],

  // Acción
  ['accion-texto',     'accion',           4.5, 'Texto del botón principal'],
  ['accion-texto',     'accion-hover',     4.5, 'Texto del botón en hover'],
  ['accion-texto',     'accion-activa',    4.5, 'Texto del botón presionado'],
  ['accion',           'fondo-tarjeta',    3.0, 'Superficie del botón contra la tarjeta'],
  ['accion',           'fondo-pagina',     3.0, 'Superficie del botón contra la página'],
  ['accion-2',         'fondo-tarjeta',    4.5, 'Texto de la acción secundaria en oro'],
  ['accion-2',         'fondo-pagina',     4.5, 'Acción secundaria sobre página'],
  ['enlace',           'fondo-tarjeta',    4.5, 'Enlace «Editar» en celda de tabla'],
  ['enlace',           'fondo-pagina',     4.5, 'Enlace sobre página'],
  ['enlace',           'fondo-fila-hover', 4.5, 'Enlace «Editar» en fila bajo el cursor'],

  // Secundaria y neutra tonales
  ['accion-2',         'accion-2-fondo',   4.5, 'Texto de la secundaria sobre su relleno'],
  ['accion-2',         'fondo-tarjeta',    3.0, 'Borde de la secundaria: es quien identifica el control'],
  ['neutra-texto',     'neutra-fondo',     4.5, 'Texto de la neutra sobre su relleno'],
  ['borde-campo',      'neutra-fondo',     'informativo', 'Borde de la neutra contra su propio relleno'],
  ['accion-2-fondo',   'fondo-tarjeta',    'informativo', 'Relleno tonal: NO alcanza 3:1 y no debe hacerlo. Identifica el borde'],
  ['neutra-fondo',     'fondo-tarjeta',    'informativo', 'Relleno tonal: NO alcanza 3:1 y no debe hacerlo. Identifica el borde'],

  // Destructiva
  ['destructiva-texto','destructiva',      4.5, 'Texto del botón destructivo'],
  ['destructiva-texto','destructiva-hover',4.5, 'Texto del botón destructivo en hover'],
  ['destructiva',      'fondo-tarjeta',    3.0, 'Superficie del botón destructivo contra la tarjeta'],
  ['destructiva',      'fondo-pagina',     3.0, 'Superficie del botón destructivo contra la página'],

  // Marco de aplicación
  ['marco-texto',      'marco-fondo',      4.5, 'Nombre e ítems de navegación'],
  ['marco-acento',     'marco-fondo',      4.5, 'Texto del ítem activo en el marco'],
  ['marco-acento',     'marco-item-activo',4.5, 'Ítem activo en desplegable'],
  ['marco-texto',      'marco-item-activo',4.5, 'Texto sobre ítem activo de desplegable'],

  // Capas del marco — v1.6.0
  ['marco-texto',      'marco-nivel-1',    4.5, 'Texto en subopción de primer nivel'],
  ['marco-acento',     'marco-nivel-1',    4.5, 'Ítem activo en subopción de primer nivel'],
  ['marco-texto',      'marco-nivel-2',    4.5, 'Texto en subopción de segundo nivel'],
  ['marco-acento',     'marco-nivel-2',    4.5, 'Ítem activo en subopción de segundo nivel — es el techo del anidamiento'],
  ['marco-texto-tenue','marco-fondo',      4.5, 'Correo del usuario dentro del marco'],
  ['marco-texto-tenue','marco-nivel-1',    4.5, 'Texto de apoyo en primer nivel'],
  ['marco-nivel-1',    'marco-fondo',      'informativo', 'El nivel 1 debe distinguirse del marco'],
  ['marco-nivel-2',    'marco-nivel-1',    'informativo', 'El nivel 2 debe distinguirse del nivel 1'],
  ['marco-borde',      'marco-fondo',      'informativo', 'Separador dentro del marco. Adorno'],

  // Foco — anillo: contraste de componente, mínimo 3:1
  ['foco',             'fondo-tarjeta',    3.0, 'Anillo de foco sobre tarjeta'],
  ['foco',             'fondo-pagina',     3.0, 'Anillo de foco sobre página'],
  ['foco',             'fondo-encabezado', 3.0, 'Anillo de foco sobre encabezado'],
  ['foco-en-marco',    'marco-fondo',      3.0, 'Anillo de foco dentro del marco'],

  // Bordes de control — 3:1 (límite de componente identificable)
  ['borde-campo',      'fondo-tarjeta',    3.0, 'Contorno de input sobre tarjeta'],
  ['borde-campo',      'fondo-pagina',     3.0, 'Contorno de input sobre página'],

  // SPEC 03 · Cuadro sin estado: letra a 4,5:1 (el borde punteado exige 3:1 y queda cubierto).
  ['sin-estado',       'fondo-tarjeta', 4.5, 'Borde y letra del cuadro sin estado sobre tarjeta'],
  ['sin-estado',       'fondo-pagina', 4.5, 'Borde y letra del cuadro sin estado sobre página'],
  ['sin-estado',       'fondo-encabezado', 4.5, 'Borde y letra del cuadro sin estado sobre encabezado'],
  ['sin-estado',       'fondo-fila-alt', 4.5, 'Borde y letra del cuadro sin estado sobre fila alterna'],
  ['sin-estado',       'fondo-fila-hover', 4.5, 'Borde y letra del cuadro sin estado sobre fila bajo el cursor'],

  // Estados — pares fondo/texto
  ['exito-texto',      'exito-fondo',      4.5, 'Chip «Activo»'],
  ['aviso-texto',      'aviso-fondo',      4.5, 'Chip «Parcial»'],
  ['error-texto',      'error-fondo',      4.5, 'Chip «Deuda»'],
  ['info-texto',       'info-fondo',       4.5, 'Aviso neutro'],
  ['exito-fondo',      'fondo-tarjeta',    'informativo', 'Chip contra la tarjeta'],
  ['aviso-fondo',      'fondo-tarjeta',    'informativo', 'Chip contra la tarjeta'],
  ['error-fondo',      'fondo-tarjeta',    'informativo', 'Chip contra la tarjeta'],
  ['info-fondo',       'fondo-tarjeta',    'informativo', 'Chip contra la tarjeta'],
  ['exito-acento',     'exito-fondo',      'informativo', 'Filete del chip. Adorno, exento'],
  ['aviso-acento',     'aviso-fondo',      'informativo', 'Filete del chip. Adorno, exento'],
  ['error-acento',     'error-fondo',      'informativo', 'Filete del chip. Adorno, exento'],
  ['info-acento',      'info-fondo',       'informativo', 'Filete del chip. Adorno, exento'],

  // R111 · LOS ACENTOS DEJARON DE SER ADORNO EN EL PANEL DE PRIVILEGIOS, y
  // nadie medía ese par. En `.pp-no-ajeno` y `.pp-no-depende` el icono es EL
  // CANAL que distingue un motivo de otro —no hay otra diferencia visual entre
  // los cuatro—, así que es contenido no textual y le toca SC 1.4.11.
  //
  // El de `ajeno` estaba así desde R99 y el de `depende` entró esta mañana. Se
  // midieron a mano al auditar: 4,80 y 4,81 en claro, 5,28 y 5,30 en oscuro.
  // Pasan holgados — no había un fallo escondido —, pero medirlos a mano no
  // sirve de nada: un retoque de `ambar_700` los rompía en silencio y el
  // candado no se enteraba. Declararlos es lo que los pone bajo vigilancia.
  // R113 · El rojo del escudo pintando iconos. Autorizarlo sin medirlo seria
  // repetir el 1,91:1 de R107: lo que separa un color autorizado de un color
  // suelto es que el candado lo mire en cada version.
  ['marca-rojo',       'fondo-tarjeta',    3.0, 'Icono de red social sobre tarjeta'],
  ['marca-rojo',       'fondo-pagina',     3.0, 'Icono de red social en el pie de pagina'],
  ['aviso-acento',     'fondo-tarjeta',    3.0, 'Icono del privilegio bloqueado por dependencia'],
  ['info-acento',      'fondo-tarjeta',    3.0, 'Icono del privilegio que no se tiene'],

  // Interruptor apagado — el contorno NO está exento: es límite de control
  // identificable (SC 1.4.11) y por eso se mide contra los tres fondos donde
  // llega a aparecer un interruptor, no solo contra la tarjeta.
  ['apagado-bolita',   'apagado-fondo',    4.5, 'Bolita sobre la vía del interruptor'],
  ['apagado-borde',    'fondo-tarjeta',    3.0, 'Contorno del interruptor sobre tarjeta'],
  ['apagado-borde',    'fondo-pagina',     3.0, 'Contorno del interruptor sobre página'],
  ['apagado-borde',    'fondo-encabezado', 3.0, 'Contorno del interruptor sobre encabezado'],
  ['apagado-fondo',    'fondo-tarjeta',    'informativo', 'Vía contra la tarjeta. Relleno, no delimita'],

  // R20 · El hover del botón secundario. Este par NO EXISTÍA en el contrato, y
  // por eso el candado daba 174 de 174 en verde mientras el rótulo desaparecía
  // sobre su propio fondo en oscuro —1,00:1—. Lo midió Control Administrativos
  // V2.0 en el navegador.
  //
  // La lección va más allá del par: el candado verifica los pares DECLARADOS, y
  // una regla `:hover` que cruza dos familias fabrica un par que nadie declaró.
  ['accion-texto',     'accion-2',         4.5, 'Rótulo del secundario al pasar el ratón'],
  // Y la marca del menú, que se pintaba sobre `fondo-tarjeta` con texto blanco.
  ['marco-texto',      'marco-fondo',      4.5, 'Nombre del cliente cuando no hay logo'],

  // El aviso temporal comparte el fondo del estado con el chip, pero NO su
  // texto: lleva una frase entera, no una etiqueta. Con `texto-principal` el
  // peor de los cuatro da 12,03:1 frente a 7,82:1 del texto del estado.
  // Sin estos pares, el aviso se pintaba sobre un fondo que nadie medía.
  ['texto-principal',  'exito-fondo',      4.5, 'Frase del aviso temporal de éxito'],
  ['texto-principal',  'aviso-fondo',      4.5, 'Frase del aviso temporal de advertencia'],
  ['texto-principal',  'error-fondo',      4.5, 'Frase del aviso temporal de error'],
  ['texto-principal',  'info-fondo',       4.5, 'Frase del aviso temporal informativo'],
  // El botón «Deshacer» y la aspa de cerrar viven sobre ese mismo fondo.
  ['accion',           'exito-fondo',      4.5, '«Deshacer» sobre el aviso de éxito'],
  ['texto-secundario', 'exito-fondo',      4.5, 'Aspa de cerrar sobre el aviso de éxito'],
  ['texto-secundario', 'aviso-fondo',      4.5, 'Aspa de cerrar sobre el aviso de advertencia'],
  ['texto-secundario', 'error-fondo',      4.5, 'Aspa de cerrar sobre el aviso de error'],
  ['texto-secundario', 'info-fondo',       4.5, 'Aspa de cerrar sobre el aviso informativo'],

  // Deshabilitado — WCAG 2.2 exime a los controles inactivos (1.4.3)
  ['accion-texto-desh','accion-deshabilitada', 'informativo', 'Botón deshabilitado. Exento por 1.4.3'],

  // Divisores — adorno, no son límite de control
  ['borde',            'fondo-tarjeta',    'informativo', 'Divisor de fila. Adorno'],
  ['borde-fuerte',     'fondo-tarjeta',    'informativo', 'Separador con peso'],

  // texto-invertido era el UNICO token que no aparecia en ningun par: su
  // contraste no se verificaba jamas. Estaba cubierto por accidente porque en
  // claro coincide con accion-texto, que si se verifica.
  ['texto-invertido',  'accion',           4.5, 'Texto dentro del boton principal, por su propio token'],

  // Identidad — las iniciales son texto de verdad y se leen. 4,5 sin rebaja.
  ['identidad-texto',  'identidad-1',      4.5, 'Iniciales del avatar sobre verde azulado'],
  ['identidad-texto',  'identidad-2',      4.5, 'Iniciales del avatar sobre violeta'],
  ['identidad-texto',  'identidad-3',      4.5, 'Iniciales del avatar sobre magenta'],
  ['identidad-texto',  'identidad-4',      4.5, 'Iniciales del avatar sobre pizarra'],

  // SPEC 07 · Panel del gráfico de tendencia (R169). Texto a 4,5; el trazo y el
  // anillo de foco son contenido no textual (SC 1.4.11), 3:1.
  ['grafico-texto',       'grafico-fondo',        4.5, 'Título, valor grande y valores del gráfico sobre su panel'],
  ['grafico-texto-tenue', 'grafico-fondo',        4.5, 'Rótulos del eje, unidad y resumen de la tabla sobre el panel'],
  ['grafico-ventana-texto','grafico-ventana-fondo',4.5, 'Texto de la ventana del gráfico'],
  ['grafico-linea',       'grafico-fondo',        3.0, 'Trazo de la tendencia sobre el panel'],
  ['grafico-foco',        'grafico-fondo',        3.0, 'Anillo de foco sobre el panel del gráfico'],
  ['grafico-ventana-fondo','grafico-fondo',       3.0, 'La ventana se separa del panel'],
  ['grafico-rejilla',     'grafico-fondo',        'informativo', 'Cuadrícula. Adorno'],
  ['grafico-base',        'grafico-fondo',        'informativo', 'Línea base. Adorno'],
  ['grafico-ref',         'grafico-fondo',        'informativo', 'Línea de referencia: la etiqueta lleva el dato'],
  ['grafico-guia',        'grafico-fondo',        'informativo', 'Guía vertical: la ventana lleva el dato'],
  ['grafico-halo',        'grafico-fondo',        'informativo', 'Halo del punto 0. Adorno'],
  ['grafico-punto0',      'grafico-linea',        'informativo', 'Relleno del punto 0 contra su contorno: el contorno ya cumple 3:1 contra el panel'],

  // SPEC 07 · Mapa de calor: texto de cada paso. El cambio de texto es en el paso 4.
  ['texto-principal',  'mapa-1',           4.5, 'Valor de la celda del mapa, paso 1'],
  ['texto-principal',  'mapa-2',           4.5, 'Valor de la celda del mapa, paso 2'],
  ['texto-principal',  'mapa-3',           4.5, 'Valor de la celda del mapa, paso 3'],
  ['texto-invertido',  'mapa-4',           4.5, 'Valor de la celda del mapa, paso 4 (texto invertido)'],
  ['texto-invertido',  'mapa-5',           4.5, 'Valor de la celda del mapa, paso 5 (texto invertido)'],
  ['mapa-1',           'fondo-tarjeta',    'informativo', 'Paso 1 del mapa contra su tarjeta. Relleno: el valor va en texto'],
  ['mapa-5',           'fondo-tarjeta',    'informativo', 'Paso 5 del mapa contra su tarjeta. Relleno: el valor va en texto'],

  // SPEC 07 · Barra del ranking. El valor va escrito al lado: la barra repite.
  ['barra-relleno',    'fondo-tarjeta',    3.0, 'Barra del ranking contra la tarjeta'],
  ['barra-relleno',    'barra-pista',      3.0, 'Relleno de la barra contra su pista'],
  ['barra-pista',      'fondo-tarjeta',    'informativo', 'Pista de la barra. Adorno'],
];
