/**
 * ÁRBOL DESPLEGABLE (R187)
 *
 * Las reglas son las de la sección «Árbol desplegable» de `comportamiento.md`;
 * cada título lleva el número de la suya. jsdom no maqueta: el desborde a
 * 360 px, las dos líneas de la cabecera y la sangría se midieron en navegador;
 * aquí se fija lo que la hoja que viaja declara para conseguirlo.
 */
import { createElement, useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Arbol, RamaArbol, HojaArbol, type ChipArbol } from '../src/Arbol';
import * as raiz from '../src/index';

const HOJA = readFileSync(resolve(process.cwd(), '..', 'sistema', 'componentes', 'componentes.css'), 'utf8');
const regla = (sel: string) => {
  const i = HOJA.indexOf('\n' + sel + '{');
  expect(i, 'falta ' + sel).toBeGreaterThan(-1);
  return HOJA.slice(i, HOJA.indexOf('}', i));
};

/** Dirección › Jefatura › Logística › Almacén › plaza: cinco niveles. */
function Organigrama({ abiertos, onCambio, onAgregar = () => {} }: {
  abiertos: string[]; onCambio: (a: string[]) => void; onAgregar?: () => void;
}) {
  return (
    <Arbol etiqueta="Organigrama" abiertos={abiertos} onCambio={onCambio}>
      <RamaArbol id="01" codigo="01" titulo="Dirección" resumen="28 plazas · 84 personas"
        chips={[{ tono: 'aviso', texto: '5 vacantes' }]} accion={{ texto: 'Agregar', onClick: onAgregar }}>
        <HojaArbol id="p-dir" titulo="Director" chips={[{ texto: 'Toda la empresa' }]} valor="1 de 1">
          <p>Reporta a: Promotoría</p>
          <input aria-label="Nota" />
        </HojaArbol>
        <RamaArbol id="0101" codigo="0101" titulo="Jefatura Administrativa">
          <RamaArbol id="010101" codigo="010101" titulo="Logística">
            <RamaArbol id="01010101" codigo="01010101" titulo="Almacén">
              <HojaArbol id="p-aux" titulo="Auxiliar de almacén" valor="8 de 10"><p>Personas</p></HojaArbol>
            </RamaArbol>
          </RamaArbol>
        </RamaArbol>
        <RamaArbol id="0102" codigo="0102" titulo="Contabilidad" resumen="Sin plazas" />
      </RamaArbol>
      <RamaArbol id="02" codigo="02" titulo="Promotoría"><HojaArbol id="p-prom" titulo="Promotor" /></RamaArbol>
    </Arbol>
  );
}

function ConEstado({ inicial = [], espia }: { inicial?: string[]; espia?: (a: string[]) => void }) {
  const [abiertos, setAbiertos] = useState(inicial);
  return <Organigrama abiertos={abiertos} onCambio={(a) => { espia?.(a); setAbiertos(a); }} />;
}

const TODO = ['01', 'p-dir', '0101', '010101', '01010101', 'p-aux', '02'];
const nodo = (id: string) => document.querySelector<HTMLElement>('[data-nodo="' + id + '"]')!;
const enFoco = () => (document.activeElement as HTMLElement).dataset.nodo;

afterEach(() => { vi.restoreAllMocks(); });

describe('Arbol · la semántica (R187)', () => {
  it('[1] (R187) es un `tree` con nombre; cada nodo un `treeitem` con su nivel y los hijos en un `group`', () => {
    render(<Organigrama abiertos={TODO} onCambio={() => {}} />);
    const arbol = screen.getByRole('tree', { name: 'Organigrama' });
    expect(arbol.tagName).toBe('UL');
    const niveles = within(arbol).getAllByRole('treeitem').map((n) => n.dataset.nodo + ':' + n.getAttribute('aria-level'));
    expect(niveles).toEqual(['01:1', 'p-dir:2', '0101:2', '010101:3', '01010101:4', 'p-aux:5', '0102:2', '02:1', 'p-prom:2']);
    expect(nodo('0101').parentElement!.getAttribute('role')).toBe('group');
    expect(nodo('0101').parentElement!.parentElement).toBe(nodo('01'));
    expect(nodo('01').getAttribute('aria-expanded')).toBe('true');
  });

  it('[7] (R187) cada nodo se nombra con lo que muestra su cabecera, no con su subárbol', () => {
    render(<Organigrama abiertos={TODO} onCambio={() => {}} />);
    expect(nodo('01').getAttribute('aria-label')).toBe('01, Dirección, 28 plazas · 84 personas, 5 vacantes');
    expect(nodo('p-dir').getAttribute('aria-label')).toBe('Director, Toda la empresa, 1 de 1');
    expect(nodo('0101').getAttribute('aria-label')).toBe('0101, Jefatura Administrativa');
    expect(screen.getByRole('treeitem', { name: 'Auxiliar de almacén, 8 de 10' })).toBe(nodo('p-aux'));
  });
});

