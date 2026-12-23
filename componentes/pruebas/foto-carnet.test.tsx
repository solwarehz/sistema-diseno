/**
 * FOTO DE CARNET (R179)
 *
 * Las reglas son las de la sección «Foto de carnet» de `comportamiento.md`;
 * cada título lleva el número de la suya. jsdom no tiene cámara, lienzo ni
 * sensores: se suplen `getUserMedia` (un flujo con pistas que se pueden
 * contar), `matchMedia` (táctil y apaisada a voluntad), `deviceorientation`
 * (se despacha a mano) y el lienzo (se anota lo que se dibuja). Lo que se ve a
 * 360 px y en un teléfono de verdad se mide fuera de aquí.
 */
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  FotoCarnet, recorteCentrado, giroPorGravedad, SILUETA_BUSTO, PROPORCION_CARNET,
} from '../src/FotoCarnet';
import { lienzoABlob } from '../src/interno/EditorEncuadre';
import * as raiz from '../src/index';

const HOJA = readFileSync(resolve(process.cwd(), '..', 'sistema', 'componentes', 'componentes.css'), 'utf8');

// ── Suplencias ──────────────────────────────────────────────────────────────

type PistaFalsa = { stop: ReturnType<typeof vi.fn>; kind: string };
let flujos: { pistas: PistaFalsa[] }[] = [];
let getUserMedia: ReturnType<typeof vi.fn>;
let camaras = 1;
let medios = { tactil: false, apaisada: false };
const oyentes = new Set<() => void>();
let dibujado: unknown[][] = [];
let lienzos: HTMLCanvasElement[] = [];

function flujoFalso() {
  const pistas = [{ stop: vi.fn(), kind: 'video' }];
  const f = { pistas };
  flujos.push(f);
  return { getTracks: () => pistas } as unknown as MediaStream;
}

function ponerMedios(m: Partial<typeof medios>) {
  medios = { ...medios, ...m };
  act(() => { oyentes.forEach((f) => f()); });
}

class ImagenFalsa {
  onload: (() => void) | null = null;
  naturalWidth = 1200;
  naturalHeight = 900;
  set src(_: string) { queueMicrotask(() => this.onload?.()); }
}

beforeEach(() => {
  flujos = []; dibujado = []; lienzos = []; camaras = 1;
  medios = { tactil: false, apaisada: false };
  oyentes.clear();
  Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
  getUserMedia = vi.fn(async () => flujoFalso());
  Object.defineProperty(navigator, 'mediaDevices', {
    configurable: true,
    value: {
      getUserMedia,
      enumerateDevices: vi.fn(async () =>
        Array.from({ length: camaras }, (_, k) => ({ kind: 'videoinput', deviceId: String(k) }))),
    },
  });
  window.matchMedia = vi.fn((q: string) => ({
    get matches() {
      if (q === '(pointer: coarse)') return medios.tactil;
      if (q === '(orientation: landscape)') return medios.apaisada;
      return false;
    },
    media: q,
    addEventListener: (_: string, f: () => void) => oyentes.add(f),
    removeEventListener: (_: string, f: () => void) => oyentes.delete(f),
  })) as unknown as typeof window.matchMedia;
  HTMLMediaElement.prototype.play = vi.fn(async () => {});
  Object.defineProperty(HTMLVideoElement.prototype, 'videoWidth', { configurable: true, get: () => 1920 });
  Object.defineProperty(HTMLVideoElement.prototype, 'videoHeight', { configurable: true, get: () => 1080 });
  vi.stubGlobal('Image', ImagenFalsa);
  URL.createObjectURL = vi.fn(() => 'blob:foto');
  URL.revokeObjectURL = vi.fn();
  HTMLCanvasElement.prototype.getContext = vi.fn(function (this: HTMLCanvasElement) {
    lienzos.push(this);
    return { clearRect: vi.fn(), drawImage: (...a: unknown[]) => dibujado.push(a) };
  }) as unknown as typeof HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.toBlob = function (cb: BlobCallback, tipo?: string) {
    cb(new Blob(['x'], { type: tipo ?? 'image/png' }));
  };
});

afterEach(() => { vi.unstubAllGlobals(); });

const pintar = (p: Partial<Parameters<typeof FotoCarnet>[0]> = {}) =>
  render(<FotoCarnet etiqueta="Foto del alumno" onCambio={() => {}} {...p} />);

const boton = (nombre: string | RegExp) => screen.getByRole('button', { name: nombre });

