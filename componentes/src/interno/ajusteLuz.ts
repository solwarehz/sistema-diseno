/**
 * AJUSTE AUTOMÁTICO DE LUZ — R179, para `FotoCarnet`
 *
 * NO ES UN FILTRO DE RETRATO. No suaviza piel ni toca el fondo: una foto de
 * carnet tiene que identificar a la persona. Corrige solo lo que la luz del
 * salón estropea, y poco:
 *
 *   1 · niveles  — el rango real de la imagen se estira hasta 0–255 (quita el
 *                  velo gris de una foto lavada), con el estiramiento acotado;
 *   2 · color    — mundo gris sobre la imagen entera, con ganancias de ±10 %
 *                  como mucho (la cara amarilla bajo un fluorescente);
 *   3 · exposición — una curva gamma que lleva el brillo de LA CARA a un rango
 *                  correcto.
 *
 * SE MIDE SOLO DENTRO DEL ÓVALO DE LA CARA de la silueta. Medir la imagen
 * entera hace que una ventana detrás del alumno oscurezca su cara.
 *
 * Y SE CORRIGE HACIA UN RANGO, NO HACIA UN VALOR. Llevar toda cara al mismo
 * brillo aclararía a la fuerza las pieles oscuras bien expuestas. Solo se
 * toca la cara que está fuera de [0,35 – 0,70] de luma media, y se lleva al
 * borde más cercano de ese rango, no al centro.
 *
 * Pura y sin DOM: recibe y devuelve píxeles RGBA, así que se prueba sin
 * lienzo.
 */

/** El óvalo de la cara en el lienzo de 300×400 de la silueta. */
export const OVALO_CARA = { cx: 150, cy: 148, rx: 66, ry: 86 } as const;

/** Rango de luma media de la cara que se considera bien expuesto. */
export const RANGO_CARA = { min: 0.35, max: 0.7 } as const;

export type ResultadoAjuste = {
  /** Los píxeles ajustados (copia; los de entrada no se tocan). */
  datos: Uint8ClampedArray;
  /** ¿Cambió algo que se note? Si no, no hace falta ofrecer «sin ajuste». */
  cambio: boolean;
  /** Luma media de la cara antes y después (0–1), para pruebas y depuración. */
  caraAntes: number;
  caraDespues: number;
};

const luma = (r: number, g: number, b: number) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

/** Percentil `p` (0–1) de un histograma de 256 cubos con `n` muestras. */
function percentil(h: Uint32Array, n: number, p: number): number {
  const meta = p * n;
  let acum = 0;
  for (let i = 0; i < 256; i++) { acum += h[i]; if (acum >= meta) return i; }
  return 255;
}

/**
 * Ajusta la luz de una imagen RGBA de `ancho`×`alto`, cuya proporción es la de
 * la silueta (3:4): el óvalo de la cara se escala a ese tamaño.
 */
