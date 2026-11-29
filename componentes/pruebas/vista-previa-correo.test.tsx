/**
 * VISTA PREVIA DE CORREO (R172)
 *
 * Las reglas son las de la sección «Vista previa de correo» de
 * `comportamiento.md`; cada título lleva el número de la suya. jsdom no maqueta
 * ni ejecuta `srcdoc`: el alto se prueba simulando la medida del `body` del
 * marco, y lo que se ve a 360 px y en modo oscuro se mide en navegador.
 */
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { VistaPreviaCorreo, documentoCorreo, frenarEnlace, ALTO_INICIAL_CORREO } from '../src/VistaPreviaCorreo';
import * as raiz from '../src/index';

const HOJA = readFileSync(resolve(process.cwd(), '..', 'sistema', 'componentes', 'componentes.css'), 'utf8');
const CATALOGO = readFileSync(resolve(process.cwd(), '..', 'cascaron', 'index.html'), 'utf8');

const DE = 'Admisión <admision@ejemplo.edu.pe>';
const ASUNTO = 'Confirma tu correo';
const HTML = '<p>Hola</p><p><a href="https://ejemplo.edu.pe/si">Sí</a></p>';

const pintar = (p: Partial<Parameters<typeof VistaPreviaCorreo>[0]> = {}) =>
  render(<VistaPreviaCorreo de={DE} asunto={ASUNTO} html={HTML} {...p} />);

const marco = (c: HTMLElement) => c.querySelector('iframe.correo-papel') as HTMLIFrameElement;

describe('VistaPreviaCorreo · estructura (R172)', () => {
  it('[1] (R172) sección nombrada por su rótulo visible, con De y Asunto como texto', () => {
    const { container } = pintar();
    const sec = screen.getByRole('region', { name: 'Así lo recibe la familia' });
    expect(sec.tagName).toBe('SECTION');
    expect(screen.getByRole('heading', { name: 'Así lo recibe la familia' }).tagName).toBe('H3');
    const dts = [...container.querySelectorAll('.correo-cab dt')].map((d) => d.textContent);
    expect(dts).toEqual(['De', 'Asunto']);
    expect(container.querySelector('.correo-cab dd')!.textContent).toBe(DE);
    expect(container.querySelector('.correo-asunto')!.textContent).toBe(ASUNTO);
  });

  it('[1] (R172) el rótulo se puede cambiar', () => {
    pintar({ rotulo: 'Así lo recibe el apoderado' });
    expect(screen.getByRole('region', { name: 'Así lo recibe el apoderado' })).toBeInTheDocument();
  });

  it('[2] (R172) el cuerpo va en un iframe con srcdoc y un título que lo nombra', () => {
    const { container } = pintar();
    const f = marco(container);
    expect(f.getAttribute('title')).toBe(`Cuerpo del correo: ${ASUNTO}`);
    expect(f.getAttribute('srcdoc')).toBe(documentoCorreo(HTML, ASUNTO));
    expect(f.getAttribute('srcdoc')).toContain(`<body>${HTML}</body>`);
  });
});

describe('VistaPreviaCorreo · aislamiento (R172)', () => {
  it('[3] (R172) sandbox solo con allow-same-origin: sin scripts, ventanas, formularios ni navegación arriba', () => {
    const { container } = pintar();
    expect(marco(container).getAttribute('sandbox')).toBe('allow-same-origin');
  });

  it('[3] (R172) el documento lleva una CSP que no admite scripts', () => {
    const doc = documentoCorreo(HTML, ASUNTO);
    expect(doc).toMatch(/<meta http-equiv="Content-Security-Policy" content="default-src 'none';[^"]*">/);
    expect(doc).not.toMatch(/script-src/);
  });

  it('[3] (R172) el asunto se escapa en el <title> del documento', () => {
    expect(documentoCorreo('', 'a <b> & c')).toContain('<title>a &lt;b&gt; &amp; c</title>');
  });

  it('[4] (R172) un clic o un clic central sobre un enlace del correo se cancela; fuera de un enlace, no', () => {
    const { container } = pintar();
    const f = marco(container);
    const doc = f.contentDocument!;
    doc.body.innerHTML = '<p>texto <a href="https://ejemplo.edu.pe/si"><strong>Sí</strong></a></p>';
    fireEvent.load(f);
    const dentro = doc.querySelector('strong')!;
    for (const tipo of ['click', 'auxclick']) {
      const ev = new MouseEvent(tipo, { bubbles: true, cancelable: true });
      dentro.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(true);
    }
    const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
    doc.querySelector('p')!.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(false);
  });

  it('[4] (R172) frenarEnlace solo actúa sobre enlaces con href', () => {
    const a = document.createElement('a');
    const sin = { target: a, preventDefault: vi.fn() } as unknown as Event;
    frenarEnlace(sin);
    expect(sin.preventDefault).not.toHaveBeenCalled();
    a.href = 'https://ejemplo.edu.pe';
    const con = { target: a, preventDefault: vi.fn() } as unknown as Event;
    frenarEnlace(con);
    expect(con.preventDefault).toHaveBeenCalled();
  });

  it('[4] (R172) el documento lleva <base target="_blank"> y cursor normal en los enlaces', () => {
    const doc = documentoCorreo(HTML, ASUNTO);
    expect(doc).toContain('<base target="_blank">');
    expect(doc).toContain('a{cursor:default}');
  });

  it('[5] (R172) papel blanco fijo: color-scheme light con Canvas y CanvasText', () => {
    const doc = documentoCorreo(HTML, ASUNTO);
    expect(doc).toContain(':root{color-scheme:light}');
    expect(doc).toContain('html{background:Canvas;color:CanvasText}');
  });
});