async function abrir() {
  await act(async () => { fireEvent.click(boton('Abrir cámara')); });
}

// ── Cálculo ─────────────────────────────────────────────────────────────────

describe('FotoCarnet · recorte y giro (R179)', () => {
  it('[2] (R179) el recorte es el 3:4 más grande y centrado: el mismo que enseña object-fit: cover', () => {
    expect(PROPORCION_CARNET).toBe(0.75);
    expect(recorteCentrado(1920, 1080)).toEqual({ x: 555, y: 0, w: 810, h: 1080 });
    expect(recorteCentrado(720, 1280)).toEqual({ x: 0, y: 160, w: 720, h: 960 });
    expect(recorteCentrado(600, 800)).toEqual({ x: 0, y: 0, w: 600, h: 800 });
  });

  it('[3] (R179) la gravedad dice de qué lado está el teléfono, con histéresis', () => {
    expect(giroPorGravedad(90, 0, null)).toBe('vertical');
    expect(giroPorGravedad(0, 90, null)).toBe('horizontal');
    expect(giroPorGravedad(0, -90, 'vertical')).toBe('horizontal');
    expect(giroPorGravedad(-90, 0, null)).toBe('vertical');
    // 45°: se queda lo que había.
    expect(giroPorGravedad(45, 90, 'vertical')).toBe('vertical');
    expect(giroPorGravedad(45, 90, 'horizontal')).toBe('horizontal');
    // Tumbado sobre la mesa, o sin datos: no decide.
    expect(giroPorGravedad(2, 3, 'horizontal')).toBe('horizontal');
    expect(giroPorGravedad(2, 3, null)).toBeNull();
    expect(giroPorGravedad(null, null, 'vertical')).toBe('vertical');
  });
});

// ── Estructura ──────────────────────────────────────────────────────────────

describe('FotoCarnet · estructura (R179)', () => {
  it('[1] (R179) un grupo nombrado por su rótulo, con la silueta y «Abrir cámara»', () => {
    const { container } = pintar();
    expect(screen.getByRole('group', { name: 'Foto del alumno' })).toBeInTheDocument();
    const guia = container.querySelector('.fcar-visor svg.fcar-guia')!;
    expect(guia.getAttribute('aria-hidden')).toBe('true');
    expect(guia.getAttribute('viewBox')).toBe('0 0 300 400');
    expect(guia.querySelector('.fcar-linea')!.getAttribute('d')).toBe(SILUETA_BUSTO);
    expect(guia.querySelector('.fcar-velo')!.getAttribute('fill-rule')).toBe('evenodd');
    expect(boton('Abrir cámara')).toBeEnabled();
    expect(boton('Elegir un archivo')).toBeInTheDocument();
    expect(getUserMedia).not.toHaveBeenCalled();
  });

  it('[1] (R179) con foto en la ficha, se ve la foto y se ofrece volver a tomar', () => {
    const { container } = pintar({ valor: '/fotos/12.webp' });
    expect(container.querySelector('.fcar-img')!.getAttribute('src')).toBe('/fotos/12.webp');
    expect(container.querySelector('.fcar-guia')).toBeNull();
    expect(boton('Volver a tomar')).toBeInTheDocument();
  });

  it('[10] (R179) error y nota en las piezas comunes; el error describe al botón principal', () => {
    const { container } = pintar({ error: 'Falta la foto', nota: 'Cabeza y hombros, sin gorra' });
    const err = container.querySelector('.cx-error')!;
    expect(err.textContent).toBe('Falta la foto');
    expect(boton('Abrir cámara').getAttribute('aria-describedby')).toBe(err.id);
    expect(container.querySelector('.cx-nota')!.textContent).toBe('Cabeza y hombros, sin gorra');
  });
});

// ── Cámara ──────────────────────────────────────────────────────────────────