describe('Arbol · abrir y cerrar (R187)', () => {
  it('[2] (R187) cada nodo se abre y se cierra solo: abrir uno no cierra los demás', async () => {
    const u = userEvent.setup();
    render(<ConEstado inicial={['01']} />);
    await u.click(within(nodo('0101')).getByText('Jefatura Administrativa'));
    await u.click(within(nodo('p-dir')).getByText('Director'));
    expect(['01', '0101', 'p-dir'].map((id) => nodo(id).getAttribute('aria-expanded'))).toEqual(['true', 'true', 'true']);
    await u.click(within(nodo('0101')).getByText('Jefatura Administrativa'));
    expect(['01', '0101', 'p-dir'].map((id) => nodo(id).getAttribute('aria-expanded'))).toEqual(['true', 'false', 'true']);
  });

  it('[3] (R187) el estado es de la pantalla: `onCambio` trae la lista entera y la pieza no lo guarda', async () => {
    const u = userEvent.setup();
    const cambio = vi.fn();
    const { rerender } = render(<Organigrama abiertos={['01']} onCambio={cambio} />);
    await u.click(within(nodo('0101')).getByText('Jefatura Administrativa'));
    expect(cambio.mock.calls).toEqual([[['01', '0101']]]);
    // Nadie actualizó `abiertos`: sigue cerrada.
    expect(nodo('0101').getAttribute('aria-expanded')).toBe('false');
    await u.click(within(nodo('01')).getByText('Dirección'));
    expect(cambio.mock.calls[1]).toEqual([[]]);
    // Y la pantalla puede abrir la rama de un resultado de búsqueda, hasta el fondo.
    rerender(<Organigrama abiertos={TODO} onCambio={cambio} />);
    expect(nodo('p-aux').getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('Personas')).toBeInTheDocument();
  });

  it('[4] (R187) lo cerrado no está en el documento', () => {
    render(<Organigrama abiertos={[]} onCambio={() => {}} />);
    expect(screen.getAllByRole('treeitem').map((n) => n.dataset.nodo)).toEqual(['01', '02']);
    expect(document.querySelector('.arb-grupo, .arb-contenido')).toBeNull();
    expect(screen.queryByText('Director')).toBeNull();
  });

  it('[5] (R187) un nodo sin hijos no muestra el control de abrir, no anuncia estado y no cambia nada', async () => {
    const u = userEvent.setup();
    const cambio = vi.fn();
    render(<Organigrama abiertos={['01', '02']} onCambio={cambio} />);
    for (const id of ['0102', 'p-prom']) {
      expect(nodo(id).hasAttribute('aria-expanded')).toBe(false);
      expect(nodo(id).querySelector('.arb-chev')!.children).toHaveLength(0);
    }
    expect(nodo('0101').querySelector('.arb-chev svg')).not.toBeNull();
    await u.click(within(nodo('0102')).getByText('Contabilidad'));
    await u.keyboard('{Enter} {ArrowRight}');
    expect(enFoco()).toBe('0102');
    expect(cambio).not.toHaveBeenCalled();
  });
});

