/**
 * ÁRBOL DESPLEGABLE (R187)
 *
 * Ramas que se abren y, dentro, hojas y más ramas, sin límite de niveles. Nació
 * para el organigrama: un área es una rama y una plaza es una hoja, que también
 * se abre para enseñar contenido libre (las personas que la ocupan).
 *
 * QUÉ ESTÁ ABIERTO LO DECIDE LA PANTALLA. `abiertos` es la lista de ids y
 * `onCambio` la devuelve entera: así una búsqueda puede abrir la rama de su
 * resultado y lo abierto se puede recordar. La pieza no guarda ese estado.
 *
 * NO SE PINTA LO CERRADO. Los hijos de un nodo cerrado no están en el
 * documento: un árbol de quinientas hojas arranca con su primer nivel y nada
 * más. Por eso todo `treeitem` presente es visible, y el teclado recorre el
 * documento tal cual.
 *
 * EL NOMBRE ACCESIBLE SE ESCRIBE, no se hereda: un `treeitem` que contiene a
 * sus hijos se llamaría como todo su subárbol. Cada nodo se nombra con lo que
 * muestra su cabecera —código, título, resumen, chips, valor—, y por eso esos
 * datos son texto y no nodos de React.
 */
import { Children, createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Boton } from './Boton';
import { Chip, type TonoChip } from './Chip';
import { Icono } from './Icono';

export type ChipArbol = { tono?: TonoChip; texto: string };

type ContextoArbol = {
  abiertos: ReadonlySet<string>;
  activo: string | null;
  alternar: (id: string) => void;
  activar: (id: string) => void;
};

const Contexto = createContext<ContextoArbol | null>(null);
const Nivel = createContext(1);

export type ArbolProps = {
  /** El nombre del árbol para el lector de pantalla: «Organigrama». */
  etiqueta: string;
  /** Los ids de los nodos abiertos. Vacío: solo el primer nivel a la vista. */
  abiertos: readonly string[];
  /** Recibe la lista nueva, entera, cada vez que se abre o se cierra un nodo. */
  onCambio: (abiertos: string[]) => void;
  /** `RamaArbol` y `HojaArbol`. */
  children: React.ReactNode;
  className?: string;
};

const ITEM = '[role="treeitem"]';

export function Arbol({ etiqueta, abiertos, onCambio, children, className = '' }: ArbolProps) {
  const raiz = useRef<HTMLUListElement>(null);
  const [activo, setActivo] = useState<string | null>(null);

  // Un solo nodo está en el tabulador. Si ninguno lo está —al montar, o porque
  // el que lo estaba quedó dentro de una rama que se cerró— pasa a ser el
  // primero. Se mira el documento y no una lista porque los nodos son hijos
  // libres: el árbol no sabe cuáles hay hasta que están pintados.
  useEffect(() => {
    const ul = raiz.current;
    if (!ul || ul.querySelector(`${ITEM}[tabindex="0"]`)) return;
    setActivo(ul.querySelector<HTMLElement>(ITEM)?.dataset.nodo ?? null);
  });

  const contexto = useMemo<ContextoArbol>(() => ({
    abiertos: new Set(abiertos),
    activo,
    activar: setActivo,
    alternar: (id) => onCambio(abiertos.includes(id) ? abiertos.filter((a) => a !== id) : [...abiertos, id]),
  }), [abiertos, activo, onCambio]);

  const alTeclear = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const item = e.target as HTMLElement;
    // Solo las teclas pulsadas SOBRE un nodo: un botón o un enlace de dentro
    // conserva las suyas.
    if (item.getAttribute('role') !== 'treeitem' || e.altKey || e.ctrlKey || e.metaKey) return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(ITEM));
    const i = items.indexOf(item);
    const id = item.dataset.nodo ?? '';
    const estado = item.getAttribute('aria-expanded');
    let destino: HTMLElement | null | undefined;
    switch (e.key) {
      case 'ArrowDown': destino = items[i + 1]; break;
      case 'ArrowUp': destino = items[i - 1]; break;
      case 'Home': destino = items[0]; break;
      case 'End': destino = items[items.length - 1]; break;
      case 'ArrowRight':
        if (estado === 'false') contexto.alternar(id);
        else if (estado === 'true') destino = item.querySelector<HTMLElement>(ITEM);
        break;
      case 'ArrowLeft':
        if (estado === 'true') contexto.alternar(id);
        else destino = item.parentElement?.closest<HTMLElement>(ITEM);
        break;
      case 'Enter':
      case ' ':
        if (estado !== null) contexto.alternar(id);
        break;
      default: return;
    }
    e.preventDefault();
    destino?.focus({ preventScroll: true });
  };

  return (
    <ul
      ref={raiz}
      className={['arb', className].filter(Boolean).join(' ')}
      role="tree"
      aria-label={etiqueta}
      onKeyDown={alTeclear}
      onFocus={(e) => {
        if (e.target.getAttribute('role') !== 'treeitem') return;
        setActivo(e.target.dataset.nodo ?? null);
        // El nodo contiene a su subárbol y puede ser más alto que la pantalla:
        // al enfocarlo, el navegador no garantiza que se vea su cabecera, que
        // es donde está el anillo. Se trae ella a la vista, llegue el foco con
        // las flechas o con el tabulador.
        e.target.querySelector(':scope > .arb-cab')?.scrollIntoView?.({ block: 'nearest' });
      }}
    >
      <Contexto.Provider value={contexto}>{children}</Contexto.Provider>
    </ul>
  );
}

