/**
 * TABLA DE DATOS
 *
 * El 80 % de la superficie del sistema, y lo que Control Administrativos V2.0
 * tuvo que reconstruir en 1.376 líneas mirando el catálogo.
 *
 * Trae el COMPORTAMIENTO, no solo el aspecto. Las cinco reglas que ellos
 * descubrieron pulsando —una prueba cada una, un día entero— están aquí
 * implementadas y probadas, con el número de regla de `comportamiento.md`:
 *
 *   R1 · «Filtros» despliega una fila dentro del <thead>, uno por columna
 *   R2 · al plegarla los valores se conservan
 *   R3 · el botón queda marcado mientras haya filtro
 *   R5 · al filtrar se vuelve a la página 1
 *   R7 · con una sola página no se pinta la paginación, pero el rango se queda
 *
 * Los estilos NO están aquí: vienen de `componentes.css`, que se extrae del
 * catálogo. Este archivo pone marcado y comportamiento; si además llevara
 * estilos, habría dos fuentes para lo mismo y divergirían.
 */

import { useMemo, useState, useId, useRef } from 'react';
import { Boton } from './Boton';
import { Campo, Selector } from './Campo';
import { Paginacion } from './Paginacion';
import { SeleccionMultiple } from './Interruptor';
import { Icono } from './Icono';

/* `process.env.NODE_ENV` se deja LITERAL: Vite y Next lo sustituyen al compilar y
   el aviso de desarrollo no llega a producción. Se declara aquí, con alcance
   de módulo, porque el módulo que nos instala compila este archivo con SU
   tsconfig y puede no cargar @types/node (TypeScript 7 no lo carga sin
   `types`). Una declaración global chocaría con la de @types/node. */
declare const process: { env: { NODE_ENV?: string } };

export type Columna<T> = {
  /** Clave estable. Se usa para ordenar, filtrar y ocultar. */
  clave: string;
  /** Encabezado visible. */
  titulo: string;
  /** Cómo se saca el valor de la fila. */
  valor: (fila: T) => string | number;
  /** Cómo se pinta. Por omisión, el valor tal cual. */
  pintar?: (fila: T) => React.ReactNode;
  /** ¿Se puede ordenar por esta columna? Por omisión, sí. */
  ordenable?: boolean;
  /** ¿Se puede filtrar por esta columna? Por omisión, sí. */
  filtrable?: boolean;
  /** R33 · dominio cerrado: las opciones posibles. Con esto el filtro es un
   *  SELECTOR y casa por IGUALDAD, no por texto contenido — quien teclea
   *  «vigente» recordando el sinónimo y no el literal concluye que no hay
   *  resultados, y «activo» está CONTENIDO en «inactivo». */
  opcionesFiltro?: string[];
  /** Alineación numérica a la derecha. */
  numerica?: boolean;
};

