/**
 * FOTO DE CARNET · el catálogo y el componente (R179)
 *
 * Los tres ejemplos estáticos del catálogo —«Lista para abrir», «Teléfono en
 * horizontal» y «Sin permiso de cámara»— los escribe a mano el generador. Esta
 * prueba lleva el componente a esos tres estados con la cámara y el giro
 * simulados y compara nodo por nodo. Sin ella, cambiar el marcado en uno y no
 * en el otro pasa todos los candados.
 *
 * Diferencias admitidas: ninguna. Los ids de useId se numeran por orden.
 */
import { render, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { FotoCarnet } from '../src/FotoCarnet';

const CATALOGO = readFileSync(resolve(process.cwd(), '..', 'cascaron', 'index.html'), 'utf8');

function canon(n: Node, ids: Map<string, string>): string {
  if (n.nodeType === Node.TEXT_NODE) return JSON.stringify(n.textContent);
  if (n.nodeType !== Node.ELEMENT_NODE) return '';
  const el = n as Element;
  const atrs = [...el.attributes]
    .map((a) => {
      const nombre = a.name.toLowerCase();
      let v = a.value;
      if (['id', 'aria-labelledby', 'aria-describedby'].includes(nombre)) v = ids.get(v) ?? v;
      return `${nombre}=${v}`;
    })
    .sort()
    .join(' ');
  return `<${el.tagName.toLowerCase()} ${atrs}>${[...el.childNodes].map((c) => canon(c, ids)).join('')}</>`;
}
function normalizado(raizEl: Element): string {
  raizEl.normalize();
  const ids = new Map<string, string>();
  raizEl.querySelectorAll('[id]').forEach((e, k) => ids.set(e.id, `#${k}`));
  return canon(raizEl, ids);
}
const delCatalogo = (id: string) => {
  const doc = new DOMParser().parseFromString(CATALOGO, 'text/html');
  const el = doc.querySelector(`.fcar[aria-labelledby="${id}-et"]`);
  expect(el, `el catálogo no pinta ${id}`).not.toBeNull();
  return el!;
};

let medios = { tactil: false, apaisada: false };
let rechazo: string | null = null;

beforeEach(() => {
  medios = { tactil: false, apaisada: false };
  rechazo = null;
  Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
  window.matchMedia = vi.fn((q: string) => ({
    get matches() { return q === '(pointer: coarse)' ? medios.tactil : q === '(orientation: landscape)' ? medios.apaisada : false; },
    addEventListener() {}, removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
  HTMLMediaElement.prototype.play = vi.fn(async () => {});
  Object.defineProperty(navigator, 'mediaDevices', {
    configurable: true,
    value: {
      getUserMedia: vi.fn(async () => {
        if (rechazo) throw Object.assign(new Error('x'), { name: rechazo });
        return { getTracks: () => [] };
      }),
      enumerateDevices: vi.fn(async () => []),
    },
  });
});

async function abrir(c: HTMLElement) {
  await act(async () => { fireEvent.click([...c.querySelectorAll('button')].find((b) => b.textContent === 'Abrir cámara')!); });
}

describe('FotoCarnet · el catálogo enseña lo que el componente emite (R179)', () => {
  it('[9] (R179) «Lista para abrir» (fcar-ej-1): mismo marcado, nodo por nodo', () => {
    const { container } = render(
      <FotoCarnet etiqueta="Foto del alumno" onCambio={() => {}} nota="Cabeza y hombros, de frente y sin gorra." />,
    );
    expect(normalizado(delCatalogo('fcar-ej-1')).split('<')).toEqual(normalizado(container.firstElementChild!).split('<'));
  });

  it('[9] (R179) «Teléfono en horizontal» (fcar-ej-2): mismo marcado, nodo por nodo', async () => {
    medios = { tactil: true, apaisada: true };
    const { container } = render(<FotoCarnet etiqueta="Foto del alumno" onCambio={() => {}} />);
    await abrir(container);
    expect(normalizado(delCatalogo('fcar-ej-2')).split('<')).toEqual(normalizado(container.firstElementChild!).split('<'));
  });

  it('[9] (R179) «Sin permiso de cámara» (fcar-ej-3): mismo marcado, nodo por nodo', async () => {
    rechazo = 'NotAllowedError';
    const { container } = render(<FotoCarnet etiqueta="Foto del alumno" onCambio={() => {}} />);
    await abrir(container);
    expect(normalizado(delCatalogo('fcar-ej-3')).split('<')).toEqual(normalizado(container.firstElementChild!).split('<'));
  });
});