describe('FotoCarnet · cámara en vivo (R179)', () => {
  it('[1][5] (R179) abre la cámara TRASERA por omisión, sin audio, y enseña el vídeo bajo la silueta', async () => {
    const { container } = pintar();
    await abrir();
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    const pedido = getUserMedia.mock.calls[0][0];
    expect(pedido.audio).toBe(false);
    expect(pedido.video.facingMode).toEqual({ ideal: 'environment' });
    const v = container.querySelector('video.fcar-video') as HTMLVideoElement;
    expect(v).not.toBeNull();
    expect(v.hasAttribute('playsinline')).toBe(true);
    expect(v.muted).toBe(true);
    expect(v.classList.contains('fcar-espejo')).toBe(false);
    expect(container.querySelector('.fcar-guia')).not.toBeNull();
    expect(boton('Tomar foto')).toBeEnabled();
  });

  it('[5] (R179) con dos cámaras ofrece la frontal; al cambiar apaga la anterior y la vista va en espejo', async () => {
    camaras = 2;
    const { container } = pintar();
    await abrir();
    await act(async () => { fireEvent.click(boton('Usar la cámara frontal')); });
    expect(flujos[0].pistas[0].stop).toHaveBeenCalled();
    expect(getUserMedia.mock.calls[1][0].video.facingMode).toEqual({ ideal: 'user' });
    expect(container.querySelector('video')!.classList.contains('fcar-espejo')).toBe(true);
    expect(boton('Usar la cámara trasera')).toBeInTheDocument();
  });

  it('[5] (R179) con una sola cámara no ofrece cambiar', async () => {
    pintar();
    await abrir();
    expect(screen.queryByRole('button', { name: /cámara frontal/ })).toBeNull();
  });

  it('[3] (R179) teléfono con la pantalla girada: aviso y disparo apagado hasta volver a vertical', async () => {
    medios = { tactil: true, apaisada: false };
    const { container } = pintar();
    await abrir();
    expect(boton('Tomar foto')).toBeEnabled();
    ponerMedios({ apaisada: true });
    const aviso = screen.getByRole('status');
    expect(aviso.textContent).toBe('Pon el teléfono en vertical');
    expect(aviso.classList.contains('fcar-aviso')).toBe(true);
    expect(boton('Tomar foto')).toBeDisabled();
    expect(boton('Tomar foto').getAttribute('aria-describedby')).toBe(aviso.id);
    ponerMedios({ apaisada: false });
    expect(container.querySelector('.fcar-aviso')).toBeNull();
    expect(boton('Tomar foto')).toBeEnabled();
  });

  it('[3] (R179) teléfono de lado con el giro bloqueado: lo dice la gravedad, aunque la pantalla siga vertical', async () => {
    medios = { tactil: true, apaisada: false };
    pintar();
    await abrir();
    const girar = (beta: number, gamma: number) => act(() => {
      const e = new Event('deviceorientation') as Event & { beta: number; gamma: number };
      Object.assign(e, { beta, gamma });
      window.dispatchEvent(e);
    });
    girar(5, 88);
    expect(boton('Tomar foto')).toBeDisabled();
    expect(screen.getByRole('status').textContent).toBe('Pon el teléfono en vertical');
    girar(85, 3);
    expect(boton('Tomar foto')).toBeEnabled();
  });

  it('[3] (R179) en la PC (puntero fino) apaisado es lo normal: no se bloquea', async () => {
    medios = { tactil: false, apaisada: true };
    pintar();
    await abrir();
    expect(boton('Tomar foto')).toBeEnabled();
    expect(screen.queryByText('Pon el teléfono en vertical')).toBeNull();
  });

  it('[2][4] (R179) disparar congela un 600×800 recortado del centro; «Volver a tomar» vuelve sin pedir otra cámara', async () => {
    const { container } = pintar();
    await abrir();
    fireEvent.click(boton('Tomar foto'));
    const lienzo = lienzos.at(-1)!;
    expect([lienzo.width, lienzo.height]).toEqual([600, 800]);
    expect(dibujado.at(-1)!.slice(1)).toEqual([555, 0, 810, 1080, 0, 0, 600, 800]);
    expect(container.querySelector('.fcar-img')!.getAttribute('src')).toBe('blob:foto');
    expect(container.querySelector('video')).toBeNull();
    expect(container.querySelector('.fcar-guia')).toBeNull();
    expect(boton('Usar esta foto')).toBeInTheDocument();
    await act(async () => { fireEvent.click(boton('Volver a tomar')); });
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:foto');
    expect(container.querySelector('video')).not.toBeNull();
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(flujos[0].pistas[0].stop).not.toHaveBeenCalled();
  });

  it('[2] (R179) `lado` cambia el ancho exportado y el alto sigue en 3:4', async () => {
    pintar({ lado: 450 });
    await abrir();
    fireEvent.click(boton('Tomar foto'));
    expect([lienzos.at(-1)!.width, lienzos.at(-1)!.height]).toEqual([450, 600]);
  });

  it('[4][7] (R179) aceptar entrega el Blob y APAGA la cámara', async () => {
    const onCambio = vi.fn();
    const { container } = pintar({ onCambio });
    await abrir();
    fireEvent.click(boton('Tomar foto'));
    fireEvent.click(boton('Usar esta foto'));
    expect(onCambio).toHaveBeenCalledTimes(1);
    const r = onCambio.mock.calls[0][0];
    expect(r.archivo).toBeInstanceOf(Blob);
    expect(r.url).toBe('blob:foto');
    expect(flujos[0].pistas[0].stop).toHaveBeenCalled();
    expect(container.querySelector('video')).toBeNull();
    expect(container.querySelector('.fcar-img')!.getAttribute('src')).toBe('blob:foto');
    expect(boton('Volver a tomar')).toBeInTheDocument();
  });

  it('[7] (R179) desmontar (cancelar el formulario) apaga la cámara', async () => {
    const { unmount } = pintar();
    await abrir();
    unmount();
    expect(flujos[0].pistas[0].stop).toHaveBeenCalled();
  });

  it('[7] (R179) si el permiso llega cuando ya se desmontó, la cámara se apaga sin usarse', async () => {
    let soltar: (s: MediaStream) => void = () => {};
    getUserMedia.mockImplementationOnce(() => new Promise((r) => { soltar = r; }));
    const { unmount } = pintar();
    await abrir();
    unmount();
    const s = flujoFalso();
    await act(async () => { soltar(s); });
    expect(flujos.at(-1)!.pistas[0].stop).toHaveBeenCalled();
  });

  it('[7] (R179) la pestaña oculta apaga la cámara', async () => {
    pintar();
    await abrir();
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(flujos[0].pistas[0].stop).toHaveBeenCalled();
    expect(boton('Abrir cámara')).toBeInTheDocument();
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
  });

  it('[1] (R179) `encenderAlMontar` abre la cámara sin pulsar nada', async () => {
    await act(async () => { pintar({ encenderAlMontar: true }); });
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(boton('Tomar foto')).toBeInTheDocument();
  });

  it('[1] (R179) mientras el navegador pregunta, el disparo espera y lo dice', async () => {
    getUserMedia.mockImplementationOnce(() => new Promise(() => {}));
    pintar();
    await abrir();
    expect(boton('Tomar foto')).toBeDisabled();
    expect(screen.getByRole('status').textContent).toBe('Esperando el permiso para usar la cámara…');
  });
});

