/**
 * AJUSTE AUTOMÁTICO DE LUZ (R179) — regla 13 de «Foto de carnet».
 * Imágenes sintéticas de 60×80 (3:4): la cara es el óvalo de la silueta.
 */
import { describe, it, expect } from 'vitest';
import { ajustarLuz, OVALO_CARA, RANGO_CARA } from '../src/interno/ajusteLuz';

const AN = 60, AL = 80;
function imagen(cara: [number, number, number], fondo: (x: number, y: number) => [number, number, number]) {
  const d = new Uint8ClampedArray(AN * AL * 4);
  const s = AN / 300;
  for (let y = 0; y < AL; y++) for (let x = 0; x < AN; x++) {
    const dentro = ((x + 0.5 - OVALO_CARA.cx * s) / (OVALO_CARA.rx * s)) ** 2
      + ((y + 0.5 - OVALO_CARA.cy * s) / (OVALO_CARA.ry * s)) ** 2 <= 1;
    const [r, g, b] = dentro ? cara : fondo(x, y);
    const k = (y * AN + x) * 4;
    d[k] = r; d[k + 1] = g; d[k + 2] = b; d[k + 3] = 200;
  }
  return d;
}
// Un fondo con negro y blanco reales: así los niveles no estiran nada y se
// mide solo la exposición.
const fondoPleno = (x: number) => (x % 2 ? [0, 0, 0] : [255, 255, 255]) as [number, number, number];

describe('ajustarLuz (R179)', () => {
  it('[13] (R179) cara a oscuras: la sube hasta el borde inferior del rango', () => {
    const r = ajustarLuz(imagen([40, 40, 40], fondoPleno), AN, AL);
    expect(r.caraAntes).toBeLessThan(0.2);
    expect(r.caraDespues).toBeGreaterThan(RANGO_CARA.min - 0.03);
    expect(r.caraDespues).toBeLessThan(RANGO_CARA.min + 0.05);
    expect(r.cambio).toBe(true);
  });

  it('[13] (R179) cara algo pasada de luz: la baja hasta el borde superior del rango', () => {
    const r = ajustarLuz(imagen([205, 205, 205], fondoPleno), AN, AL);
    expect(r.caraAntes).toBeGreaterThan(RANGO_CARA.max);
    expect(r.caraDespues).toBeLessThan(RANGO_CARA.max + 0.03);
    expect(r.caraDespues).toBeGreaterThan(RANGO_CARA.max - 0.05);
    expect(r.cambio).toBe(true);
  });

  it('[13] (R179) cara quemada: baja, con tope (lo quemado no se recupera)', () => {
    const r = ajustarLuz(imagen([235, 235, 235], fondoPleno), AN, AL);
    expect(r.caraDespues).toBeLessThan(r.caraAntes - 0.1);
    expect(r.caraDespues).toBeGreaterThan(RANGO_CARA.max - 0.05);
  });

  it('[13] (R179) una piel oscura bien expuesta NO se aclara', () => {
    const r = ajustarLuz(imagen([110, 95, 85], fondoPleno), AN, AL);
    expect(r.caraAntes).toBeGreaterThan(RANGO_CARA.min);
    expect(Math.abs(r.caraDespues - r.caraAntes)).toBeLessThan(0.02);
    expect(r.cambio).toBe(false);
  });

  it('[13] (R179) mide la CARA, no la ventana de detrás: un fondo quemado no oscurece una cara correcta', () => {
    const r = ajustarLuz(imagen([140, 120, 110], (x) => (x % 7 ? [255, 255, 255] : [0, 0, 0])), AN, AL);
    expect(Math.abs(r.caraDespues - r.caraAntes)).toBeLessThan(0.03);
  });

  it('[13] (R179) dominante de color: el mundo gris la recorta, como mucho un 10 %', () => {
    const r = ajustarLuz(imagen([200, 120, 110], () => [220, 120, 120]), AN, AL);
    const k = 0;
    expect(r.datos[k]).toBeLessThan(220);
    expect(r.datos[k]).toBeGreaterThanOrEqual(Math.floor(220 * 0.9 * 0.8));
  });

  it('[13] (R179) no toca la entrada y conserva el canal alfa', () => {
    const d = imagen([40, 40, 40], fondoPleno);
    const copia = d.slice();
    const r = ajustarLuz(d, AN, AL);
    expect(d).toEqual(copia);
    for (let i = 3; i < r.datos.length; i += 4) expect(r.datos[i]).toBe(200);
  });
});