export type TablaDatosProps<T> = {
  columnas: Columna<T>[];
  filas: T[];
  /** Identificador estable de cada fila. Nunca el índice. */
  claveFila: (fila: T) => string;
  /** Título accesible de la tabla. Obligatorio: una tabla sin nombre no se
   *  puede distinguir de otra al navegar por regiones. */
  titulo: string;
  /** Tamaño de página inicial. El sistema ofrece 10 · 25 · 50 · todas. */
  porPagina?: number;
  /** Se llama al cambiar orden, filtros o página. Para persistir la
   *  preferencia donde corresponda —el perfil del usuario, no el navegador—. */
  alCambiar?: (estado: EstadoTabla) => void;
  /**
   * DÓNDE se ordena y se filtra.
   *
   *   `navegador` — sobre las filas recibidas. Vale cuando `filas` trae TODO.
   *   `servidor`  — la tabla no toca los datos: solo emite el estado por
   *                 `alCambiar` y pinta lo que le den.
   *
   * La distinción no es de rendimiento. Con paginación de servidor, ordenar en
   * el navegador ordena SOLO la página que se está viendo: el resultado parece
   * ordenado y no lo está. Lo midió Control Administrativos V2.0 en un registro
   * de asistencia que se exhibe ante inspección de trabajo — ahí una tabla que
   * miente tiene consecuencia legal.
   *
   * En `servidor` hay que pasar `total`, porque la tabla ya no puede contarlo.
   */
  modo?: 'navegador' | 'servidor';
  /** Obligatorio con `modo="servidor"`: cuántas filas hay EN TOTAL, no en esta
   *  página. Sin esto el pie diría «1–10 de 10» teniendo 380. */
  total?: number;
  /**
   * Columnas que no se pueden ocultar. La que identifica cada fila va aquí:
   * una tabla sin su identificador no identifica nada.
   *
   * R101 · **Si no se declara, es la primera.** Antes el valor por omisión era
   * «ninguna», y eso dejaba ocultar TODAS las columnas y quedarse con una tabla
   * de filas en blanco. La primera columna es, casi siempre, la que dice de
   * quién es la fila. Para renunciar a ello hay que decirlo:
   * `columnasSiempreVisibles={[]}`.
   *
   * R142 · SE LLAMABA `columnasFijas`, y el nombre era falso. Lo reportó
   * Control Administrativos V2.0: «fija» invita a suponer «fija al desplazar»,
   * que es lo que de verdad hace `anclarColumnas` — y con las dos props juntas
   * la confusión no se queda igual, se DUPLICA. `columnasSiempreVisibles` vive
   * además en la misma familia que `ocultas`/`onOcultas`, que es donde
   * conceptualmente estaba desde el principio.
   */
  columnasSiempreVisibles?: string[];
  /**
   * @deprecated Desde la v1.124.0 se llama `columnasSiempreVisibles`. **Nunca**
   * significó «fija al desplazar» — eso es `anclarColumnas`. Sigue funcionando,
   * avisa en desarrollo, y **quien no la pase no tiene que tocar nada**.
   */
  columnasFijas?: string[];
  /**
   * R142 · Cuántas de las primeras columnas quedan **ANCLADAS al desplazar en
   * horizontal**: se quedan quietas mientras el resto de la tabla pasa por
   * debajo. Lo pidió Control Administrativos V2.0 con 31, 22 y 76 columnas
   * sobre la mesa: una fila desplazada **no dice de quién es**.
   *
   * Por omisión **0**. Anclar repinta todas las tablas de todos los productos
   * —los fondos se mudan de la fila a la celda— y eso se pide, no se impone.
   *
   * EL TIPO ES `0 | 1` Y NO `number`, y es la parte honesta de esta prop.
   * Anclar la columna N necesita saber cuánto miden las N-1 de su izquierda, y
   * aquí los anchos los decide el contenido: `.tb td` es `white-space: nowrap`
   * y no hay `table-layout: fixed`. Para la primera, el desplazamiento es 0 —o
   * el ancho declarado de la columna N.º—, y eso es aritmética que la hoja sabe
   * escribir. Para la segunda hay que **medir en tiempo de ejecución**, y el
   * atributo `style` en línea está prohibido por el candado (§2.5.6). El día
   * que eso se resuelva, esto pasa a `0 | 1 | 2` sin romper a nadie. Prometer
   * `number` hoy sería publicar una API que no existe — que es el defecto que
   * la v1.122.0 acaba de cerrar en otro componente.
   *
   * Con `numerada`, la columna N.º se ancla **junto con ella**: una N.º que se
   * va por la izquierda mientras el nombre se queda deja la fila peor que antes.
   */
  anclarColumnas?: 0 | 1;
  /**
   * R156 · **Fila de totales, al pie.** La clave es la de la columna; lo que no
   * se declare se pinta vacío.
   *
   * **No entra en el orden, ni en los filtros, ni en la paginación**: resume
   * TODAS las filas, no la página que se está viendo. Con tres páginas de diez,
   * la fila es la misma en las tres.
   *
   * **La aporta la pantalla, no la calcula el componente.** Quien sabe qué
   * suma es quien tiene los datos: un «1 a 6 m 12 d» de tiempo laborado no es
   * la suma de una columna, es una cuenta de calendario. El componente la pinta
   * alineada con sus columnas y se aparta.
   *
   * POR QUÉ ES UNA FILA Y NO UN BLOQUE DEBAJO. Lo pidió Control Administrativos
   * tras cortarlo el dueño con una frase que vale como regla: *«colocarlo
   * dentro de la tabla pero no como una fila de la tabla es romper el
   * componente tabla»*. Dentro del cuadro y sin alinear con las columnas
   * **parece** de la tabla sin serlo; fuera del cuadro no rompe nada pero queda
   * suelto del dato que resume. Va en `<tfoot>`, que es donde el HTML dice que
   * va un resumen de tabla, y por eso un lector lo anuncia como lo que es.
   *
   * Si una columna congelada (`anclarColumnas`) coincide con una celda de
   * totales, esa celda **se congela con ella**: si no, el total se despegaría
   * de su columna justo al desplazar, que es cuando hace falta.
   */
  totales?: Partial<Record<string, React.ReactNode>>;
  /**
   * R101 · El orden con el que arranca la tabla.
   *
   * Si no se declara, en modo navegador arranca ordenada **por la primera
   * columna ordenable, ascendente**. Sin esto, el orden inicial era el de
   * llegada de la consulta — que para quien mira la pantalla no es ningún
   * orden, y hace que dos cargas de los mismos datos se vean distintas.
   *
   * En `servidor` NO se impone nada: allí la tabla no puede ordenar, así que
   * pintar la flecha sin que el backend haya ordenado sería mentir. Si el
   * producto ordena en su consulta, lo declara aquí y la cabecera lo refleja.
   *
   * `null` arranca sin orden.
   */
  ordenInicial?: { clave: string; dir: 'asc' | 'desc' } | null;
  /** R31 · columnas ocultas, CONTROLADAS. La elección de columnas es una
   *  preferencia de la persona, y una que no persiste no es una preferencia:
   *  con la pareja `ocultas`/`onOcultas` el producto la siembra al montar
   *  desde el perfil y la guarda al cambiar. Sin pasarla, la tabla se la
   *  gestiona sola, como siempre. */
  ocultas?: string[];
  onOcultas?: (ocultas: string[]) => void;
  /** R32 · acciones del producto en la barra —exportar, imprimir, por lotes—
   *  junto a «Filtros» y «Columnas». Solo el sitio: el comportamiento es del
   *  producto. Sin ranura, el CSV de cada consumidor flota encima de la
   *  tarjeta y se nota que no pertenece. */
  acciones?: React.ReactNode;
  /** R34 · el sustantivo del recuento: «38 trabajadores» dice qué se cuenta;
   *  «38 filas» solo dice que hay una tabla. En plural. */
  sustantivo?: string;
  /** R34 · la búsqueda global de la barra. Viene puesta, como en el catálogo;
   *  `false` la quita cuando el producto tiene su propio buscador. */
  buscable?: boolean;
  /** R34 · la columna N.º, localizadora y CONTINUA entre páginas («¿cuál era?
   *  la 34») . Viene puesta, como en el catálogo. */
  numerada?: boolean;
};