// ── Sin cámara ──────────────────────────────────────────────────────────────

describe('FotoCarnet · sin cámara, la salida de siempre (R179)', () => {
  const casos: [string, string, RegExp][] = [
    ['NotAllowedError', 'permiso', /No hay permiso para usar la cámara/],
    ['NotFoundError', 'sin-camara', /No se encontró una cámara/],
  ];
  for (const [nombre, motivo, texto] of casos) {
    it(`[6] (R179) ${nombre} (${motivo}): mensaje en su sitio y «Elegir un archivo» como acción principal`, async () => {
      getUserMedia.mockRejectedValueOnce(Object.assign(new Error('x'), { name: nombre }));
      const { container } = pintar();
      await abrir();
      expect(screen.getByRole('status').textContent).toMatch(texto);
      const principal = container.querySelector('.fcar-acciones button')!;
      expect(principal.textContent).toBe('Elegir un archivo');
      expect(principal.className).toContain('btn-1');
      expect(screen.getAllByRole('button', { name: 'Elegir un archivo' })).toHaveLength(1);
    });
  }

  it('[6] (R179) cámara ocupada: ofrece probar otra vez', async () => {
    getUserMedia.mockRejectedValueOnce(Object.assign(new Error('x'), { name: 'NotReadableError' }));
    pintar();
    await abrir();
    expect(screen.getByRole('status').textContent).toMatch(/no responde/);
    await act(async () => { fireEvent.click(boton('Probar otra vez')); });
    expect(getUserMedia).toHaveBeenCalledTimes(2);
  });

  it('[6] (R179) sin https lo dice al montar, sin esperar al clic', () => {
    Object.defineProperty(window, 'isSecureContext', { value: false, configurable: true });
    pintar();
    expect(screen.getByRole('status').textContent).toMatch(/https/);
    expect(getUserMedia).not.toHaveBeenCalled();
  });

  it('[6] (R179) navegador sin getUserMedia: «sin cámara»', async () => {
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: undefined });
    pintar();
    await abrir();
    expect(screen.getByRole('status').textContent).toMatch(/No se encontró una cámara/);
  });

  it('[6] (R179) un archivo se encuadra en el MISMO 3:4 y con la MISMA silueta, sin capas', async () => {
    const onCambio = vi.fn();
    const { container } = pintar({ onCambio });
    const input = container.querySelector('input[type="file"]')!;
    await act(async () => {
      fireEvent.change(input, { target: { files: [new File(['f'], 'f.jpg', { type: 'image/jpeg' })] } });
    });
    expect(container.querySelector('dialog')).toBeNull();
    const marco = container.querySelector('.ci-marco-editor')!;
    const lienzo = marco.querySelector('canvas.ci-lienzo')!;
    expect([lienzo.getAttribute('width'), lienzo.getAttribute('height')]).toEqual(['300', '400']);
    expect(marco.querySelector('svg.fcar-guia .fcar-linea')!.getAttribute('d')).toBe(SILUETA_BUSTO);
    fireEvent.click(boton('Usar esta foto'));
    expect(onCambio).toHaveBeenCalledTimes(1);
    const corte = lienzos.at(-1)!;
    expect([corte.width, corte.height]).toEqual([600, 800]);
    expect(container.querySelector('.fcar-img')!.getAttribute('src')).toBe('blob:foto');
  });

  it('[6] (R179) cancelar el encuadre vuelve al principio', async () => {
    const { container } = pintar();
    await act(async () => {
      fireEvent.change(container.querySelector('input[type="file"]')!,
        { target: { files: [new File(['f'], 'f.jpg', { type: 'image/jpeg' })] } });
    });
    fireEvent.click(boton('Cancelar'));
    expect(container.querySelector('.ci-marco-editor')).toBeNull();
    expect(boton('Abrir cámara')).toBeInTheDocument();
  });

  it('[6] (R179) elegir un archivo con la cámara encendida la apaga', async () => {
    const { container } = pintar();
    await abrir();
    await act(async () => {
      fireEvent.change(container.querySelector('input[type="file"]')!,
        { target: { files: [new File(['f'], 'f.jpg', { type: 'image/jpeg' })] } });
    });
    expect(flujos[0].pistas[0].stop).toHaveBeenCalled();
  });
});