export function ajustarLuz(rgba: Uint8ClampedArray, ancho: number, alto: number): ResultadoAjuste {
  const n = ancho * alto;
  const sx = ancho / 300;
  const sy = alto / 400;
  const cx = OVALO_CARA.cx * sx, cy = OVALO_CARA.cy * sy;
  const rx = OVALO_CARA.rx * sx, ry = OVALO_CARA.ry * sy;
  const enCara = (x: number, y: number) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;

  // ── 1 · Niveles: percentiles 0,5 y 99,5 de la luma de toda la imagen.
  const hist = new Uint32Array(256);
  let sr = 0, sg = 0, sb = 0;
  for (let i = 0; i < n; i++) {
    const r = rgba[i * 4], g = rgba[i * 4 + 1], b = rgba[i * 4 + 2];
    hist[Math.round(luma(r, g, b) * 255)]++;
    sr += r; sg += g; sb += b;
  }
  let bajo = percentil(hist, n, 0.005);
  let alto_ = percentil(hist, n, 0.995);
  // Estirar como mucho 1,25 veces: más saca ruido de una foto oscura.
  const rango = Math.max(1, alto_ - bajo);
  if (255 / rango > 1.25) {
    const ventana = 255 / 1.25;
    alto_ = Math.min(255, Math.max(0, bajo - (ventana - rango) / 2) + ventana);
    bajo = alto_ - ventana;
  }
  const estirar = (v: number) => Math.min(255, Math.max(0, ((v - bajo) * 255) / Math.max(1, alto_ - bajo)));

  // ── 2 · Color: mundo gris, ganancias acotadas a ±10 %.
  const media = (sr + sg + sb) / (3 * n) || 1;
  const gan = [sr, sg, sb].map((s) => Math.min(1.1, Math.max(0.9, media / ((s / n) || 1))));

  // Tabla intermedia (niveles + color) por canal, y luma de la cara con ella.
  const tabla = [0, 1, 2].map((c) => {
    const t = new Float64Array(256);
    for (let v = 0; v < 256; v++) t[v] = Math.min(255, estirar(v) * gan[c]);
    return t;
  });
  let sumaAntes = 0, sumaMedia = 0, cuenta = 0;
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      if (!enCara(x + 0.5, y + 0.5)) continue;
      const i = (y * ancho + x) * 4;
      sumaAntes += luma(rgba[i], rgba[i + 1], rgba[i + 2]);
      sumaMedia += luma(tabla[0][rgba[i]], tabla[1][rgba[i + 1]], tabla[2][rgba[i + 2]]);
      cuenta++;
    }
  }
  const caraAntes = cuenta ? sumaAntes / cuenta : 0.5;
  const caraMedia = cuenta ? sumaMedia / cuenta : 0.5;

  // ── 3 · Exposición: gamma solo si la cara queda fuera del rango, y hacia
  // el borde más cercano. Acotada para no inventar luz que no hay.
  let gamma = 1;
  const m = Math.min(0.98, Math.max(0.02, caraMedia));
  if (m < RANGO_CARA.min) gamma = Math.log(RANGO_CARA.min) / Math.log(m);
  else if (m > RANGO_CARA.max) gamma = Math.log(RANGO_CARA.max) / Math.log(m);
  // Topes: 0,45 para aclarar y 3 para oscurecer. Una cara quemada del todo
  // baja, pero no hasta el rango: el detalle que el sensor no guardó no se
  // recupera, y una curva más fuerte solo aplastaría las sombras.
  gamma = Math.min(3, Math.max(0.45, gamma));

  const lut = tabla.map((t) => {
    const l = new Uint8ClampedArray(256);
    for (let v = 0; v < 256; v++) l[v] = Math.round(255 * Math.pow(t[v] / 255, gamma));
    return l;
  });

  const datos = new Uint8ClampedArray(rgba.length);
  let maxDif = 0;
  let sumaDespues = 0;
  for (let i = 0; i < n; i++) {
    const k = i * 4;
    const r = lut[0][rgba[k]], g = lut[1][rgba[k + 1]], b = lut[2][rgba[k + 2]];
    datos[k] = r; datos[k + 1] = g; datos[k + 2] = b; datos[k + 3] = rgba[k + 3];
    maxDif = Math.max(maxDif, Math.abs(r - rgba[k]), Math.abs(g - rgba[k + 1]), Math.abs(b - rgba[k + 2]));
  }
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      if (!enCara(x + 0.5, y + 0.5)) continue;
      const k = (y * ancho + x) * 4;
      sumaDespues += luma(datos[k], datos[k + 1], datos[k + 2]);
    }
  }
  return {
    datos,
    // Menos de 6 niveles de diferencia no se ve: no se ofrece el interruptor.
    cambio: maxDif >= 6,
    caraAntes,
    caraDespues: cuenta ? sumaDespues / cuenta : caraAntes,
  };
}