export type EstadoTabla = {
  orden: { clave: string; dir: 'asc' | 'desc' } | null;
  filtros: Record<string, string>;
  /** R34 · la búsqueda global. En `servidor`, quien consulta la aplica. */
  busqueda: string;
  pagina: number;
  /** 0 significa «todas». */
  porPagina: number;
};

const SIN_FILTRO = '';

/** Comparación que no depende del idioma del navegador para los números. */
function comparar(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), 'es', { numeric: true, sensitivity: 'base' });
}

/** Sin tildes y en minúsculas: «jose» tiene que encontrar «José». */
const normalizar = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function TablaDatos<T>({
  columnas,
  filas,
  claveFila,
  titulo,
  porPagina: porPaginaInicial = 10,
  alCambiar,
  modo = 'navegador',
  total,
  columnasSiempreVisibles: siempreVisiblesFuera,
  columnasFijas: columnasFijasFuera,
  anclarColumnas = 0,
  totales,
  ordenInicial,
  ocultas: ocultasFuera,
  onOcultas,
  acciones,
  sustantivo = 'filas',
  buscable = true,
  numerada = true,
}: TablaDatosProps<T>) {
  if (process.env.NODE_ENV !== 'production' && modo === 'servidor' && total === undefined) {
    console.warn(
      'TablaDatos: con modo="servidor" hace falta `total`. Sin él el pie cuenta ' +
      'solo la página recibida y dice un número que no es.'
    );
  }
  const id = useId();
  /** Para que el aviso de deprecación salga una vez y no una por render. */
  const yaAvisado = useRef(false);
  // R101 · El orden de arranque. Se calcula una vez —es «inicial»— y por eso
  // va como función: `useState(fn)` no lo recalcula en cada render.
  const [orden, setOrden] = useState<EstadoTabla['orden']>(() => {
    if (ordenInicial !== undefined) return ordenInicial;
    if (modo === 'servidor') return null;
    const primera = columnas.find((c) => c.ordenable !== false);
    return primera ? { clave: primera.clave, dir: 'asc' } : null;
  });
  const [filtros, setFiltros] = useState<Record<string, string>>({});
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina] = useState(1);
  const [porPagina, setPorPagina] = useState(porPaginaInicial);
  // R1/R2 · plegar la fila de filtros NO borra los valores: son dos estados
  // distintos a propósito. Plegar es dejar de ver el control, no dejar de
  // filtrar.
  const [filtrosVisibles, setFiltrosVisibles] = useState(false);
  // R5 · qué columnas se ven. Arranca con todas: ocultar por omisión esconde
  // datos que nadie pidió esconder.
  // R31 · y CONTROLABLE desde fuera, con el mismo patrón que el plegado del
  // marco: si el producto pasa `ocultas`, esa es la verdad y aquí no se
  // duplica; si no la pasa, la tabla se la gestiona sola.
  const [ocultasDentro, setOcultasDentro] = useState<Set<string>>(new Set());
  const ocultas = ocultasFuera !== undefined ? new Set(ocultasFuera) : ocultasDentro;
  const setOcultas = (s: Set<string>) => {
    if (ocultasFuera === undefined) setOcultasDentro(s);
    onOcultas?.([...s]);
  };
  const [columnasAbierto, setColumnasAbierto] = useState(false);

  // Una columna SIEMPRE VISIBLE no se puede quitar. No es un tope —cuántos
  // datos quiere ver cada persona es decisión suya— es un mínimo: una tabla sin
  // la columna que identifica cada fila no identifica nada.
  // R101 · Sin declarar, la primera columna. `[]` es renunciar a ello DICIÉNDOLO.
  //
  // R142 · EL ALIAS VIEJO SIGUE VIVO, y las dos juntas con valores distintos
  // FALLAN A PROPÓSITO: dos verdades no son una migración a medias, son un
  // defecto que se descubre cuando alguien oculta una columna en producción.
  if (process.env.NODE_ENV !== 'production' && columnasFijasFuera !== undefined) {
    if (siempreVisiblesFuera !== undefined
        && [...siempreVisiblesFuera].sort().join('|') !== [...columnasFijasFuera].sort().join('|')) {
      throw new Error(
        'TablaDatos: `columnasFijas` y `columnasSiempreVisibles` dicen cosas distintas. ' +
        'Son la misma prop con dos nombres: deje solo `columnasSiempreVisibles`.'
      );
    }
    /* UNA VEZ POR MONTAJE, no una por render. Medido por una auditoría: tres
       pulsaciones en el buscador daban cuatro avisos, así que un producto que
       use el alias inunda la consola en proporción a lo que se use la tabla —y
       un aviso que ensordece es un aviso que se filtra—. */
    if (!yaAvisado.current) {
      yaAvisado.current = true;
      console.warn(
        'TablaDatos: `columnasFijas` pasa a llamarse `columnasSiempreVisibles` desde la ' +
        'v1.124.0. Nunca significó «fija al desplazar» — eso es `anclarColumnas`. ' +
        'Sigue funcionando; el cambio es de una palabra.'
      );
    }
  }
  const columnasSiempreVisibles =
    siempreVisiblesFuera ?? columnasFijasFuera ?? (columnas[0] ? [columnas[0].clave] : []);
  const esSiempreVisible = (clave: string) => columnasSiempreVisibles.includes(clave);
  const visiblesCols = columnas.filter((c) => !ocultas.has(c.clave) || esSiempreVisible(c.clave));

  /**
   * R142 · QUÉ CELDAS SE ANCLAN, y la clase que le toca a cada una.
   *
   *   `tb-ancla`      se queda quieta al desplazar, y lleva fondo propio
   *   `tb-ancla-x`    además, desplazada el ancho de la columna N.º
   *   `tb-ancla-fin`  es la ÚLTIMA anclada: dibuja el separador
   *
   * Sin `tb-ancla-fin` en una sola celda, el separador saldría también entre la
   * N.º y el nombre, que no es donde el bloque acaba. Y la primera anclada —la
   * que NO lleva `tb-ancla-x`— es la que se lleva el filete del hover: en su
   * sitio de siempre, el borde izquierdo de la fila, queda tapado en cuanto
   * alguien desplaza.
   */
  const anclada = anclarColumnas === 1;
  const claveAnclada = anclada ? visiblesCols[0]?.clave : undefined;
  /** ¿Es ESTA la columna anclada? */
  const esLaAnclada = (clave: string) => anclada && clave === claveAnclada;
  /** La N.º solo es la ÚLTIMA anclada si no queda ninguna columna detrás. */
  const indiceEsFin = anclada && claveAnclada === undefined;

  /*
   * LAS CLASES SE ESCRIBEN COMO LITERALES DENTRO DEL ARRAY, y no salen de una
   * función que las componga. No es estilo: los candados de este repositorio
   * —promesa muerta, empate, atributo— leen el JSX ESTÁTICAMENTE, buscando
   * `className={[...]}` con literales dentro. Una función que devuelva la
   * cadena ya montada deja a todos ciegos, y el primer síntoma es un candado
   * que sale VERDE porque no ve nada. Se probó y pasó: el de la promesa muerta
   * dio por muerta una regla que sí se emitía.
   */
  /*
   * SE LLAMA CON UN ARRAY, y eso no es estética: `className={[...]}` es
   * EXACTAMENTE la forma que los candados estáticos de este repositorio buscan
   * —promesa muerta, empate, atributo—. Una lista de argumentos sueltos los
   * deja ciegos, y el primer síntoma es un candado que sale VERDE porque no ve
   * nada. Se probó y pasó: el de la promesa muerta dio por muerta una regla que
   * sí se emitía.
   */
  const clase = (xs: (string | false | undefined)[]) =>
    xs.filter(Boolean).join(' ') || undefined;


  const hayFiltro = Object.values(filtros).some((v) => v !== SIN_FILTRO);

  const avisar = (parcial: Partial<EstadoTabla>) =>
    alCambiar?.({ orden, filtros, busqueda, pagina, porPagina, ...parcial });

  const filtradas = useMemo(() => {
    // En `servidor` la tabla NO toca los datos: filtrar aquí sobre la página
    // recibida es justo el error que este modo existe para impedir.
    if (modo === 'servidor') return filas;
    const activos = Object.entries(filtros).filter(([, v]) => v !== SIN_FILTRO);
    const busca = normalizar(busqueda.trim());
    if (!activos.length && !busca) return filas;
    return filas.filter((fila) => {
      // R34 · la búsqueda global mira TODAS las columnas: es para cuando no se
      // sabe en cuál está lo que se busca. Se suma a los filtros, no los pisa.
      if (busca && !columnas.some((c) => normalizar(String(c.valor(fila))).includes(busca))) return false;
      return activos.every(([clave, texto]) => {
        const col = columnas.find((c) => c.clave === clave);
        if (!col) return true;
        // R33 · dominio cerrado casa por IGUALDAD: con inclusión, elegir
        // «Activo» en el selector devolvería también los «Inactivo».
        return col.opcionesFiltro
          ? normalizar(String(col.valor(fila))) === normalizar(texto)
          : normalizar(String(col.valor(fila))).includes(normalizar(texto));
      });
    });
  }, [filas, filtros, busqueda, columnas, modo]);

  const ordenadas = useMemo(() => {
    if (modo === 'servidor') return filtradas;
    if (!orden) return filtradas;
    const col = columnas.find((c) => c.clave === orden.clave);
    if (!col) return filtradas;
    const copia = [...filtradas];
    copia.sort((a, b) => {
      const r = comparar(col.valor(a), col.valor(b));
      return orden.dir === 'asc' ? r : -r;
    });
    return copia;
  }, [filtradas, orden, columnas, modo]);

  // En `servidor` el total lo dice quien consulta; en `navegador` lo cuenta la
  // tabla. Y en `servidor` NO se recorta: lo recibido ES la página.
  const cuantas = modo === 'servidor' ? (total ?? filas.length) : ordenadas.length;
  // R34 · porPagina 0 es «Todas»: una página con todo dentro.
  const tam = porPagina > 0 ? porPagina : Math.max(cuantas, 1);
  const totalPaginas = Math.max(1, Math.ceil(cuantas / tam));
  const paginaSegura = Math.min(pagina, totalPaginas);
  const visibles = modo === 'servidor'
    ? ordenadas
    : ordenadas.slice((paginaSegura - 1) * tam, paginaSegura * tam);

  const desde = cuantas === 0 ? 0 : (paginaSegura - 1) * tam + 1;
  const hasta = Math.min(paginaSegura * tam, cuantas);
  // R34 · «X de Y trabajadores» siempre que haya criba, aunque X sea igual que
  // Y: un filtro que no descarta nada parece no haber hecho nada.
  const hayCriba = hayFiltro || busqueda.trim() !== '';
  const totalSinCriba = modo === 'servidor' ? (total ?? filas.length) : filas.length;
  const conteo = hayCriba ? `${cuantas} de ${totalSinCriba} ${sustantivo}` : `${cuantas} ${sustantivo}`;

  function cambiarOrden(clave: string) {
    // R13 · ordenar no cambia de página ni pierde los filtros.
    const dir = orden?.clave === clave && orden.dir === 'asc' ? 'desc' : 'asc';
    const nuevo = { clave, dir } as const;
    setOrden(nuevo);
    avisar({ orden: nuevo });
  }

  function cambiarFiltro(clave: string, texto: string) {
    const nuevos = { ...filtros, [clave]: texto };
    setFiltros(nuevos);
    // R5 · al filtrar se vuelve a la página 1. Quedarse en la página 7 de un
    // resultado que ahora tiene 2 muestra una tabla vacía que parece un fallo.
    setPagina(1);
    avisar({ filtros: nuevos, pagina: 1 });
  }

  /** Suelta UN criterio desde la tira. Vuelve a la página 1 por lo mismo que
   *  al ponerlo: el resultado cambia de tamaño. */
  function quitarFiltro(clave: string) {
    const nuevos = { ...filtros, [clave]: SIN_FILTRO };
    setFiltros(nuevos);
    setPagina(1);
    avisar({ filtros: nuevos, pagina: 1 });
  }

  /** Los suelta todos, búsqueda incluida: la tira los lista juntos, así que
   *  «Quitar todos» tiene que quitar todo lo que la tira enseña. */
  function quitarTodo() {
    setFiltros({});
    setBusqueda('');
    setPagina(1);
    avisar({ filtros: {}, busqueda: '', pagina: 1 });
  }

  return (
    /**
     * R49 · LA BARRA Y EL PIE NO SE DESPLAZAN. SOLO LA TABLA.
     *
     * `.tb-envoltura` es **el deslizador de la tabla**, y aquí envolvía el
     * componente ENTERO: barra, tira de filtros, tabla y pie dentro del mismo
     * `overflow-x`. Con una tabla ancha, arrastrar la barra horizontal se
     * llevaba por delante el buscador, el «Mostrar», el recuento, Filtros,
     * Columnas, CSV, el rango y la paginación — todo lo que hay que poder
     * alcanzar MIENTRAS se mira una columna de la derecha.
     *
     * El catálogo nunca lo hizo así: allí `.tb-barra`, `.tb-activos`,
     * `.tb-envoltura` y `.tb-pie` son HERMANOS, y solo la envoltura desliza.
     * Otra vez la entrega y la promesa contando cosas distintas — y esta no la
     * veía ningún candado, porque el de la promesa compara la cascada sobre el
     * marcado del CATÁLOGO y nunca mira el árbol que emite el componente.
     *
     * Lo reportó el responsable: «al desplazar la barra horizontal que se crea,
     * que solo se desplace la fila de nombres y las filas de datos».
     */
    <div className="tb-bloque">
      {/* R34 · la barra ES la del catálogo: buscar + Mostrar + recuento a la
          izquierda, mandos con icono a la derecha. La promesa y la entrega no
          pueden contarse distinto. */}
      <div className="tb-barra">
        <div className="tb-barra-izq">
          {buscable && (
            /* No es un <Campo> a propósito: la barra usa la etiqueta mini
               visible del catálogo (tb-mini), no el grupo de formulario. El
               <label> envolvente da el nombre accesible de forma nativa. */
            <label className="tb-mini tb-buscar">
              <span>Buscar en toda la tabla</span>
              {/* Con lupa a propósito: aquí se BUSCA en toda la tabla, no se
                  elige de una lista. Es el caso para el que la lupa existe. */}
              <span className="sel-caja sel-con-lupa">
                <span className="sel-lupa"><Icono nombre="lupa" /></span>
                <input
                  className="campo sel-in"
                  autoComplete="off"
                  placeholder={`${columnas.slice(0, 3).map((c) => c.titulo).join(', ')}…`}
                  value={busqueda}
                  onChange={(e) => {
                    setBusqueda(e.target.value);
                    // R5 · toda criba vuelve a la página 1.
                    setPagina(1);
                    avisar({ busqueda: e.target.value, pagina: 1 });
                  }}
                />
              </span>
            </label>
          )}
          <label className="tb-mini">
            <span>Mostrar</span>
            <select
              className="campo"
              value={porPagina}
              onChange={(e) => {
                const n = Number(e.target.value);
                setPorPagina(n);
                setPagina(1);
                avisar({ porPagina: n, pagina: 1 });
              }}
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="0">Todas</option>
            </select>
          </label>
          <span className="tb-conteo">{conteo}</span>
        </div>
        <div className="tb-barra-der">
          <Boton
            variante="neutra"
            /* R3 · el botón queda marcado mientras haya filtro: con la fila
               plegada nada más lo indicaría, y una tabla filtrada que parece
               completa es un error de lectura. */
            className={['btn-ic', hayFiltro ? 'activo' : ''].filter(Boolean).join(' ')}
            aria-expanded={filtrosVisibles}
            aria-controls={`${id}-filtros`}
            onClick={() => setFiltrosVisibles((v) => !v)}
          >
            <Icono nombre="filtro" />
            Filtros
          </Boton>

          {/* R5 · elegir columnas. Se compone con SeleccionMultiple, que ya
              existe: un panel de casillas escrito aquí seria el mismo control
              con otro nombre. */}
          <Boton
            variante="neutra"
            className="btn-ic"
            aria-expanded={columnasAbierto}
            aria-controls={`${id}-columnas`}
            onClick={() => setColumnasAbierto((v) => !v)}
          >
            <Icono nombre="columnas" />
            Columnas
          </Boton>
          {/* R32 · la ranura del producto, donde el catálogo pone su CSV.
              Solo el sitio — el comportamiento es de quien la llena. */}
          {acciones}
        </div>
      </div>

      <div id={`${id}-columnas`} className="tb-columnas" hidden={!columnasAbierto}>
        <SeleccionMultiple
          titulo="Columnas visibles"
          opciones={columnas.map((c) => ({
            valor: c.clave,
            texto: c.titulo,
            ayuda: esSiempreVisible(c.clave) ? 'Identifica la fila: no se puede quitar' : undefined,
            deshabilitada: esSiempreVisible(c.clave),
          }))}
          valores={visiblesCols.map((c) => c.clave)}
          // R101 · Las fijas se reponen SIEMPRE, ADEMÁS de ir deshabilitadas.
          // No es redundancia: el `disabled` evita el gesto inútil —antes la
          // casilla se desmarcaba y la columna seguía ahí, que es un control
          // que miente— y esta línea protege el dato, porque un `disabled` se
          // quita desde el inspector. Antes solo estaba lo segundo.
          onCambio={(elegidas) =>
            setOcultas(new Set(columnas.filter((c) => !elegidas.includes(c.clave) && !esSiempreVisible(c.clave)).map((c) => c.clave)))
          }
        />
      </div>

      {/* R4 · los filtros puestos se listan encima: el botón dice «hay
          filtros», esta tira dice CUÁLES.

          Y CADA UNO SE QUITA DESDE AQUÍ. Esto se entregaba a medias: la tira
          pintaba un `Chip` por filtro y nada más, así que en el producto se
          veía la banda azul —que es el fondo de `.tb-activos`, no un chip— con
          el valor dentro pero SIN la × para quitarlo. Lo reportó el
          responsable. Un listado de lo que está filtrando que no deja
          desfiltrar obliga a volver a abrir la fila de filtros y borrar a mano
          el que se quiera soltar.

          Se usa el marcado que el catálogo promete —`.tb-act` con su
          `.tb-act-x`— y no `Chip`: un chip es un estado, esto es un criterio
          puesto que se puede retirar. Llevan cosas distintas dentro y una de
          ellas es un botón. */}
      <div className="tb-activos" hidden={!hayCriba}>
        {busqueda.trim() !== '' && (
          <span className="tb-act">
            Busca: <b>{busqueda}</b>
            <button
              type="button"
              className="tb-act-x"
              aria-label="Quitar búsqueda"
              onClick={() => { setBusqueda(''); setPagina(1); avisar({ busqueda: '', pagina: 1 }); }}
            >
              <Icono nombre="cerrar" tam="etiqueta" />
            </button>
          </span>
        )}
        {Object.entries(filtros)
          .filter(([, v]) => v !== SIN_FILTRO)
          .map(([clave, v]) => {
            const col = columnas.find((c) => c.clave === clave);
            return (
              <span className="tb-act" key={clave}>
                {col?.titulo}: <b>{v}</b>
                {/* El nombre de la columna va en el rótulo: con cuatro filtros
                    puestos, cuatro «Quitar» iguales no dicen cuál se llevan. */}
                <button
                  type="button"
                  className="tb-act-x"
                  aria-label={`Quitar filtro de ${col?.titulo ?? clave}`}
                  onClick={() => quitarFiltro(clave)}
                >
                  <Icono nombre="cerrar" tam="etiqueta" />
                </button>
              </span>
            );
          })}
        <button type="button" className="tb-act-todo" onClick={quitarTodo}>
          Quitar todos
        </button>
      </div>

      {/* Lo ÚNICO que desliza. La cabecera va dentro a propósito: las columnas
          y sus datos tienen que moverse juntos o dejan de estar alineados.

          Y ES ALCANZABLE CON TECLADO. El contrato lo exige desde siempre —«con
          `tabindex="0"` para que el desplazamiento también se alcance con
          teclado»— y aquí iba un `div` a secas: a ancho estrecho la tabla se
          desplazaba y quien no usa ratón no podía moverla. SC 2.1.1. Lo destapó
          una prueba nueva de la regla transversal 4, escrita porque el candado
          del contrato daba esa regla por probada casando su número con una
          prueba de «Filtros» que no tenía nada que ver.
          Lleva `role="region"` y nombre: un marco enfocable sin nombre es una
          parada del tabulador que no dice qué es. */}
      <div
        className="tb-envoltura"
        tabIndex={0}
        role="region"
        aria-label={`${titulo}, contenido desplazable`}
      >
      <table className="tb" aria-label={titulo}>
        <thead>
          <tr>
            {/* R34 · N.º localizadora y CONTINUA entre páginas: «era la 34»
                sigue siendo la 34 en la página 4. No ordena ni filtra: no es
                un dato, es un dedo puesto en la fila. */}
            {numerada && (
              <th scope="col" className={clase([
                'tb-th', 'tb-th-indice', anclada && 'tb-ancla', indiceEsFin && 'tb-ancla-fin'])}>
                <span className="tb-th-txt tb-num">N.º</span>
              </th>
            )}
            {visiblesCols.map((col) => {
              const activa = orden?.clave === col.clave;
              const ordenable = col.ordenable !== false;
              return (
                <th
                  key={col.clave}
                  scope="col"
                  className={clase([
                    'tb-th',
                    esLaAnclada(col.clave) && 'tb-ancla',
                    esLaAnclada(col.clave) && numerada && 'tb-ancla-x',
                    esLaAnclada(col.clave) && 'tb-ancla-fin'])}
                  /* R11 · aria-sort en el <th>, y el disparador es un <button>
                     de verdad dentro. Un <th> con onClick no se anuncia ni se
                     alcanza con teclado. */
                  aria-sort={activa ? (orden!.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  {ordenable ? (
                    <button type="button" className="tb-th-btn" onClick={() => cambiarOrden(col.clave)}>
                      <span className="tb-th-txt">{col.titulo}</span>
                      {/* R12 · flecha ADEMÁS de color: SC 1.4.1. */}
                      <span className="tb-th-flecha" aria-hidden="true">
                        {activa ? (orden!.dir === 'asc' ? '↑' : '↓') : ''}
                      </span>
                    </button>
                  ) : (
                    <span className="tb-th-txt">{col.titulo}</span>
                  )}
                </th>
              );
            })}
          </tr>
          {/* R1 · la fila de filtros va DENTRO del <thead>, uno por columna: el
              filtro vive sobre la columna que filtra o hay que recordar cuál
              era cuál. */}
          <tr id={`${id}-filtros`} className="tb-fila-filtros" hidden={!filtrosVisibles}>
            {numerada && (
              <td className={clase([
                'tb-f-celda', anclada && 'tb-ancla', indiceEsFin && 'tb-ancla-fin'])} />
            )}
            {/* `td` y no `th`: una celda de filtro NO es un encabezado de
                columna. Con `th` cada columna se anunciaba DOS VECES —«Horas» y
                «Filtrar por Horas»— y quien navega por encabezados tenía que
                pasar por el doble de paradas. Se vio al ponerle etiqueta de
                verdad: antes el `aria-label` del input no subía al `th` y el
                defecto quedaba tapado.
                Y la clase es la que el catálogo estiliza; el componente no la
                ponía, así que la fila salía sin fondo ni relleno. */}
            {visiblesCols.map((col) => (
              <td key={col.clave} className={clase([
                'tb-f-celda',
                esLaAnclada(col.clave) && 'tb-ancla',
                esLaAnclada(col.clave) && numerada && 'tb-ancla-x',
                esLaAnclada(col.clave) && 'tb-ancla-fin'])}>
                {col.filtrable !== false && (
                  // R33 · dominio cerrado: se ELIGE, no se adivina el literal.
                  // Se compone con Selector, que ya existe; texto libre para
                  // el resto, como siempre.
                  col.opcionesFiltro ? (
                    <Selector
                      etiqueta={`Filtrar por ${col.titulo}`}
                      etiquetaOculta
                      opciones={col.opcionesFiltro.map((o) => ({ valor: o, texto: o }))}
                      vacio="Todas"
                      value={filtros[col.clave] ?? SIN_FILTRO}
                      onChange={(e) => cambiarFiltro(col.clave, e.target.value)}
                    />
                  ) : (
                    <Campo
                      etiqueta={`Filtrar por ${col.titulo}`}
                      etiquetaOculta
                      type="text"
                      value={filtros[col.clave] ?? SIN_FILTRO}
                      onChange={(e) => cambiarFiltro(col.clave, e.target.value)}
                    />
                  )
                )}
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibles.map((fila, i) => (
            <tr key={claveFila(fila)} className={i % 2 === 1 ? 'tb-alt' : undefined}>
              {numerada && (
                <td className={clase([
                  'tb-indice', 'mono', anclada && 'tb-ancla', indiceEsFin && 'tb-ancla-fin'])}>
                  {(paginaSegura - 1) * tam + i + 1}
                </td>
              )}
              {visiblesCols.map((col) => (
                <td key={col.clave} className={clase([
                  col.numerica && 'tb-num',
                  esLaAnclada(col.clave) && 'tb-ancla',
                  esLaAnclada(col.clave) && numerada && 'tb-ancla-x',
                  esLaAnclada(col.clave) && 'tb-ancla-fin'])}>
                  {col.pintar ? col.pintar(fila) : col.valor(fila)}
                </td>
              ))}
            </tr>
          ))}
          {/* El vacío DICE POR QUÉ y da la salida. El catálogo lo tenía y el
              componente no: cero filas dejaba solo encabezados, y una tabla
              filtrada a vacío parece un fallo. El encabezado se queda — dice
              qué columnas habría. */}
          {visibles.length === 0 && (
            <tr>
              <td colSpan={visiblesCols.length + (numerada ? 1 : 0)} className="tb-vacio">
                <strong>Sin resultados.</strong><br />
                {hayFiltro ? (
                  <>
                    Prueba con menos filtros, o{' '}
                    <button
                      type="button"
                      className="tb-vacio-quitar"
                      onClick={() => {
                        setFiltros({});
                        setPagina(1);
                        avisar({ filtros: {}, pagina: 1 });
                      }}
                    >
                      quítalos todos
                    </button>.
                  </>
                ) : (
                  'No hay datos registrados todavía.'
                )}
              </td>
            </tr>
          )}
        </tbody>
        {/* R156 · LOS TOTALES VAN EN `tfoot`, que es donde el HTML dice que va
            el resumen de una tabla: así un lector lo anuncia como resumen y no
            como una fila más, y no hay que explicarle a nadie que esa fila es
            distinta. Fuera del `tbody` no la toca el orden, ni el filtro, ni la
            paginación — no porque se le haga una excepción, sino porque no está
            donde se aplican. */}
        {totales && visiblesCols.some((c) => totales[c.clave] !== undefined) && (
          <tfoot className="tb-totales">
            <tr>
              {numerada && (
                <td className={clase([
                  'tb-indice', anclada && 'tb-ancla', indiceEsFin && 'tb-ancla-fin'])} />
              )}
              {visiblesCols.map((col) => (
                <td key={col.clave} className={clase([
                  col.numerica && 'tb-num',
                  esLaAnclada(col.clave) && 'tb-ancla',
                  esLaAnclada(col.clave) && numerada && 'tb-ancla-x',
                  esLaAnclada(col.clave) && 'tb-ancla-fin'])}>
                  {totales[col.clave]}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
      </div>

      {/* R34 · el pie del catálogo: rango a la izquierda, paginación a la
          derecha. El «Mostrar» ya no va aquí — vive arriba, en la barra. */}
      <div className="tb-pie">
        <span className="tb-rango">
          {/* R7 · el rango se queda aunque no haya paginación. */}
          {cuantas === 0 ? '0 de 0' : `${desde}–${hasta} de ${cuantas}`}
        </span>
        {/* Se IMPORTA Paginacion en vez de rehacerla. Estaban las dos: 38
            líneas aquí que reproducían lo que `Paginacion compacta` ya hacía,
            clase por clase. Copiar el aspecto no copia el resto —`aria-current`
            en la página en curso, la ventana con elipsis, la regla de no
            pintarse con una sola página— y el día que la paginación mejore, la
            de la tabla se queda como está. */}
        <div className="tb-pag">
          <Paginacion
            compacta
            de={titulo}
            pagina={paginaSegura}
            totalPaginas={totalPaginas}
            onPagina={(n) => { setPagina(n); avisar({ pagina: n }); }}
          />
        </div>
      </div>
    </div>
  );
}