// ── Salida ──────────────────────────────────────────────────────────────────

describe('FotoCarnet · formato de salida (R179)', () => {
  it('[2] (R179) WebP; donde el navegador no lo produce, JPEG y no PNG', () => {
    const tipos: string[] = [];
    const lienzo = document.createElement('canvas');
    lienzo.toBlob = (cb: BlobCallback, tipo?: string) => {
      tipos.push(tipo ?? '');
      cb(new Blob(['x'], { type: tipo === 'image/jpeg' ? 'image/jpeg' : 'image/png' }));
    };
    let r: Blob | null = null;
    lienzoABlob(lienzo, 'jpeg', (b) => { r = b; });
    expect(tipos).toEqual(['image/webp', 'image/jpeg']);
    expect(r!.type).toBe('image/jpeg');
    // La reserva PNG es la de siempre de CargaImagen y CargaId: no cambia.
    tipos.length = 0;
    lienzoABlob(lienzo, 'png', (b) => { r = b; });
    expect(tipos).toEqual(['image/webp']);
    expect(r!.type).toBe('image/png');
  });
});

// ── Hoja e índice ───────────────────────────────────────────────────────────

describe('FotoCarnet · hoja y entrega (R179)', () => {
  it('[8] (R179) el visor es 3:4 con tope de ancho y de alto, sin @media', () => {
    const regla = HOJA.match(/\.fcar-visor, \.fcar \.ci-marco-editor ?\{[^}]*\}/)![0];
    expect(regla).toContain('aspect-ratio: 3 / 4');
    expect(regla).toContain('width: min(100%, 18rem, 41svh)');
    expect(regla).toContain('width: min(100%, 18rem, 41vh)');
    expect(HOJA).toMatch(/\.fcar-aviso ?\{[^}]*background: var\(--marco-fondo\)[^}]*color: var\(--marco-texto\)/);
  });

  it('[11] (R179) index.ts exporta el componente y sus piezas', () => {
    expect(raiz.FotoCarnet).toBe(FotoCarnet);
    expect(raiz.recorteCentrado).toBe(recorteCentrado);
    expect(raiz.giroPorGravedad).toBe(giroPorGravedad);
    expect(raiz.SILUETA_BUSTO).toBe(SILUETA_BUSTO);
    expect(raiz.PROPORCION_CARNET).toBe(PROPORCION_CARNET);
  });
});
