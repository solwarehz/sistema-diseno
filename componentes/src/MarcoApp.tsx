/**
 * MARCO DE APLICACIÓN — navegación lateral, barra superior y contenido
 *
 * La pieza más grande del sistema: 184 de las 707 reglas que viajan —la cifra
 * la da `extraer.mjs`, y esta línea decía 196 de 446 desde una versión en la
 * que eso era cierto—. Y la que
 * más se reconstruía, porque hasta ahora se entregaba **cómo se ve** y cada
 * proyecto rehacía **cómo se comporta**.
 *
 * Lo que trae dentro, y que nadie tiene que volver a escribir:
 *
 *   · plegar el panel, con el escudo que se queda y el texto que se va
 *   · grupos que se despliegan, con `aria-expanded` de verdad
 *   · la opción activa marcada con `aria-current="page"`, no solo pintada
 *   · el menú de usuario con su tema y su salida
 *   · el velo que cierra el panel en pantalla estrecha
 *   · Escape cierra lo que esté abierto y devuelve el foco
 *
 * Y una que no se ve y es la que más cuesta descubrir: **sobre el marco el
 * anillo de foco cambia de token**. El ámbar da 2,48:1 sobre `marco-nivel-1`,
 * por debajo del 3:1 que exige SC 1.4.11. La regla viaja en `tokens.css`, así
 * que se hereda sin saberla — pero conviene saber que está.
 *
 * QUÉ DECIDE EL PROYECTO: qué secciones hay, a dónde llevan y cuál está activa.
 * Eso no puede vivir aquí.
 */

import { useEffect, useId, useRef, useState } from 'react';
import { MenuUsuario, type MenuUsuarioProps } from './MenuUsuario';
import { MarcaMenu } from './MarcaMenu';
import { Icono } from './Icono';
import { Avatar } from './Avatar';

export type OpcionNav = {
  /** Identificador estable. Es lo que se compara con `activa`. */
  clave: string;
  texto: string;
  /** A dónde lleva. Si falta, la opción solo agrupa. */
  href?: string;
  /** R42a · el TERCER nivel: Configuración › Catálogos › (cada catálogo).
   *  La hoja lo estilizaba desde siempre (.nav-rama, .nav-nietos, .nav-nieto)
   *  y el React no lo emitía — el desvío promesa/entrega de la auditoría.
   *  Una opción con hijos se dibuja como RAMA plegable, no como enlace;
   *  arranca cerrada salvo que contenga a la activa. */
  hijos?: OpcionNav[];
  /**
   * R17 · Icono de la opción hija.
   *
   * Faltaba, y obligaba a una elección que no debería existir: cuando es el
   * SEGUNDO nivel el que lleva las pantallas, el icono pertenece al hijo. Sin
   * esto había que elegir entre conservar la jerarquía y perder los iconos, o
   * aplanar el menú y perder los rótulos de grupo.
   */
  icono?: React.ReactNode;
};

export type GrupoNav = {
  clave: string;
  texto: string;
  /** SVG del icono. Sale de `iconos.mjs`; el marco no elige por ti. */
  icono?: React.ReactNode;
  href?: string;
  hijos?: OpcionNav[];
  /**
   * R18 · Este grupo va al FONDO del panel, con un separador encima.
   *
   * Casi toda aplicación tiene uno que va el último y aparte —ajustes,
   * administración—. Es convención, no gusto: quien busca configurar mira
   * abajo. Es lo mismo que `MenuUsuario` hace con «Salir del sistema», y por
   * la misma razón.
   */
  alPie?: boolean;
};