describe('Arbol · el teclado (R187)', () => {
  it('[6] (R187) un solo nodo está en el tabulador, y es el primero al llegar', async () => {
    const u = userEvent.setup();
    render(<ConEstado inicial={TODO} />);
    expect(screen.getAllByRole('treeitem').filter((n) => n.tabIndex === 0).map((n) => n.dataset.nodo)).toEqual(['01']);
    await u.tab();
    expect(enFoco()).toBe('01');
    await u.keyboard('{ArrowDown}{ArrowDown}');
    expect(screen.getAllByRole('treeitem').filter((n) => n.tabIndex === 0).map((n) => n.dataset.nodo)).toEqual(['0101']);
  });

  it('[6] (R187) abajo y arriba recorren lo visible; Inicio y Fin van a los extremos', async () => {
    const u = userEvent.setup();
    render(<ConEstado inicial={TODO} />);
    await u.tab();
    const visto = [enFoco()];
    for (let i = 0; i < 9; i++) { await u.keyboard('{ArrowDown}'); visto.push(enFoco()); }
    expect(visto).toEqual(['01', 'p-dir', '0101', '010101', '01010101', 'p-aux', '0102', '02', 'p-prom', 'p-prom']);
    await u.keyboard('{ArrowUp}');
    expect(enFoco()).toBe('02');
    await u.keyboard('{Home}');
    expect(enFoco()).toBe('01');
    await u.keyboard('{End}');
    expect(enFoco()).toBe('p-prom');
  });

  it('[6] (R187) derecha abre y luego entra; izquierda cierra y luego sube al padre', async () => {
    const u = userEvent.setup();
    const espia = vi.fn();
    render(<ConEstado espia={espia} />);
    await u.tab();
    await u.keyboard('{ArrowRight}');
    expect([enFoco(), nodo('01').getAttribute('aria-expanded')]).toEqual(['01', 'true']);
    await u.keyboard('{ArrowRight}');
    expect(enFoco()).toBe('p-dir');
    await u.keyboard('{ArrowRight}');
    expect(nodo('p-dir').getAttribute('aria-expanded')).toBe('true');
    // Una hoja abierta no tiene nodos dentro: derecha no mueve el foco.
    await u.keyboard('{ArrowRight}');
    expect(enFoco()).toBe('p-dir');
    await u.keyboard('{ArrowLeft}');
    expect([enFoco(), nodo('p-dir').getAttribute('aria-expanded')]).toEqual(['p-dir', 'false']);
    await u.keyboard('{ArrowLeft}');
    expect(enFoco()).toBe('01');
    await u.keyboard('{ArrowLeft}');
    expect(nodo('01').getAttribute('aria-expanded')).toBe('false');
    // En el primer nivel y cerrado no hay padre al que subir.
    await u.keyboard('{ArrowLeft}');
    expect(enFoco()).toBe('01');
  });

  it('[6] (R187) izquierda sube al padre inmediato, no al primer nodo', async () => {
    const u = userEvent.setup();
    render(<ConEstado inicial={TODO} />);
    await u.tab();
    for (let i = 0; i < 6; i++) await u.keyboard('{ArrowDown}');
    expect(enFoco()).toBe('0102');
    await u.keyboard('{ArrowLeft}');
    expect(enFoco()).toBe('01');
    await u.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(enFoco()).toBe('p-aux');
    await u.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(enFoco()).toBe('01010101');
  });

  it('[6] (R187) Enter y espacio abren y cierran', async () => {
    const u = userEvent.setup();
    render(<ConEstado />);
    await u.tab();
    await u.keyboard('{Enter}');
    expect(nodo('01').getAttribute('aria-expanded')).toBe('true');
    await u.keyboard(' ');
    expect(nodo('01').getAttribute('aria-expanded')).toBe('false');
  });

  it('[6] (R187) las teclas pulsadas dentro del contenido libre son del contenido', async () => {
    const u = userEvent.setup();
    const espia = vi.fn();
    render(<ConEstado inicial={['01', 'p-dir']} espia={espia} />);
    const nota = screen.getByLabelText('Nota');
    await u.click(nota);
    await u.keyboard('a b{ArrowLeft}{ArrowDown}{Enter}{Home}');
    expect(nota).toHaveFocus();
    expect(nota).toHaveValue('a b');
    expect(espia).not.toHaveBeenCalled();
  });

  it('[12] (R187) al recibir el foco, la cabecera del nodo se trae a la vista', async () => {
    const traer = vi.fn();
    Element.prototype.scrollIntoView = traer;
    const u = userEvent.setup();
    render(<ConEstado inicial={TODO} />);
    await u.tab();
    await u.keyboard('{End}');
    expect(traer.mock.instances.map((c) => (c as Element).parentElement!.getAttribute('data-nodo'))).toEqual(['01', 'p-prom']);
    expect(traer.mock.instances.every((c) => (c as Element).className === 'arb-cab')).toBe(true);
    expect(traer).toHaveBeenLastCalledWith({ block: 'nearest' });
  });
});