describe('VistaPreviaCorreo · alto (R172)', () => {
  it('[6] (R172) el alto es el atributo height: 320 antes de medir y el del body del correo al cargar', () => {
    const { container } = pintar();
    const f = marco(container);
    expect(f.getAttribute('height')).toBe(String(ALTO_INICIAL_CORREO));
    expect(f.hasAttribute('style')).toBe(false);
    const body = f.contentDocument!.body;
    body.getBoundingClientRect = () => ({ height: 777.2 } as DOMRect);
    fireEvent.load(f);
    expect(f.getAttribute('height')).toBe('778');
  });

  it('[6] (R172) vuelve a medir al cambiar la ventana y al llegar una imagen; un 0 no se aplica', () => {
    const { container } = pintar();
    const f = marco(container);
    const body = f.contentDocument!.body;
    let h = 400;
    body.getBoundingClientRect = () => ({ height: h } as DOMRect);
    fireEvent.load(f);
    expect(f.getAttribute('height')).toBe('400');
    h = 600;
    fireEvent(window, new Event('resize'));
    expect(f.getAttribute('height')).toBe('600');
    h = 650;
    const img = f.contentDocument!.createElement('img');
    body.appendChild(img);
    act(() => { img.dispatchEvent(new Event('load')); });
    expect(f.getAttribute('height')).toBe('650');
    h = 0;
    fireEvent(window, new Event('resize'));
    expect(f.getAttribute('height')).toBe('650');
  });
});

describe('VistaPreviaCorreo · móvil (R172)', () => {
  const regla = (sel: string) => {
    const m = HOJA.match(new RegExp(`(^|\\n)${sel.replace(/[.*]/g, '\\$&')}\\s*\\{([^}]*)\\}`));
    return m ? m[2] : '';
  };
  it('[7] (R172) la hoja que viaja limita a 600 px y deja envolver remitente y asunto', () => {
    expect(regla('.correo')).toMatch(/max-width:\s*600px/);
    expect(regla('.correo')).toMatch(/min-width:\s*0/);
    expect(regla('.correo-cab dd')).toMatch(/overflow-wrap:\s*anywhere/);
    expect(regla('.correo-cab dd')).toMatch(/min-width:\s*0/);
    expect(regla('.correo-papel')).toMatch(/width:\s*100%/);
  });
  it('[7] (R172) dentro del correo, imágenes y tablas al ancho del papel y palabras largas partidas', () => {
    const doc = documentoCorreo(HTML, ASUNTO);
    expect(doc).toContain('img{max-width:100%;height:auto}');
    expect(doc).toContain('table{max-width:100%}');
    expect(doc).toMatch(/body\{[^}]*overflow-wrap:anywhere/);
  });
});

describe('VistaPreviaCorreo · estados (R172)', () => {
  it('[8] (R172) cargando: esqueleto de EstadoPantalla en lugar del papel, con De y Asunto', () => {
    const { container } = pintar({ estado: 'cargando' });
    expect(marco(container)).toBeNull();
    expect(container.querySelector('.correo-estado .ep.ep-cargando')).not.toBeNull();
    expect(container.querySelector('.correo-asunto')!.textContent).toBe(ASUNTO);
  });

  it('[8] (R172) error con onReintentar: ofrece «Reintentar» y lo llama', () => {
    const fn = vi.fn();
    const { container } = pintar({ estado: 'error', onReintentar: fn });
    expect(marco(container)).toBeNull();
    expect(screen.getByText('No se pudo armar la vista previa')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('[8] (R172) error sin onReintentar: sin botón, y la línea dice qué hacer', () => {
    pintar({ estado: 'error' });
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText(/Revisa la plantilla y vuelve a abrir la vista previa/)).toBeInTheDocument();
  });
});

describe('VistaPreviaCorreo · catálogo y entrega (R172)', () => {
  it('[9] (R172) el srcdoc estático del catálogo es el que arma documentoCorreo', () => {
    const m = CATALOGO.match(/<iframe class="correo-papel"[^>]*srcdoc="([^"]*)"/);
    expect(m).not.toBeNull();
    const des = m![1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const cuerpo = des.match(/<body>([\s\S]*)<\/body>/)![1];
    const titulo = des.match(/<title>([\s\S]*?)<\/title>/)![1]
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    expect(des).toBe(documentoCorreo(cuerpo, titulo));
  });

  it('[10] (R172) index.ts exporta la pieza y sus utilidades', () => {
    expect(raiz.VistaPreviaCorreo).toBe(VistaPreviaCorreo);
    expect(raiz.documentoCorreo).toBe(documentoCorreo);
    expect(raiz.frenarEnlace).toBe(frenarEnlace);
    expect(raiz.ALTO_INICIAL_CORREO).toBe(320);
  });
});