export type MarcoAppProps = {
  /** El nombre del producto o del colegio, junto al escudo. */
  titulo: string;
  /**
   * Logo del cliente, horizontal, para el menú desplegado.
   *
   * Se pasa la URL, NO un elemento. Antes era `React.ReactNode` y eso dejaba
   * abierta la decisión que este componente existe para cerrar: con un nodo
   * libre, cada proyecto ponía su `<img>` con sus medidas y la imagen del
   * cliente volvía a poder romper el marco. Ahora el sistema decide el tamaño,
   * la proporción y el respaldo, y el proyecto solo aporta el archivo.
   */
  logo?: string;
  /** Versión compacta —el escudo— para el menú plegado. Sin ella se encoge la
   *  otra en un cuadrado de 40px, que funciona pero rara vez se lee. */
  logoCompacto?: string;
  /** A dónde lleva pulsar la marca. Siempre existe: sin ella, no hay vuelta a
   *  casa desde ninguna pantalla. */
  hrefInicio: string;
  navegacion: GrupoNav[];
  /** Clave de la opción en curso. De aquí sale el `aria-current`. */
  activa?: string;
  onNavegar?: (clave: string, href?: string) => void;
  usuario: Omit<MenuUsuarioProps, 'children'>;
  /** Opciones propias en el menú de usuario. */
  opcionesUsuario?: React.ReactNode;
  /** Acciones de la barra superior —mensajes, notificaciones—. Con `Boton`. */
  accionesBarra?: React.ReactNode;
  /**
   * `web` es lo normal: lateral plegable y barra arriba.
   * `app` es la aplicación en un teléfono: **sin lateral** y con pestañas
   * abajo.
   *
   * No es un tamaño de pantalla, es una forma de navegar. La web en un móvil
   * estrecho sigue siendo `web` —lateral que se despliega sobre el contenido—;
   * `app` es otra cosa y se elige a propósito.
   *
   * En `app` el marco respeta las zonas del dispositivo con
   * `env(safe-area-inset-*)`: la barra de gestos no se come la última pestaña
   * y la muesca de la cámara no tapa la barra superior. **No las dibuja**: en
   * un teléfono de verdad esas zonas existen, y pintarlas taparía con un
   * rectángulo justo lo que el sistema operativo ya ocupa.
   */
  vista?: 'web' | 'app';
  /**
   * R21 · Estado del panel, si el producto quiere mandarlo.
   *
   * Sin esto no se podía recordar: un producto que guarda las preferencias en
   * el perfil de la persona —para que le sigan de un equipo a otro— no tenía
   * forma de leer ni de fijar el plegado.
   *
   * Mismo patrón que `activa` / `onNavegar`: **si no se pasa, el marco se
   * gobierna solo**. Pasarlo lo convierte en controlado.
   */
  plegado?: boolean;
  onPlegar?: (plegado: boolean) => void;
  /**
   * La aplicación ocupa el alto de la ventana y **el contenido se desplaza por
   * dentro**, en vez de desplazarse la página entera.
   *
   * Es lo que le da a una pantalla una **cadena de alto**. Sin esto, `.app`
   * sólo declara `min-height` y un `height: 100%` de dentro no resuelve — así
   * que `tbl-marco` degrada a bloque normal y `tbl-crece` no desplaza nada.
   *
   * **No es estético.** Sin cuerpo que se desplace por dentro, el rótulo que
   * sostiene el color de un tablero se va de pantalla al deslizar, y eso rompe
   * la regla 2 de «Piezas de tablero» — la escribimos nosotros. Lo reportó el
   * equipo que adoptó el tablero (R158.2): el sistema publicó la pieza y no el
   * padre que la sostiene.
   *
   * **Va como opción y no por omisión** porque cambia el modelo de
   * desplazamiento de toda la aplicación: imponerlo rompería cualquier pantalla
   * larga que hoy funciona.
   */
  altoCompleto?: boolean;
  /**
   * R176 · Qué gesto abre los grupos del menú lateral.
   *
   * `'cursor'` —por omisión, lo de siempre (reglas 5 y 9)— revela un grupo al
   * pasar el ratón o al enfocar dentro, y lo suelta 220 ms después de salir.
   * `'clic'` lo abre **solo cuando se pide**: un clic en el título —o Intro y
   * Espacio, porque es un botón— abre y cierra, y pasar el ratón o enfocar no
   * mueve nada. El acento (`.fijo`) se queda en el grupo de la pantalla en
   * curso, abierto o cerrado: abrir otro no lo mueve. Lo pidió Control Administrativos V2.0 tras recorrer el menú
   * con el ratón: al cruzarlo para ir a otra parte, los grupos se abrían y se
   * cerraban solos y el menú «se movía» sin que nadie lo hubiera pedido.
   *
   * Con `'clic'`, plegado, el icono abre su panel flotante y lo cierran: elegir
   * una opción, un clic fuera, Escape (el foco vuelve al icono) o sacar el foco
   * con el tabulador. Un grupo abierto a la vez. Extendido —y en el cajón—, el
   * de la pantalla en curso llega abierto, y se abre el de la nueva al navegar;
   * plegado no se abre nada al llegar. Plegar cierra todo y desplegar abre el
   * de la pantalla en curso. Ramas del tercer nivel y cajón, como siempre.
   *
   * **Va como opción y no por omisión** porque cambiarlo para todos cambia el
   * gesto de productos que no lo han pedido.
   */
  abrirGrupos?: 'cursor' | 'clic';
  children: React.ReactNode;
};