describe('Arbol · la anatomía (R187)', () => {
  it('[9] (R187) la rama lleva código, título, resumen, chips y acción; la hoja, título, chips, valor y contenido libre', () => {
    render(<Organigrama abiertos={['01', 'p-dir']} onCambio={() => {}} />);
    const rama = nodo('01').querySelector(':scope > .arb-cab')!;
    expect([...rama.children].map((c) => c.className)).toEqual(['arb-chev', 'arb-nombre', 'arb-datos', 'arb-accion']);
    expect(rama.querySelector('.arb-nombre')!.innerHTML).toBe('<span class="arb-codigo">01</span><span class="arb-titulo">Dirección</span>');
    expect(rama.querySelector('.arb-datos')!.innerHTML).toBe('<span class="arb-resumen">28 plazas · 84 personas</span><span class="chip chip-aviso">5 vacantes</span>');
    const hoja = nodo('p-dir');
    expect(hoja.querySelector('.arb-nombre')!.innerHTML).toBe('<span class="arb-titulo">Director</span><span class="chip chip-info">Toda la empresa</span>');
    expect(hoja.querySelector('.arb-datos')!.innerHTML).toBe('<span class="arb-valor">1 de 1</span>');
    expect(hoja.querySelector(':scope > .arb-contenido > p')!.textContent).toBe('Reporta a: Promotoría');
    // Sin resumen ni chips no queda una caja vacía.
    expect(nodo('0101').querySelector('.arb-datos')).toBeNull();
  });

  it('[8] (R187) la acción de una rama no la abre ni la cierra', async () => {
    const u = userEvent.setup();
    const cambio = vi.fn();
    const agregar = vi.fn();
    render(<Organigrama abiertos={[]} onCambio={cambio} onAgregar={agregar} />);
    const boton = within(nodo('01')).getByRole('button', { name: 'Agregar' });
    expect(boton.className).toBe('btn btn-terc btn-mini');
    await u.click(boton);
    boton.focus();
    await u.keyboard('{Enter}');
    expect(agregar).toHaveBeenCalledTimes(2);
    expect(cambio).not.toHaveBeenCalled();
  });

  it('[8] (R187) solo la acción del nodo activo está en el tabulador', async () => {
    const u = userEvent.setup();
    render(
      <Arbol etiqueta="Áreas" abiertos={[]} onCambio={() => {}}>
        <RamaArbol id="a" titulo="A" accion={{ texto: 'Agregar en A', onClick: () => {} }} />
        <RamaArbol id="b" titulo="B" accion={{ texto: 'Agregar en B', onClick: () => {} }} />
      </Arbol>,
    );
    const tab = (n: string) => screen.getByRole('button', { name: n }).tabIndex;
    expect([tab('Agregar en A'), tab('Agregar en B')]).toEqual([0, -1]);
    await u.tab();
    await u.keyboard('{ArrowDown}');
    expect([tab('Agregar en A'), tab('Agregar en B')]).toEqual([-1, 0]);
    await u.tab();
    expect(screen.getByRole('button', { name: 'Agregar en B' })).toHaveFocus();
  });

  it('[8] (R187) fuera de un `Arbol`, una rama o una hoja dicen dónde van', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<HojaArbol id="x" titulo="Suelta" />)).toThrow(/dentro de <Arbol>/);
  });
});

describe('Arbol · la hoja que viaja (R187)', () => {
  it('[10] (R187) móvil primero: la base es la estrecha y lo ancho entra con `min-width`', () => {
    // En estrecho el nombre ocupa la línea entera y el resumen baja a la segunda.
    expect(regla('.arb-cab')).toContain('flex-wrap: wrap');
    expect(regla('.arb-nombre')).toContain('flex: 1 1 calc(100% - 28px)');
    expect(regla('.arb-nombre')).toContain('overflow-wrap: anywhere');
    expect(regla('.arb-grupo')).toContain('padding-left: 12px');
    const enAncho = HOJA.indexOf('  .arb-grupo{ padding-left: 24px; }');
    const ancho = HOJA.slice(enAncho - 40, enAncho);
    expect(ancho).toContain('@media (min-width: 768px)');
    const arb = HOJA.split('\n').filter((l) => l.startsWith('.arb')).join('\n');
    expect(arb).not.toMatch(/max-width|nowrap;[^}]*ellipsis|text-overflow|line-clamp|overflow-x/);
  });

  it('[11] (R187) rama y hoja se distinguen por el fondo y el peso del título, con colores de token', () => {
    expect(regla('.arb-rama > .arb-cab')).toContain('background: var(--fondo-encabezado)');
    expect(regla('.arb-hoja')).toContain('background: var(--fondo-tarjeta)');
    expect(regla('.arb-titulo')).toContain('font-weight: 500');
    expect(regla('.arb-rama > .arb-cab .arb-titulo')).toContain('font-weight: 600');
    const arb = HOJA.split('\n').filter((l) => l.startsWith('.arb')).join('\n');
    expect(arb).not.toMatch(/#[0-9a-f]{3,8}\b|rgb\(|hsl\(/i);
  });

  it('[12] (R187) el anillo de foco va en la cabecera, que mide 44 px como mínimo', () => {
    expect(regla('.arb-nodo:focus-visible > .arb-cab')).toContain('outline: 2px solid var(--foco)');
    expect(regla('.arb-cab')).toContain('min-height: 44px');
    expect(regla('.arb-cab')).toContain('scroll-margin: 8px');
  });
});