function useNodo(id: string, hijos: React.ReactNode) {
  const arbol = useContext(Contexto);
  if (!arbol) throw new Error('RamaArbol y HojaArbol van dentro de <Arbol>.');
  const nivel = useContext(Nivel);
  // Sin hijos no hay nada que abrir: ni control, ni `aria-expanded`.
  const desplegable = Children.toArray(hijos).length > 0;
  const abierto = desplegable && arbol.abiertos.has(id);
  const enTabulador = arbol.activo === id;
  const alPulsar = (e: React.MouseEvent) => {
    if ((e.target as Element).closest('.arb-accion')) return;
    arbol.activar(id);
    if (desplegable) arbol.alternar(id);
  };
  return { nivel, desplegable, abierto, enTabulador, alPulsar };
}

const nombrar = (partes: (string | undefined)[]) => partes.filter(Boolean).join(', ');

const Control = ({ desplegable }: { desplegable: boolean }) => (
  <span className="arb-chev" aria-hidden="true">
    {desplegable && <Icono nombre="chevronDer" tam="control" />}
  </span>
);

export type RamaArbolProps = {
  /** Identificador único en el árbol: es el que viaja en `abiertos`. */
  id: string;
  /** Código corto, en monoespaciado: «0104». */
  codigo?: string;
  titulo: string;
  /** Texto de resumen a la derecha: «3 plazas · 3 personas». */
  resumen?: string;
  /** Hasta dos, junto al resumen. */
  chips?: ChipArbol[];
  /** Una acción sobre la rama: «Agregar». No abre ni cierra. */
  accion?: { texto: string; onClick: () => void };
  /** Hojas y más ramas. Sin hijos, la rama no muestra el control de abrir. */
  children?: React.ReactNode;
};

export function RamaArbol({ id, codigo, titulo, resumen, chips = [], accion, children }: RamaArbolProps) {
  const { nivel, desplegable, abierto, enTabulador, alPulsar } = useNodo(id, children);
  return (
    <li
      className="arb-nodo arb-rama"
      role="treeitem"
      aria-level={nivel}
      aria-expanded={desplegable ? abierto : undefined}
      aria-label={nombrar([codigo, titulo, resumen, ...chips.map((c) => c.texto)])}
      tabIndex={enTabulador ? 0 : -1}
      data-nodo={id}
    >
      <div className="arb-cab" onClick={alPulsar}>
        <Control desplegable={desplegable} />
        <span className="arb-nombre">
          {codigo && <span className="arb-codigo">{codigo}</span>}
          <span className="arb-titulo">{titulo}</span>
        </span>
        {(resumen || chips.length > 0) && (
          <span className="arb-datos">
            {resumen && <span className="arb-resumen">{resumen}</span>}
            {chips.map((c) => <Chip key={c.texto} tono={c.tono}>{c.texto}</Chip>)}
          </span>
        )}
        {accion && (
          <span className="arb-accion">
            {/* En el tabulador solo la del nodo activo: con sesenta ramas,
                sesenta paradas para salir del árbol. */}
            <Boton variante="terciaria" mini tabIndex={enTabulador ? 0 : -1} onClick={accion.onClick}>{accion.texto}</Boton>
          </span>
        )}
      </div>
      {abierto && (
        <ul className="arb-grupo" role="group">
          <Nivel.Provider value={nivel + 1}>{children}</Nivel.Provider>
        </ul>
      )}
    </li>
  );
}

export type HojaArbolProps = {
  /** Identificador único en el árbol: es el que viaja en `abiertos`. */
  id: string;
  titulo: string;
  /** Junto al título. */
  chips?: ChipArbol[];
  /** Un valor corto a la derecha: «8 de 10». */
  valor?: string;
  /** Contenido libre que se ve al abrirla. Sin él, la hoja no se abre. */
  children?: React.ReactNode;
};

export function HojaArbol({ id, titulo, chips = [], valor, children }: HojaArbolProps) {
  const { nivel, desplegable, abierto, enTabulador, alPulsar } = useNodo(id, children);
  return (
    <li
      className="arb-nodo arb-hoja"
      role="treeitem"
      aria-level={nivel}
      aria-expanded={desplegable ? abierto : undefined}
      aria-label={nombrar([titulo, ...chips.map((c) => c.texto), valor])}
      tabIndex={enTabulador ? 0 : -1}
      data-nodo={id}
    >
      <div className="arb-cab" onClick={alPulsar}>
        <Control desplegable={desplegable} />
        <span className="arb-nombre">
          <span className="arb-titulo">{titulo}</span>
          {chips.map((c) => <Chip key={c.texto} tono={c.tono}>{c.texto}</Chip>)}
        </span>
        {valor && <span className="arb-datos"><span className="arb-valor">{valor}</span></span>}
      </div>
      {abierto && <div className="arb-contenido">{children}</div>}
    </li>
  );
}
