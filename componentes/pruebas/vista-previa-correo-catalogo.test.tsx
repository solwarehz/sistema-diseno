/**
 * VISTA PREVIA DE CORREO · el catálogo y el componente (R172)
 *
 * El catálogo no ejecuta React en sus ejemplos «Listo», «Cargando» y «No se
 * pudo armar»: los escribe a mano en `generar-cascaron.mjs`. Esta prueba
 * renderiza el componente con los MISMOS datos —se leen del generador, no se
 * copian— y compara nodo por nodo lo que el catálogo enseña con lo que el
 * componente emite. Sin ella, cambiar el marcado en uno y no en el otro pasa
 * todos los candados: `verificar-elemento` solo compara etiquetas, y
 * `verificar-promesa` compara la cascada sobre el marcado del catálogo.
 *
 * Una sola diferencia admitida, y por escrito: el valor de `height` del marco.
 * El componente lo MIDE en el navegador (320 antes de medir); el estático no
 * puede medir y lleva uno fijo. Que el atributo exista sí se compara.
 */
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { VistaPreviaCorreo, type EstadoVistaCorreo } from '../src/VistaPreviaCorreo';

const CATALOGO = readFileSync(resolve(process.cwd(), '..', 'cascaron', 'index.html'), 'utf8');
const FUENTE = readFileSync(resolve(process.cwd(), '..', 'sistema', 'cascaron', 'generar-cascaron.mjs'), 'utf8');

// Los datos del ejemplo, tal cual los usa el generador.
const TROZO = FUENTE.slice(FUENTE.indexOf('const CORREO_DE ='), FUENTE.indexOf('const correoEj ='));
const { CORREO_DE, CORREO_ASUNTO, CORREO_HTML } = new Function(
  `${TROZO}; return { CORREO_DE, CORREO_ASUNTO, CORREO_HTML };`,
)() as Record<string, string>;

/** Árbol canónico: etiqueta, atributos ordenados y texto. Los ids de useId se numeran. */
function canon(n: Node, ids: Map<string, string>): string {
  if (n.nodeType === Node.TEXT_NODE) return JSON.stringify(n.textContent);
  if (n.nodeType !== Node.ELEMENT_NODE) return '';
  const el = n as Element;
  const atrs = [...el.attributes]
    .map((a) => {
      const nombre = a.name.toLowerCase();
      let v = a.value;
      if (nombre === 'id' || nombre === 'aria-labelledby') v = ids.get(v) ?? v;
      if (nombre === 'style') v = v.replace(/\s+/g, '').replace(/;$/, '');
      if (nombre === 'height' && el.tagName === 'IFRAME') v = '(medido)';
      return `${nombre}=${v}`;
    })
    .sort()
    .join(' ');
  return `<${el.tagName.toLowerCase()} ${atrs}>${[...el.childNodes].map((c) => canon(c, ids)).join('')}</>`;
}
function normalizado(sec: Element): string {
  sec.normalize();
  const ids = new Map<string, string>();
  sec.querySelectorAll('[id]').forEach((e, k) => ids.set(e.id, `#${k}`));
  return canon(sec, ids);
}
const delCatalogo = (id: string) => {
  const doc = new DOMParser().parseFromString(CATALOGO, 'text/html');
  const sec = doc.querySelector(`section.correo[aria-labelledby="${id}"]`);
  expect(sec, `el catálogo no pinta ${id}`).not.toBeNull();
  return sec!;
};

const casos: { id: string; estado: EstadoVistaCorreo; reintentar?: boolean }[] = [
  { id: 'correo-ej-1', estado: 'listo' },
  { id: 'correo-ej-2', estado: 'cargando' },
  { id: 'correo-ej-3', estado: 'error', reintentar: true },
];

describe('VistaPreviaCorreo · el catálogo enseña lo que el componente emite (R172)', () => {
  for (const c of casos) {
    it(`[9] (R172) «${c.estado}» (${c.id}): mismo marcado, nodo por nodo`, () => {
      const { container } = render(
        <VistaPreviaCorreo
          de={CORREO_DE} asunto={CORREO_ASUNTO} html={CORREO_HTML} estado={c.estado}
          onReintentar={c.reintentar ? () => {} : undefined}
        />,
      );
      const real = normalizado(container.querySelector('section.correo')!);
      const estatico = normalizado(delCatalogo(c.id));
      expect(estatico.split('<')).toEqual(real.split('<'));
    });
  }
});