describe('Arbol · lo que exporta el paquete y lo que pinta el catálogo (R187)', () => {
  it('[13] (R187) `index.ts` exporta las tres piezas', () => {
    expect(raiz.Arbol).toBe(Arbol);
    expect(raiz.RamaArbol).toBe(RamaArbol);
    expect(raiz.HojaArbol).toBe(HojaArbol);
  });

  it('[14] (R187) el catálogo pinta el mismo marcado que el componente', () => {
    const html = readFileSync(resolve(process.cwd(), '..', 'cascaron', 'index.html'), 'utf8');
    const trozos = [...html.matchAll(/^\s*(<ul class="arb" role="tree".*<\/ul>)\s*$/gm)].map((m) => m[1]);
    expect(trozos).toHaveLength(2);

    const aReact = (n: ChildNode, k: number): React.ReactNode => {
      if (n.nodeType === 3) return n.textContent;
      const e = n as Element;
      const props: Record<string, unknown> = { key: k };
      for (const a of [...e.attributes]) props[a.name === 'class' ? 'className' : a.name] = a.value;
      return createElement(e.tagName.toLowerCase(), props, ...[...e.childNodes].map(aReact));
    };
    const chipsDe = (el: Element | null): ChipArbol[] => [...(el?.querySelectorAll(':scope > .chip') ?? [])].map((c) => ({
      tono: c.className.replace('chip chip-', '') as ChipArbol['tono'], texto: c.textContent!,
    }));
    const aNodo = (li: Element, abiertos: string[]): React.ReactNode => {
      const id = li.getAttribute('data-nodo')!;
      const cab = li.querySelector(':scope > .arb-cab')!;
      const estado = li.getAttribute('aria-expanded');
      if (estado === 'true') abiertos.push(id);
      const titulo = cab.querySelector('.arb-titulo')!.textContent!;
      // Lo que hay dentro de un nodo cerrado no se pinta: basta con que exista.
      const relleno = estado === 'false' ? <HojaArbol id="sin-pintar" titulo="Sin pintar" /> : null;
      if (li.classList.contains('arb-hoja')) {
        const contenido = li.querySelector(':scope > .arb-contenido');
        return (
          <HojaArbol key={id} id={id} titulo={titulo} chips={chipsDe(cab.querySelector('.arb-nombre'))} valor={cab.querySelector('.arb-valor')?.textContent ?? undefined}>
            {contenido ? [...contenido.childNodes].map(aReact) : relleno}
          </HojaArbol>
        );
      }
      const hijos = [...li.querySelectorAll(':scope > .arb-grupo > li')];
      const boton = cab.querySelector('.arb-accion button');
      return (
        <RamaArbol key={id} id={id} codigo={cab.querySelector('.arb-codigo')?.textContent ?? undefined} titulo={titulo}
          resumen={cab.querySelector('.arb-resumen')?.textContent ?? undefined} chips={chipsDe(cab.querySelector('.arb-datos'))}
          accion={boton ? { texto: boton.textContent!, onClick: () => {} } : undefined}>
          {hijos.length ? hijos.map((h) => aNodo(h, abiertos)) : relleno}
        </RamaArbol>
      );
    };

    for (const trozo of trozos) {
      const cat = new DOMParser().parseFromString(trozo, 'text/html').querySelector('ul')!;
      const abiertos: string[] = [];
      const nodos = [...cat.querySelectorAll(':scope > li')].map((li) => aNodo(li, abiertos));
      const { container, unmount } = render(<Arbol etiqueta={cat.getAttribute('aria-label')!} abiertos={abiertos} onCambio={() => {}}>{nodos}</Arbol>);
      expect(container.innerHTML === cat.outerHTML).toBe(true);
      unmount();
    }
    // Y la estampa abierta enseña de verdad los cinco niveles.
    expect(trozos[1]).toContain('aria-level="5"');
  });
});