export function MarcoApp({
  titulo,
  logo,
  logoCompacto,
  hrefInicio,
  navegacion,
  activa,
  onNavegar,
  usuario,
  opcionesUsuario,
  accionesBarra,
  vista = 'web',
  plegado: plegadoFuera,
  onPlegar,
  altoCompleto = false,
  abrirGrupos = 'cursor',
  children,
}: MarcoAppProps) {
  const conClic = abrirGrupos === 'clic';
  const id = useId();
  const [plegadoDentro, setPlegadoDentro] = useState(false);
  // Controlado si llega de fuera; si no, se gobierna solo. El aviso sale en los
  // dos casos: un producto puede querer PERSISTIR sin querer MANDAR.
  const plegado = plegadoFuera ?? plegadoDentro;
  /* Al plegar cambia la REGLA de apertura —fijado deja de abrir— y lo único que
     hay que soltar es el grupo que tuviera el cursor: si no, al plegar quedaba
     un panel flotante atascado, abierto sin que nadie lo hubiera pedido. El
     FIJO se conserva: es dónde estás, y eso no cambia por plegar. */
  const sincronizarGrupos = (plegadoQueQueda: boolean) => {
    rescatarElFoco();
    setEnElCursor(null);
    setEnElFoco(null);
    // R176 · con clic, plegar cierra todo y desplegar abre el de la pantalla
    // en curso (el fijo, que con clic no se mueve a mano).
    setAbiertoClic(plegadoQueQueda ? null : fijoAhora.current);
  };

  /**
   * EL FOCO NO SE QUEDA DENTRO DE LO QUE SE VA A OCULTAR.
   *
   * Plegar cierra los grupos, y cerrar un grupo le pone `hidden` a su panel:
   * `display:none`. Si el foco de alguien estaba ahí dentro, el navegador lo
   * **tira al `<body>`** y esa persona pierde el sitio. Pasaba por dos puertas
   * que nadie miraba —la ventana cruzando los 900px sola, y el producto
   * plegando desde fuera (R21)—, porque las otras dos ya movían el foco antes:
   * el clic en el botón se lo lleva, y Escape lo devuelve a mano.
   *
   * Va al botón de plegar, que es la misma salida que usa Escape: es lo que
   * quedará a la vista, y desde ahí se vuelve a entrar tabulando.
   *
   * Es preexistente —la v1.116.0 vaciaba su conjunto igual—, y se cierra aquí
   * porque esta versión se publica precisamente por este daño. Lo cazó la
   * tercera auditoría del día, el 2026-09-15.
   */
  const rescatarElFoco = () => {
    const lat = lateral.current;
    const activo = lat?.ownerDocument.activeElement;
    if (activo && lat.contains(activo) && (activo as HTMLElement).closest('.nav-hijos')) {
      plegarBtn.current?.focus();
    }
  };

  const setPlegado = (v: boolean | ((p: boolean) => boolean)) => {
    const nuevo = typeof v === 'function' ? v(plegado) : v;
    // R48 · LOS GRUPOS SIGUEN AL PLEGADO QUE QUEDA, NO AL QUE SE PIDE.
    //
    // Aquí se re-sincronizaba siempre, con el valor PEDIDO. Sin control de
    // fuera da igual —pedir es aplicar—, pero controlado (R21) el que manda es
    // el producto: si no devuelve el nuevo valor, el carril se queda plegado y
    // los grupos se abrían igual. Y plegado, un grupo abierto es un panel
    // flotante: el clic dejaba los CUATRO paneles encima del contenido con la
    // barra todavía a 56px. Medido a 900px: `.lat.colapsado` de 56px y cuatro
    // `.nav-hijos` visibles a la vez. Es justo el estado que el comentario de
    // arriba dice que no puede existir.
    //
    // Lo reportó el responsable: «al dar clic sigue comprimido pero se ven las
    // opciones de extendido».
    if (plegadoFuera === undefined) {
      setPlegadoDentro(nuevo);
      sincronizarGrupos(nuevo);
    }
    onPlegar?.(nuevo);
  };

  // Controlado, la sincronización llega cuando el producto DEVUELVE el cambio,
  // no cuando se le pide. Y llega igual si lo cambia por su cuenta —restaurar
  // la preferencia del perfil al cargar la sesión— que es un pliegue que este
  // componente no ve pasar por su botón.
  /* LOS SEÑALIZADORES NO SOBREVIVEN A UN CAMBIO DE NAVEGACIÓN. Si un grupo
     desaparece del menú mientras lo señalaba el cursor o el foco, su clave se
     quedaba guardada; y si más tarde volvía a montarse un grupo con LA MISMA
     clave, llegaba revelado sin que nadie lo estuviera tocando. Se mira la
     lista de claves y no el array: un producto que reconstruya `navegacion` en
     cada render pasa una referencia nueva cada vez, y con eso esto se
     dispararía siempre y no habría cursor que durara. */
  const clavesNav = navegacion.map((g) => g.clave).join('|');
  useEffect(() => {
    setEnElCursor(null);
    setEnElFoco(null);
    setAbiertoClic(plegadoAhora.current ? null : grupoDe(navAhora.current, activaAhora.current));
  }, [clavesNav, abrirGrupos]);

  const plegadoPrevio = useRef(plegado);
  useEffect(() => {
    if (plegadoPrevio.current === plegado) return;
    plegadoPrevio.current = plegado;
    if (plegadoFuera !== undefined) sincronizarGrupos(plegado);
  }, [plegado]);
  // «Más» en la vista de app: la lista de lo que no cupo en las cinco pestañas.
  const [masAbierto, setMasAbierto] = useState(false);
  /**
   * UN MENÚ CORTO QUE ENSEÑA DÓNDE ESTÁS, y no la navegación entera desplegada.
   *
   * Hasta la v1.116.0 los grupos nacían TODOS ABIERTOS con el riel extendido, y
   * el cursor no los tocaba. Con cuatro grupos de cinco opciones eso son veinte
   * renglones siempre a la vista, y ninguno dice dónde estás mejor que los
   * otros. Lo pidió el responsable el 2026-09-15 con el menú delante: *«mostrar
   * un menú corto y solo donde estoy ahora»*.
   *
   * El modelo es el que **la barra del catálogo lleva funcionando desde
   * siempre**, y el que la hoja estiliza desde entonces con `.nav-grupo.fijo`
   * —«el grupo clavado abierto»—, que hasta hoy era **deuda declarada: una
   * regla que viajaba a todos los productos y que ningún producto podía
   * activar**. Deja de serlo.
   *
   *   · **FIJO** es el grupo de la pantalla en curso. Se queda abierto aunque el
   *     cursor se vaya, y su título va en el color de acento.
   *   · **EL CURSOR** revela cualquier otro mientras esté encima, con el mismo
   *     margen de salida de 220 ms que el panel flotante.
   *   · Elegir una opción MUEVE el fijo, y el anterior se pliega solo.
   *
   * Plegado no cambia nada: ahí el fijado **no** abre —si no, elegir una opción
   * dejaría el panel flotante reabriéndose solo— y manda únicamente el cursor.
   */
  const grupoDe = (nav: GrupoNav[], cual: string | undefined) => {
    if (!cual) return null;
    const g = nav.find((x) => x.clave === cual
      || x.hijos?.some((h) => h.clave === cual || h.hijos?.some((n) => n.clave === cual)));
    return g?.clave ?? null;
  };
  const [fijo, setFijo] = useState<string | null>(() => grupoDe(navegacion, activa));
  /**
   * DOS SEÑALIZADORES, NO UNO — y ésta es la corrección de un defecto propio.
   *
   * Aquí había **un solo** valor para «qué grupo está revelado», y lo movían a
   * la vez el ratón y el foco del teclado. Con eso, entrar con el cursor en un
   * grupo **desalojaba al anterior en el acto** aunque el anterior estuviera
   * abierto porque **ahí vive el foco de alguien**. Como `.nav-hijos[hidden]`
   * es `display:none`, en un navegador de verdad eso **expulsa el foco al
   * `<body>`**: quien navega con teclado pierde el sitio porque otra persona
   * —o su propia mano— movió el ratón. Y el `aria-expanded` del grupo donde
   * está su foco pasaba a decir `"false"`. WCAG 2.4.3 y 4.1.2.
   *
   * Lo cazó una auditoría adversaria el 2026-09-15, antes de publicar. Era
   * nuevo de esta versión: hasta la v1.116.0 esto era un `Set` y nadie
   * desalojaba a nadie.
   *
   * El ratón está en UN sitio y el foco en OTRO; son dos hechos independientes
   * y por eso son dos estados. Un grupo se ve abierto si lo reclama cualquiera
   * de los dos.
   */
  const [enElCursor, setEnElCursor] = useState<string | null>(null);
  const [enElFoco, setEnElFoco] = useState<string | null>(null);
  /* R176 · CON `abrirGrupos="clic"`, el grupo ABIERTO es un estado aparte del
     fijo. El fijo es «dónde estoy» y lleva el acento, abierto o cerrado; el
     abierto lo mueve la persona con el título. Con el cursor eran lo mismo
     —pulsar un título movía la retención y el acento con ella—, y con clic eso
     haría que el acento dejara de decir dónde estás. Plegado, el abierto es el
     panel flotante. */
  const [abiertoClic, setAbiertoClicCrudo] = useState<string | null>(
    () => (plegado ? null : grupoDe(navegacion, activa)));
  const abiertoClicAhora = useRef(abiertoClic);
  abiertoClicAhora.current = abiertoClic;
  /* TODO CIERRE PASA POR AQUÍ, Y EL FOCO NO SE QUEDA DENTRO. Cerrar un grupo le
     pone `hidden` a su panel, y el foco que hubiera dentro cae al `<body>`
     (WCAG 2.4.3): pasaba al elegir una opción del panel flotante con el
     teclado —o con el ratón en Chrome, que enfoca el enlace al pulsarlo— y
     al cambiar `activa` desde fuera con el foco en otro grupo. Con el cursor no
     pasaba porque el foco mantenía su grupo revelado; con clic nadie lo
     sostiene, así que se lleva al título del grupo, que sigue a la vista. */
  const setAbiertoClic = (nuevo: string | null) => {
    const antes = abiertoClicAhora.current;
    // Solo con clic: con el cursor este estado no pinta nada y el foco ya
    // tiene quien lo sostenga (`enElFoco`).
    if (conClic && antes && antes !== nuevo) {
      const activo = lateral.current?.ownerDocument.activeElement;
      const panel = mandoDe(antes)?.closest('.nav-grupo')?.querySelector('.nav-hijos');
      if (activo && panel?.contains(activo)) mandoDe(antes)?.focus();
    }
    abiertoClicAhora.current = nuevo;
    setAbiertoClicCrudo(nuevo);
  };
  const fijoAhora = useRef(fijo);
  fijoAhora.current = fijo;
  const plegadoAhora = useRef(plegado);
  plegadoAhora.current = plegado;
  // R42a · qué RAMAS (tercer nivel) están abiertas. Al revés que los grupos,
  // arrancan CERRADAS —«doce ítems seguidos no se leen»— salvo la que
  // contiene a la opción activa: llegar a una pantalla y no ver dónde estás
  // en el menú es peor que un clic de más.
  const ramasConLaActiva = (nav: GrupoNav[], cual: string | undefined) => {
    const conActiva = new Set<string>();
    for (const g of nav)
      for (const h of g.hijos ?? [])
        if (h.hijos?.some((n) => n.clave === cual)) conActiva.add(h.clave);
    return conActiva;
  };
  const [ramas, setRamas] = useState<Set<string>>(() => ramasConLaActiva(navegacion, activa));

  /**
   * R135b · PLEGADO, LAS RAMAS DEL PANEL FLOTANTE LLEGAN ABIERTAS.
   *
   * Lo pidió Control Administrativos V2.0 tras recorrerlo con el ratón: dentro
   * del panel, una rama cerrada **no se abría al pasar por encima** —solo el
   * grupo lo hace—, así que el tercer nivel quedaba detrás de un clic dentro de
   * un panel que **solo vive mientras el puntero esté encima**. Un gesto
   * delicado, y además distinto del que rige en todo el resto del panel.
   *
   * De las tres salidas que plantearon, ésta: **el panel llega desplegado**. El
   * motivo es el mismo por el que el panel existe —ahí el rótulo no se ve, así
   * que se enseña todo— y uno más: anidar un segundo «abrir al pasar» dentro de
   * un panel que se cierra al salir es una trampa de temporización, no una
   * función. Un resumen con secciones plegadas no resume.
   *
   * Y no contradice a R42a: aquella dice que arrancan cerradas porque **doce
   * ítems seguidos no se leen**, y eso vale para el riel extendido, donde el
   * menú entero es una columna larga. Dentro del panel de UN grupo la lista es
   * corta y acotada. El mando sigue funcionando: se pueden cerrar a mano.
   *
   * Las dependencias son SOLO `plegado`: con `navegacion` o `activa` dentro,
   * navegar por el panel volvería a abrir lo que se acabara de cerrar.
   */
  const navAhora = useRef(navegacion);
  navAhora.current = navegacion;
  const activaAhora = useRef(activa);
  activaAhora.current = activa;
  /* EL FIJO SIGUE A LA PANTALLA EN CURSO. Si el producto cambia `activa` —al
     navegar, o al restaurar una ruta— el grupo clavado es el de esa pantalla:
     «solo donde estoy ahora». Depende solo de `activa`, no de `navegacion`: un
     array literal en cada render reabriria lo que se acabe de soltar. */
  useEffect(() => {
    const aqui = grupoDe(navAhora.current, activa);
    setFijo(aqui);
    // R176 · extendido, llegar a una pantalla abre su grupo; plegado, nada.
    if (!plegadoAhora.current) setAbiertoClic(aqui);
  }, [activa]);

  useEffect(() => {
    setRamas(() => {
      if (!plegado) return ramasConLaActiva(navAhora.current, activaAhora.current);
      const todas = new Set<string>();
      for (const g of navAhora.current)
        for (const h of g.hijos ?? []) if (h.hijos?.length) todas.add(h.clave);
      return todas;
    });
  }, [plegado]);
  const alternarRama = (clave: string) =>
    setRamas((previas) => {
      const s = new Set(previas);
      s.has(clave) ? s.delete(clave) : s.add(clave);
      return s;
    });
  const lateral = useRef<HTMLElement>(null);
  const plegarBtn = useRef<HTMLButtonElement>(null);

  /**
   * EL MARGEN PARA LLEGAR AL PANEL. Plegado, el panel flotante nace al lado del
   * carril y el cursor tiene que CRUZAR los 56px del carril para alcanzarlo.
   * Cerrando en el `mouseleave` a secas, el panel desaparece por el camino y no
   * hay forma de elegir nada: se abre, se va uno a por él, y ya no está.
   *
   * El catálogo llevaba estos 220ms desde el principio —con la razón escrita al
   * lado— y la entrega cerraba en seco. Lo reportó el responsable probando a
   * 900px: «ese cambio en la entrega no se puede, se cierra rápido el menú que
   * aparece».
   *
   * 220ms y no más: por encima, el panel se queda colgado cuando de verdad te
   * fuiste, y estorba.
   */
  const GRACIA_SALIDA = 220;
  const salidas = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const entraElCursor = (clave: string) => {
    clearTimeout(salidas.current[clave]);
    setEnElCursor(clave);
  };
  const saleElCursor = (clave: string) => {
    clearTimeout(salidas.current[clave]);
    salidas.current[clave] = setTimeout(() => {
      setEnElCursor((c) => (c === clave ? null : c));
    }, GRACIA_SALIDA);
  };
  /* EL FOCO NO LLEVA MARGEN DE GRACIA. Los 220 ms existen porque el cursor
     tiene que CRUZAR los 56px del carril para alcanzar el panel flotante; el
     foco salta al destino sin recorrer nada. Y si lo llevara, tabular fuera
     dejaría el panel encima del contenido un quinto de segundo de más. */
  const entraElFoco = (clave: string) => setEnElFoco(clave);
  const saleElFoco = (clave: string) => setEnElFoco((f) => (f === clave ? null : f));

  // Los temporizadores pendientes se cancelan al desmontar: sin esto, salir de
  // la pantalla con un panel abierto dispara un `setState` sobre un componente
  // que ya no está.
  useEffect(() => () => {
    for (const t of Object.values(salidas.current)) clearTimeout(t);
  }, []);

  // R39 y R38a · al CRUZAR a una banda más angosta, el marco se pliega solo.
  // Dos bandas, dos motivos:
  //   ≤900 — la banda del RIEL (R38a): antes la hoja forzaba 56px con CSS y
  //          el React no se enteraba: aria decía «desplegada» y la marca
  //          quedaba estrujada. Plegado DE VERDAD, MarcaMenu conmuta el logo
  //          solo y el aria dice la verdad. Quien quiera, re-despliega: a ese
  //          ancho los 236px caben en línea.
  //   ≤700 — la banda del CAJÓN (R39): el menú extendido pasaría a tapar el
  //          contenido; se pliega para que nadie herede un cajón plantado.
  // La ref evita el cierre rancio: el efecto corre una vez pero pliega con el
  // setPlegado del render vigente.
  const plegarRef = useRef(setPlegado);
  plegarRef.current = setPlegado;
  const cerrarClicRef = useRef(() => setAbiertoClic(null));
  cerrarClicRef.current = () => { if (plegadoAhora.current) setAbiertoClic(null); };
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return; // jsdom, sin pena
    const bandas = ['(max-width: 900px)', '(max-width: 700px)'].map((q) => window.matchMedia(q));
    /* R176 · si ya estaba plegado (controlado), plegar no cambia nada y no se
       sincroniza: el panel flotante abierto quedaría oculto bajo el cajón y el
       siguiente Escape se gastaría en él. Se cierra aquí. */
    const alCruzar = (e: { matches: boolean }) => {
      if (!e.matches) return;
      cerrarClicRef.current();
      plegarRef.current(true);
    };
    bandas.forEach((b) => b.addEventListener('change', alCruzar));
    // Montado ya en angosto, arranca plegado: un cajón abierto de inicio tapa.
    if (bandas.some((b) => b.matches)) plegarRef.current(true);
    return () => bandas.forEach((b) => b.removeEventListener('change', alCruzar));
  }, []);

  /* R176 · EL MANDO DE UN GRUPO, para devolverle el foco al cerrar su panel
     flotante con Escape. Se busca por `aria-controls`, que ya lo une a su
     panel: un mapa de refs sería una segunda fuente de la misma verdad. */
  const mandoDe = (clave: string) => {
    const idHijos = `${id}-${clave}`;
    return Array.from(lateral.current?.querySelectorAll<HTMLButtonElement>('.nav-grupo-tit') ?? [])
      .find((b) => b.getAttribute('aria-controls') === idHijos) ?? null;
  };

  /* R176 · UN CLIC FUERA CIERRA EL PANEL FLOTANTE. «Fuera» es fuera del grupo
     —icono y panel—, no del lateral: pulsar el icono de otro grupo cierra éste
     aquí y abre aquél en su propio clic, y pulsar el mismo icono no lo cierra
     dos veces (lo cierra su clic). Va en `pointerdown` para que el panel se
     vaya antes de que el clic actúe sobre lo que tenía debajo. */
  const flotante = conClic && plegado ? abiertoClic : null;
  useEffect(() => {
    if (!flotante) return;
    const fuera = (e: Event) => {
      const grupo = mandoDe(flotante)?.closest('.nav-grupo');
      if (grupo && !grupo.contains(e.target as Node)) setAbiertoClicCrudo(null);
    };
    document.addEventListener('pointerdown', fuera);
    return () => document.removeEventListener('pointerdown', fuera);
  }, [flotante]);

  // Escape pliega el panel cuando está desplegado sobre el contenido. Sin esto,
  // en pantalla estrecha el panel tapa y no hay forma de cerrarlo con teclado.
  // R176 · Plegado y con un panel flotante abierto a mano, Escape cierra SOLO
  // ese panel y devuelve el foco a su icono: lo que se abrió es lo que se cierra.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (flotante) {
        const mando = mandoDe(flotante);
        setAbiertoClic(null);
        mando?.focus();
        return;
      }
      if (!plegado) {
        setPlegado(true);
        plegarBtn.current?.focus();
      }
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [plegado, flotante]);

  /**
   * El título del grupo FIJA o SUELTA. Es el mando con el que alguien se queda
   * un grupo abierto sin tener el cursor encima — y el que lo devuelve.
   *
   * SOLTAR CIERRA, y hay que decirlo aparte porque no es obvio: el título es a
   * la vez el mando y un elemento **enfocable**, y enfocarlo revela el grupo.
   * Con el ratón eso se deshace al retirar el cursor; **con teclado el foco se
   * queda en el propio botón**, así que sin esto el grupo no se cerraba JAMÁS y
   * `aria-expanded` respondía `"true"` justo después de que alguien lo pulsara
   * para cerrarlo. Un estado anunciado al revés es WCAG 4.1.2, y lo cazó una
   * auditoría el 2026-09-15 — con la prueba reescrita mirando para otro lado.
   */
  const alternarGrupo = (clave: string) => {
    /* R176 · Con clic, el título abre y cierra —un grupo a la vez— y el fijo
       NO se toca: es «dónde estás» y lleva el acento, abierto o cerrado. */
    if (conClic) {
      setAbiertoClic(abiertoClicAhora.current === clave ? null : clave);
      return;
    }
    const soltando = fijo === clave;
    setFijo(soltando ? null : clave);
    /* SOLTAR APAGA TAMBIÉN LOS DOS REVELADOS. Si no, el mando no hace nada
       visible: con el ratón encima —o con el foco en el propio botón, que es
       donde el teclado lo deja— el grupo seguiría revelado y `aria-expanded`
       seguiría diciendo `"true"` justo después de pulsarlo para cerrar.
       Vuelve a revelarse saliendo y volviendo a entrar, que es lo que
       significa soltar. */
    if (soltando) {
      setEnElCursor((c) => (c === clave ? null : c));
      setEnElFoco((f) => (f === clave ? null : f));
    }
  };

  const navegar = (e: React.MouseEvent, clave: string, href?: string) => {
    /* ELEGIR MUEVE EL FIJO, y el anterior se pliega solo. Se hace aquí y no
       solo derivándolo de `activa` porque el producto puede tardar en
       actualizarla —o no controlarla— y el menú no puede quedarse esperando. */
    const aqui = grupoDe(navegacion, clave);
    setFijo(aqui);
    // R176 · elegir abre el grupo de la nueva pantalla; plegado, cierra el panel.
    if (conClic) setAbiertoClic(plegado ? null : aqui);
    if (!onNavegar) return;
    e.preventDefault();
    onNavegar(clave, href);
  };

  // CINCO PESTAÑAS COMO MÁXIMO. A partir de ahí ni se leen las etiquetas ni se
  // aciertan con el pulgar, así que el resto entra en «Más». El recorte lo hace
  // el sistema y no cada proyecto: es una regla de uso, no una preferencia.
  const TOPE_PESTANAS = 5;
  const enApp = vista === 'app';
  const pestanas = enApp
    ? navegacion.length > TOPE_PESTANAS
      ? navegacion.slice(0, TOPE_PESTANAS - 1)
      : navegacion
    : [];
  const sobran = enApp ? navegacion.slice(pestanas.length) : [];

  return (
    // `app` Y `app-cascaron`, las DOS. Faltaba la primera, y es la que lleva el
    // `display: flex` que pone la lateral y el contenido uno al lado del otro.
    // Sin ella se apilaban: la lateral ocupaba todo el ancho y el contenido caía
    // bajo el pliegue. El catálogo emite las dos —`class="app app-cascaron"`— y
    // el componente solo emitía una: un olvido al portarlo, no una decisión.
    // Lo encontró Control Administrativos V2.0 montándolo.
    <div className={['app', 'app-cascaron', enApp ? 'app-marco' : '', altoCompleto ? 'app-alto' : ''].filter(Boolean).join(' ')}>
      {/* En `app` NO se dibujan ni la lateral ni el velo ni el botón de plegar.
          Se podrían ocultar con CSS —y la hoja lo hace—, pero entonces la
          garantía depende de que la hoja cargue: sin ella quedaría un botón
          que no hace nada dentro del recorrido del tabulador. Lo que no tiene
          función no se dibuja. */}
      {!enApp && (
      <aside className={['lat', plegado ? 'colapsado' : ''].filter(Boolean).join(' ')} ref={lateral}>
        <MarcaMenu
          titulo={titulo}
          logo={logo}
          logoCompacto={logoCompacto}
          plegado={plegado}
          href={hrefInicio}
          onIr={onNavegar ? () => onNavegar('inicio', hrefInicio) : undefined}
        />

        <nav className="lat-nav" aria-label="Navegación principal">
          {[...navegacion.filter((g) => !g.alPie), ...navegacion.filter((g) => g.alPie)].map((g) => {
            /* PLEGADO manda solo el cursor; el fijado NO abre, o al elegir
               una opción el panel flotante se reabriría solo. Es la misma
               condición que la barra del catálogo resuelve desde siempre. */
            const estaFijo = fijo === g.clave;
            /* R176 · con clic no hay revelados: abre lo que se pidió. */
            const revelado = enElCursor === g.clave || enElFoco === g.clave;
            const abierto = conClic
              ? abiertoClic === g.clave
              : (plegado ? revelado : (estaFijo || revelado));
            const tieneHijos = !!g.hijos?.length;
            const idHijos = `${id}-${g.clave}`;

            if (!tieneHijos) {
              return (
                <a
                  key={g.clave}
                  // `nav-al-pie` va tambien aqui: un grupo del pie puede no
                  // tener hijos —«Configuracion» suele ser una sola pantalla— y
                  // entonces se dibuja como enlace, no como grupo.
                  className={['nav-item', activa === g.clave ? 'activo' : '', g.alPie ? 'nav-al-pie' : ''].filter(Boolean).join(' ')}
                  href={g.href}
                  // `aria-current` y no solo el color: quien usa lector de
                  // pantalla no ve el sombreado, y saber dónde está es lo
                  // primero que necesita.
                  aria-current={activa === g.clave ? 'page' : undefined}
                  /* EL CARRIL PLEGADO NO PUEDE SER UNA FILA DE ICONOS MUDOS.
                     Plegada, `.nav-txt` no se ve y el `<svg>` va `aria-hidden`:
                     sin esto, una opcion SIN HIJOS no tenia rotulo de ninguna
                     clase —ni visual ni para un lector— y tampoco abre panel
                     flotante, que es lo que identifica a las que si los tienen.
                     El catalogo lo rotulaba con `title` desde siempre y el
                     componente NO EMITIA NINGUNO: la promesa se quedaba en la
                     demostracion. Lo midio el responsable pasando el raton el
                     2026-09-14. */
                  title={g.texto}
                  onClick={(e) => navegar(e, g.clave, g.href)}
                >
                  {g.icono && <span className="nav-ic" aria-hidden="true">{g.icono}</span>}
                  <span className="nav-txt">{g.texto}</span>
                </a>
              );
            }

            return (
              // R16 · la hoja abre el grupo con `.abierto` sobre `.nav-grupo`,
              // y el componente marcaba el estado con `hidden` sobre los hijos.
              // Dos piezas que no se hablaban: el grupo no se abria NUNCA.
              //
              // Y el `hidden` tampoco ocultaba, que es lo que lo hacia dificil
              // de ver: `.nav-hijos { display: grid }` gana a la regla
              // `[hidden] { display: none }` del navegador. Un grupo que ni se
              // abria ni se cerraba. Lo midio Control Administrativos V2.0 en el
              // navegador: 0px de alto sin la clase, 39,5px con ella.
              <div
                className={['nav-grupo', abierto ? 'abierto' : '',
                  // `.fijo` deja de ser una promesa muerta: la hoja la estiliza
                  // desde siempre y ningún producto podía activarla.
                  !plegado && estaFijo ? 'fijo' : '',
                  g.alPie ? 'nav-al-pie' : ''].filter(Boolean).join(' ')}
                key={g.clave}
                // Plegado, el panel flotante abre AL PASAR EL CURSOR y cierra al
                // salir CON MARGEN — ver `GRACIA_SALIDA`. El manejador va en el
                // grupo entero, no en el título: el panel es hijo del grupo, así
                // que entrar al panel no lo cierra.
                /* EN LOS DOS ESTADOS. Antes el cursor solo contaba plegado;
                   ahora es el gesto que revela un grupo también con el riel
                   extendido, que es lo que mantiene el menú corto. */
                /* R176 · con `abrirGrupos="clic"` no hay manejadores de cursor
                   ni de foco que abran: el grupo se abre solo cuando se pide. */
                onMouseEnter={conClic ? undefined : () => entraElCursor(g.clave)}
                onMouseLeave={conClic ? undefined : () => saleElCursor(g.clave)}
                // CON TECLADO NO HAY RATÓN. Sin esto, tabulando dentro de un
                // grupo plegado el panel no se abría nunca y sus opciones eran
                // inalcanzables. El catálogo lo hacía con focusin/focusout y la
                // entrega no lo llevaba.
                // Con teclado no hay ratón: enfocar dentro revela igual.
                onFocus={conClic ? undefined : () => entraElFoco(g.clave)}
                onBlur={(e) => {
                  // Solo si el foco SALE del grupo: moverse del título a una
                  // opción de dentro no puede cerrarlo.
                  if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
                  // R176 · enfocar no abre, pero SACAR el foco del panel
                  // flotante lo cierra, como hoy: un panel encima del contenido
                  // con el foco ya en otra parte es un panel olvidado.
                  // Solo hacia OTRO elemento: un `relatedTarget` nulo es un
                  // clic en una zona no enfocable del propio panel (Chrome
                  // suelta el foco al `<body>`) o cambiar de ventana, y
                  // ninguno de los dos es salir. El clic fuera ya lo cierra.
                  if (conClic) {
                    if (plegado && e.relatedTarget && abiertoClicAhora.current === g.clave) setAbiertoClic(null);
                  }
                  else saleElFoco(g.clave);
                }}
              >
                <button
                  className="nav-item nav-grupo-tit"
                  aria-expanded={abierto}
                  aria-controls={idHijos}
                  title={g.texto}
                  onClick={() => alternarGrupo(g.clave)}
                >
                  {/* `aria-hidden` TAMBIÉN AQUÍ: quien nombra es el rótulo. Lo
                      llevaba el del móvil y no el del carril, y el `aria-hidden`
                      del `<svg>` depende de que el producto pase un `<Icono>`. */}
                  {g.icono && <span className="nav-ic" aria-hidden="true">{g.icono}</span>}
                  <span className="nav-txt">{g.texto}</span>
                  <span className="nav-chev" aria-hidden="true"><Icono nombre="chevron" /></span>
                </button>

                {/* `hidden` y no desmontar: desmontar pierde el foco si estaba
                    dentro, y el lector anuncia un cambio de página que no hubo. */}
                <div className="nav-hijos" id={idHijos} hidden={!abierto}>
                  <div className="nav-hijos-in">
                    {/* Plegado, el panel flota lejos de su icono: sin este
                        título no dice DE QUÉ grupo son las opciones. La hoja lo
                        enseña solo bajo .colapsado; desplegado no existe. */}
                    <span className="nav-flot-tit">{g.texto}</span>
                    {g.hijos!.map((h) => {
                      // R42a · el TERCER nivel. Una opción con hijos es una
                      // RAMA plegable — el marcado que la hoja estiliza desde
                      // siempre y que el React no emitía.
                      if (h.hijos?.length) {
                        const ramaAbierta = ramas.has(h.clave);
                        const idNietos = `${id}-${h.clave}-nietos`;
                        return (
                          <div key={h.clave} className={['nav-rama', ramaAbierta ? 'abierta' : ''].filter(Boolean).join(' ')}>
                            <button
                              className="nav-hijo nav-rama-tit"
                              aria-expanded={ramaAbierta}
                              aria-controls={idNietos}
                              title={h.texto}
                              onClick={() => alternarRama(h.clave)}
                            >
                              {h.icono && <span className="nav-ic" aria-hidden="true">{h.icono}</span>}
                              <span className="nav-txt">{h.texto}</span>
                              <span className="nav-chev" aria-hidden="true"><Icono nombre="chevron" /></span>
                            </button>
                            {/* `hidden` COMO EN `.nav-hijos`, y no solo la clase:
                                sin él, `.nav-nietos[hidden]` viajaba en la hoja de
                                todos los productos SIN QUE NADIE PUDIERA ACTIVARLA
                                —la categoría de `.sel-caja.abierta`— y el tercer
                                nivel se cerraba de otra forma que el segundo. Lo
                                cazó una auditoría el 2026-09-14. */}
                            <div className="nav-nietos" id={idNietos} hidden={!ramaAbierta}>
                              <div className="nav-nietos-in">
                                {h.hijos.map((nieto) => (
                                  <a
                                    key={nieto.clave}
                                    className={['nav-nieto', activa === nieto.clave ? 'activo' : ''].filter(Boolean).join(' ')}
                                    href={nieto.href}
                                    aria-current={activa === nieto.clave ? 'page' : undefined}
                                    title={nieto.texto}
                                    onClick={(e) => navegar(e, nieto.clave, nieto.href)}
                                  >
                                    {nieto.icono && <span className="nav-ic" aria-hidden="true">{nieto.icono}</span>}
                                    <span className="nav-txt">{nieto.texto}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return (
                        <a
                          key={h.clave}
                          className={['nav-hijo', activa === h.clave ? 'activo' : ''].filter(Boolean).join(' ')}
                          href={h.href}
                          aria-current={activa === h.clave ? 'page' : undefined}
                          title={h.texto}
                          onClick={(e) => navegar(e, h.clave, h.href)}
                        >
                          {h.icono && <span className="nav-ic" aria-hidden="true">{h.icono}</span>}
                          <span className="nav-txt">{h.texto}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
        {/* R30: la identidad de la sesión, a la vista y en permanencia. En un
            producto con varios perfiles, saber quién está dentro de un vistazo
            evita operar con la sesión equivocada; el avatar de la barra lo dice
            solo tras un clic. Es EL MISMO Avatar que arriba —misma persona,
            mismo color, mismas iniciales— y con el lateral plegado el texto se
            va y queda el círculo, como el resto del lateral. */}
        <div className="lat-usuario">
          <Avatar id={usuario.id} nombre={usuario.nombre} foto={usuario.foto} tamano="m" />
          <div className="lat-user-txt">
            <span className="lat-user-nom">{usuario.nombre}</span>
            {usuario.correo && <span className="lat-user-mail">{usuario.correo}</span>}
          </div>
        </div>
      </aside>
      )}

      {/* El velo solo existe cuando el panel tapa el contenido. Cierra al
          pulsarlo, que es lo que espera cualquiera en pantalla estrecha. */}
      {!enApp && (
        <div className="velo" hidden={plegado} onClick={() => setPlegado(true)} aria-hidden="true" />
      )}

      <div className="app-main">
        <div className="top">
          {!enApp && (
            <button
              ref={plegarBtn}
              className="top-plegar"
              aria-expanded={!plegado}
              aria-label={plegado ? 'Desplegar menú' : 'Plegar menú'}
              onClick={() => setPlegado((v) => !v)}
            >
              {/* Un icono por vista: la hamburguesa es lo que se reconoce en un
                  teléfono; el de plegar panel no significa nada ahí. */}
              <span className="ic-escritorio"><Icono nombre="panelIzq" /></span>
              <span className="ic-movil"><Icono nombre="hamburguesa" /></span>
            </button>
          )}

          <div className="top-acciones">
            {accionesBarra}
            <MenuUsuario {...usuario}>{opcionesUsuario}</MenuUsuario>
          </div>
        </div>

        <main className="app-contenido">{children}</main>
      </div>

      {/* Lo que no cupo en las cinco pestañas. Se abre SOBRE las pestañas, no
          las sustituye: quien lo abre tiene que seguir viendo dónde estaba. */}
      {enApp && sobran.length > 0 && (
        <div className="app-lista" id="app-mas" hidden={!masAbierto}>
          {sobran.map((g) => (
            <a
              key={g.clave}
              className={['app-lista-it', activa === g.clave ? 'activo' : ''].filter(Boolean).join(' ')}
              href={g.href}
              aria-current={activa === g.clave ? 'page' : undefined}
              onClick={(e) => { setMasAbierto(false); navegar(e, g.clave, g.href); }}
            >
              {g.icono && <span className="nav-ic" aria-hidden="true">{g.icono}</span>}
              <span className="app-lista-tx">{g.texto}</span>
            </a>
          ))}
        </div>
      )}

      {enApp && (
        <nav className="app-tabs" aria-label="Secciones">
          {pestanas.map((g) => (
            <a
              key={g.clave}
              className={['app-tab', activa === g.clave ? 'activo' : ''].filter(Boolean).join(' ')}
              href={g.href}
              aria-current={activa === g.clave ? 'page' : undefined}
              onClick={(e) => navegar(e, g.clave, g.href)}
            >
              {g.icono && <span className="nav-ic" aria-hidden="true">{g.icono}</span>}
              <span className="app-tab-txt">{g.texto}</span>
            </a>
          ))}

          {sobran.length > 0 && (
            <button
              type="button"
              className={['app-tab', sobran.some((g) => g.clave === activa) ? 'activo' : ''].filter(Boolean).join(' ')}
              aria-expanded={masAbierto}
              aria-controls="app-mas"
              onClick={() => setMasAbierto((v) => !v)}
            >
              <span className="nav-ic" aria-hidden="true"><Icono nombre="mas" /></span>
              <span className="app-tab-txt">Más</span>
            </button>
          )}
        </nav>
      )}
    </div>
  );
}





