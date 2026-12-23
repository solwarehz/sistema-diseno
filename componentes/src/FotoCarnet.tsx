/**
 * FOTO DE CARNET — R179 (SPEC Talleres 16, «Asistencia › Fotos»)
 *
 * La cámara EN VIVO dentro de la pantalla, con la silueta de un busto encima
 * para colocar la cara y los hombros, y un recorte vertical 3:4 que sale igual
 * en todos los alumnos. El personal toma la foto de un salón entero seguido
 * —hasta treinta, uno tras otro—, y la foto va al carnet y a la asistencia.
 *
 * POR QUÉ NO ES UN MODO DE `CargaImagen`. Aquella abre el selector de archivos
 * y encuadra en un `Dialogo`; el producto que pide esto no usa capas: la pieza
 * va dentro del formulario que se abre ARRIBA de la tabla y la empuja. Meter la
 * cámara en `CargaImagen` le daba dos guiones —uno en capa, otro en flujo— bajo
 * el mismo nombre. Se comparte lo que de verdad es igual: `EditorEncuadre` (la
 * salida «Elegir un archivo»), `Boton`, `Icono` y las piezas `.cx-*` de rótulo,
 * error y nota.
 *
 * EL GIRO NO SE BLOQUEA, SE DETECTA. Safari no implementa
 * `screen.orientation.lock()`. Se miran dos cosas, y solo en pantallas
 * táctiles (en la PC la cámara web es apaisada y es lo normal):
 *   · `matchMedia('(orientation: landscape)')` — la pantalla giró;
 *   · la gravedad (`deviceorientation`) — el teléfono está de lado aunque la
 *     pantalla NO haya girado, que es lo que pasa con el bloqueo de giro
 *     puesto. Sin esto, la pantalla sigue en vertical, el navegador entrega el
 *     cuadro como si el teléfono estuviera derecho y la foto sale TUMBADA.
 * En cualquiera de los dos casos: «Pon el teléfono en vertical» y el disparo
 * apagado hasta que se gire.
 *
 * LA CÁMARA SE APAGA —se detienen las pistas— al aceptar, al desmontar, al
 * ocultarse la pestaña y antes de cambiar de cámara. En un bucle de treinta no
 * puede quedar encendida entre alumno y alumno.
 *
 * LA LUZ SE AJUSTA SOLA (`interno/ajusteLuz.ts`): niveles, color y exposición
 * medidos en la cara. La revisión enseña la foto ajustada con un interruptor
 * «Ajustar la luz» para quedarse con la original. No hay filtros de retrato:
 * una foto de carnet tiene que identificar.
 *
 * ANDROID PRIMERO (lo dijo el responsable: casi todo el personal usa Android).
 * Chrome en Android produce WebP y lee la gravedad sin pedir permiso. En el
 * iPhone, WebKit no codifica WebP desde un lienzo y la foto sale en JPEG: el
 * servidor del producto la convierte a WebP al recibirla.
 */

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Boton } from './Boton';
import { Icono } from './Icono';
import { Interruptor } from './Interruptor';
import { EditorEncuadre, lienzoABlob, type ManejoEncuadre } from './interno/EditorEncuadre';
import { ajustarLuz } from './interno/ajusteLuz';

/** Ancho : alto del recorte. Vertical, cabeza y hombros. */
export const PROPORCION_CARNET = 3 / 4;

/**
 * La silueta, en un lienzo de 300×400 (3:4): la cabeza es un óvalo de 132×172
 * con el tope a 62 px y la barbilla a 234; los hombros salen del cuello a 266
 * y llegan a los bordes abajo. Un solo trazado cerrado: sirve para el velo de
 * fuera (con `evenodd` contra el rectángulo) y para la línea.
 */
export const SILUETA_BUSTO =
  'M124 227L124 266C96 276 40 290 26 330C18 352 14 376 14 400L286 400'
  + 'C286 376 282 352 274 330C260 290 204 276 176 266L176 227A66 86 0 1 0 124 227Z';

/**
 * El rectángulo 3:4 más grande, centrado, que cabe en un cuadro de w×h. Es el
 * mismo que enseña el `<video>` con `object-fit: cover` dentro del visor 3:4:
 * por eso lo que se ve es lo que sale.
 */
export function recorteCentrado(w: number, h: number, proporcion = PROPORCION_CARNET) {
  const cw = w / h > proporcion ? h * proporcion : w;
  const ch = w / h > proporcion ? h : w / proporcion;
  return { x: (w - cw) / 2, y: (h - ch) / 2, w: cw, h: ch };
}

export type Giro = 'vertical' | 'horizontal';

/**
 * De qué lado está el teléfono según la gravedad, RESPECTO DE LA PANTALLA.
 * `beta` y `gamma` son los de `DeviceOrientationEvent` en grados y van referidos
 * a la orientación NATURAL del aparato: en un teléfono, la vertical; en muchas
 * tablets Android, la apaisada. `anguloPantalla` es `screen.orientation.angle`,
 * referido a esa misma orientación natural: con 90 o 270 los ejes se cruzan, y
 * sin cruzarlos una tablet apaisada de origen sostenida en vertical se leía
 * «horizontal» y no dejaba disparar en ninguna postura.
 *
 * Derecho: beta ≈ 90, gamma ≈ 0. De lado: beta ≈ 0, gamma ≈ ±90. Por debajo de
 * 35° es vertical, por encima de 55° horizontal, y entre medias se queda lo que
 * había (histéresis: sin ella, sostenerlo a 45° encendería y apagaría el
 * disparo sin parar). Tumbado sobre la mesa, o sin datos, no decide.
 */
export function giroPorGravedad(
  beta: number | null | undefined,
  gamma: number | null | undefined,
  anterior: Giro | null,
  anguloPantalla = 0,
): Giro | null {
  if (beta == null || gamma == null) return anterior;
  const b = (beta * Math.PI) / 180;
  const g = (gamma * Math.PI) / 180;
  let x = Math.abs(Math.cos(b) * Math.sin(g));
  let y = Math.abs(Math.sin(b));
  if ((((Math.round(anguloPantalla / 90) % 4) + 4) % 2) === 1) [x, y] = [y, x];
  if (Math.hypot(x, y) < 0.5) return anterior;
  const angulo = (Math.atan2(x, y) * 180) / Math.PI;
  if (angulo > 55) return 'horizontal';
  if (angulo < 35) return 'vertical';
  return anterior ?? (angulo >= 45 ? 'horizontal' : 'vertical');
}

/** `addEventListener` en `MediaQueryList`, con `addListener` para Safari < 14. */
function escuchar(m: MediaQueryList, f: () => void): () => void {
  if (m.addEventListener) { m.addEventListener('change', f); return () => m.removeEventListener('change', f); }
  m.addListener(f);
  return () => m.removeListener(f);
}

/** El giro de la pantalla respecto de la orientación natural, en grados. */
function anguloPantalla(): number {
  if (typeof window === 'undefined') return 0;
  const o = window.screen?.orientation?.angle;
  if (typeof o === 'number') return o;
  const viejo = (window as unknown as { orientation?: number }).orientation;
  return typeof viejo === 'number' ? viejo : 0;
}

/** ¿El teléfono está en horizontal? Solo en táctil; la gravedad, solo si se vigila. */
function useHorizontal(vigilarGravedad: boolean): boolean {
  const [pantalla, setPantalla] = useState(false);
  const [gravedad, setGravedad] = useState<Giro | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const tactil = window.matchMedia('(pointer: coarse)');
    const apaisada = window.matchMedia('(orientation: landscape)');
    const ver = () => setPantalla(tactil.matches && apaisada.matches);
    ver();
    const a = escuchar(apaisada, ver);
    const b = escuchar(tactil, ver);
    return () => { a(); b(); };
  }, []);

  useEffect(() => {
    if (!vigilarGravedad || typeof window === 'undefined' || !window.matchMedia) return;
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    let anterior: Giro | null = null;
    const f = (e: DeviceOrientationEvent) => {
      anterior = giroPorGravedad(e.beta, e.gamma, anterior, anguloPantalla());
      setGravedad(anterior);
    };
    window.addEventListener('deviceorientation', f);
    return () => { window.removeEventListener('deviceorientation', f); setGravedad(null); };
  }, [vigilarGravedad]);

  return pantalla || gravedad === 'horizontal';
}

/**
 * iOS pide permiso para leer la gravedad y solo lo concede dentro de un gesto.
 * Se pide al pulsar «Abrir cámara». Si se niega o falla, queda `matchMedia`:
 * la pantalla girada se sigue detectando; el teléfono de lado con el bloqueo
 * de giro puesto, no. En Android no hace falta: no hay `requestPermission`.
 */
async function pedirPermisoGiro(): Promise<void> {
  const DOE = (typeof window !== 'undefined' ? window.DeviceOrientationEvent : undefined) as
    | (typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> })
    | undefined;
  if (!DOE?.requestPermission) return;
  try { await DOE.requestPermission(); } catch { /* sin gesto o negado: queda matchMedia */ }
}

/** Por qué no hay cámara. Cada motivo dice qué hacer, no solo qué pasó. */
export type MotivoSinCamara = 'inseguro' | 'sin-camara' | 'permiso' | 'ocupada';

const MENSAJE_SIN_CAMARA: Record<MotivoSinCamara, string> = {
  inseguro: 'La cámara solo funciona en una dirección segura (https). Elige un archivo.',
  'sin-camara': 'No se encontró una cámara en este equipo. Elige un archivo.',
  permiso: 'No hay permiso para usar la cámara. Actívalo en los ajustes del navegador o elige un archivo.',
  ocupada: 'La cámara no responde. Puede estar en uso por otra aplicación.',
};

const MENSAJE_ILEGIBLE = 'No se pudo abrir ese archivo. Elige una foto en JPG, PNG o WebP.';

function motivoDeError(e: unknown): MotivoSinCamara {
  const n = (e as { name?: string })?.name;
  if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') return 'permiso';
  if (n === 'NotFoundError' || n === 'OverconstrainedError' || n === 'DevicesNotFoundError') return 'sin-camara';
  return 'ocupada';
}

type Toma = { archivo: Blob; url: string };

type Fase =
  | { f: 'apagada' }
  | { f: 'pidiendo' }
  | { f: 'viva' }
  | { f: 'revision'; original: Toma; ajustada: Toma | null }
  | { f: 'encuadre' }
  | { f: 'hecha'; url: string }
  | { f: 'sin-camara'; motivo: MotivoSinCamara }
  | { f: 'ilegible' };

/** El lienzo a Blob, como promesa. WebP; JPEG donde no hay WebP (iPhone). */
const aBlob = (lienzo: HTMLCanvasElement) =>
  new Promise<Blob>((listo) => lienzoABlob(lienzo, 'jpeg', listo));

export type FotoCarnetProps = {
  /** Qué foto es: «Foto del alumno». Nombra el grupo. Obligatoria. */
  etiqueta: string;
  /** La foto que ya tiene la ficha, si la hay. Se ve hasta que se tome otra; si
   *  cambia después de aceptar (el producto ya la subió), se ve la nueva. */
  valor?: string | null;
  /** La foto aceptada: 3:4, ya recortada, reducida y con la luz elegida. La
   *  subida es del producto. `archivo.type` dice el formato (WebP o JPEG). */
  onCambio: (r: { archivo: Blob; url: string }) => void;
  /** ANCHO exportado en px; el alto sale de 3:4. 600 → 600×800. */
  lado?: number;
  /** Enciende la cámara al montar, sin pulsar «Abrir cámara». Para el bucle:
   *  el formulario se abre para el alumno siguiente y la cámara ya está. En iOS
   *  la gravedad solo se lee si el permiso se dio antes en la sesión. */
  encenderAlMontar?: boolean;
  /** El error lo pinta el componente en su sitio. */
  error?: string;
  /** Nota al pie: qué se espera de la foto. */
  nota?: React.ReactNode;
};

export function FotoCarnet({
  etiqueta,
  valor = null,
  onCambio,
  lado = 600,
  encenderAlMontar = false,
  error,
  nota,
}: FotoCarnetProps) {
  const id = useId();
  const idEt = `${id}-et`;
  const idAviso = `${id}-aviso`;
  const idError = error ? `${id}-error` : undefined;

  const [fase, setFase] = useState<Fase>({ f: 'apagada' });
  const [frontal, setFrontal] = useState(false);
  const [variasCamaras, setVariasCamaras] = useState(false);
  const [imagen, setImagen] = useState<HTMLImageElement | null>(null);
  const [conAjuste, setConAjuste] = useState(true);
  const [procesando, setProcesandoEstado] = useState(false);
  // Además del estado, una referencia: dos toques seguidos llegan antes de
  // que React vuelva a pintar, y el estado todavía diría «libre».
  const ocupado = useRef(false);
  const setProcesando = (v: boolean) => { ocupado.current = v; setProcesandoEstado(v); };
  // El último fallo de la cámara: con él, «Volver a tomar» no promete una
  // cámara que no hay y ofrece otro archivo.
  const [camaraFallida, setCamaraFallida] = useState<MotivoSinCamara | null>(null);

  const video = useRef<HTMLVideoElement>(null);
  const flujo = useRef<MediaStream | null>(null);
  const entrada = useRef<HTMLInputElement>(null);
  const editor = useRef<ManejoEncuadre>(null);
  const principalRef = useRef<HTMLButtonElement>(null);
  const urlCruda = useRef<string | null>(null);
  const faseRef = useRef<Fase>(fase);
  faseRef.current = fase;
  // Cada petición de cámara lleva su número: si llega tarde —se cambió de
  // cámara, se aceptó, se ocultó la pestaña o se desmontó mientras el navegador
  // preguntaba—, se apaga sin usarse. Lo mismo cada foto en proceso.
  const turno = useRef(0);
  const turnoToma = useRef(0);
  const enfocar = useRef(false);

  const enVivo = fase.f === 'pidiendo' || fase.f === 'viva';
  const horizontal = useHorizontal(enVivo);

  const apagar = useCallback(() => {
    turno.current += 1;
    flujo.current?.getTracks().forEach((t) => t.stop());
    flujo.current = null;
    if (video.current) video.current.srcObject = null;
  }, []);

  /** Suelta las URL de una revisión que se descarta. */
  const soltarRevision = useCallback((f: Fase, salvo?: string) => {
    if (f.f !== 'revision') return;
    [f.original.url, f.ajustada?.url].forEach((u) => { if (u && u !== salvo) URL.revokeObjectURL(u); });
  }, []);

  const encender = useCallback(async (usarFrontal: boolean, conGesto: boolean) => {
    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setCamaraFallida('inseguro'); setFase({ f: 'sin-camara', motivo: 'inseguro' }); return;
    }
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCamaraFallida('sin-camara'); setFase({ f: 'sin-camara', motivo: 'sin-camara' }); return;
    }
    apagar();
    const mio = turno.current;
    setFase({ f: 'pidiendo' });
    if (conGesto) await pedirPermisoGiro();
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: usarFrontal ? 'user' : 'environment' },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });
      if (mio !== turno.current) { s.getTracks().forEach((t) => t.stop()); return; }
      flujo.current = s;
      setCamaraFallida(null);
      setFase({ f: 'viva' });
      // Si la cámara muere estando abierta —se desconecta, otra app se la
      // queda—, la pista termina sola: se dice en vez de dejar un disparo vivo
      // sobre un vídeo congelado. `stop()` no dispara `ended`.
      s.getTracks()[0]?.addEventListener?.('ended', () => {
        if (flujo.current !== s) return;
        flujo.current = null;
        setFase((p) => (p.f === 'viva' ? { f: 'sin-camara', motivo: 'ocupada' } : p));
      });
      // Los dispositivos solo se cuentan con el permiso dado.
      navigator.mediaDevices.enumerateDevices?.()
        .then((d) => setVariasCamaras(d.filter((x) => x.kind === 'videoinput').length > 1))
        .catch(() => {});
    } catch (e) {
      if (mio !== turno.current) return;
      const motivo = motivoDeError(e);
      setCamaraFallida(motivo);
      setFase({ f: 'sin-camara', motivo });
    }
  }, [apagar]);

  // El flujo al <video> cada vez que el <video> vuelve a montarse.
  useEffect(() => {
    const v = video.current;
    if (!v || !flujo.current || v.srcObject === flujo.current) return;
    v.srcObject = flujo.current;
    v.play?.()?.catch?.(() => {});
  }, [fase]);

  // El foco al botón principal cuando el que se pulsó desaparece.
  useEffect(() => {
    if (!enfocar.current) return;
    enfocar.current = false;
    principalRef.current?.focus();
  });

  // Sin contexto seguro no se espera al clic para decirlo; y si se pidió,
  // se enciende al montar. Al desmontar: cámara fuera y URL sueltas.
  useEffect(() => {
    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setCamaraFallida('inseguro');
      setFase({ f: 'sin-camara', motivo: 'inseguro' });
    } else if (encenderAlMontar) {
      void encender(false, false);
    }
    return () => {
      turnoToma.current += 1;
      apagar();
      soltarRevision(faseRef.current);
      if (urlCruda.current) URL.revokeObjectURL(urlCruda.current);
    };
  }, []); // solo al montar y al desmontar

  // El producto ya subió la foto y la pasa en `valor`: se ve la suya.
  const valorPrevio = useRef(valor);
  useEffect(() => {
    if (valor === valorPrevio.current) return;
    valorPrevio.current = valor;
    if (faseRef.current.f === 'hecha') setFase({ f: 'apagada' });
  }, [valor]);

  // Pestaña oculta, cámara apagada: el teléfono en el bolsillo no graba.
  // Una foto en revisión NO se pierde: se apaga la cámara y la foto sigue.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const f = () => {
      if (document.visibilityState !== 'hidden') return;
      const actual = faseRef.current.f;
      if (actual === 'pidiendo' || actual === 'viva') { apagar(); setFase({ f: 'apagada' }); }
      else if (actual === 'revision') apagar();
    };
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, [apagar]);

  /** Del recorte a la revisión: la original y, si cambia algo, la ajustada. */
  async function procesar(lienzo: HTMLCanvasElement) {
    const mio = ++turnoToma.current;
    setProcesando(true);
    let ajustado: HTMLCanvasElement | null = null;
    try {
      const ctx = lienzo.getContext('2d');
      const w = lienzo.width, h = lienzo.height;
      const px = ctx?.getImageData(0, 0, w, h);
      if (px) {
        const r = ajustarLuz(px.data, w, h);
        if (r.cambio) {
          ajustado = document.createElement('canvas');
          ajustado.width = w; ajustado.height = h;
          const ctx2 = ajustado.getContext('2d');
          const destino = ctx2?.createImageData(w, h);
          if (ctx2 && destino) { destino.data.set(r.datos); ctx2.putImageData(destino, 0, 0); }
          else ajustado = null;
        }
      }
    } catch { ajustado = null; /* sin píxeles legibles: se ofrece la original */ }
    const original = await aBlob(lienzo);
    const conLuz = ajustado ? await aBlob(ajustado) : null;
    if (mio !== turnoToma.current) return; // se salió de aquí mientras tanto
    setProcesando(false);
    // Si venía de un archivo, el archivo ya no hace falta.
    if (urlCruda.current) { URL.revokeObjectURL(urlCruda.current); urlCruda.current = null; }
    setImagen(null);
    if (entrada.current) entrada.current.value = '';
    setFase({
      f: 'revision',
      original: { archivo: original, url: URL.createObjectURL(original) },
      ajustada: conLuz ? { archivo: conLuz, url: URL.createObjectURL(conLuz) } : null,
    });
  }

  function disparar() {
    const v = video.current;
    if (ocupado.current || !v || !v.videoWidth || horizontal) return;
    const r = recorteCentrado(v.videoWidth, v.videoHeight);
    const lienzo = document.createElement('canvas');
    lienzo.width = lado;
    lienzo.height = Math.round(lado / PROPORCION_CARNET);
    const ctx = lienzo.getContext('2d');
    if (!ctx) return;
    // La vista de la frontal va en espejo (así se coloca uno); la foto, no.
    ctx.drawImage(v, r.x, r.y, r.w, r.h, 0, 0, lienzo.width, lienzo.height);
    void procesar(lienzo);
  }

  const vista = fase.f === 'revision' ? (conAjuste && fase.ajustada ? fase.ajustada : fase.original) : null;

  function volverATomar() {
    turnoToma.current += 1;
    setProcesando(false);
    soltarRevision(fase);
    if (fase.f === 'revision') enfocar.current = true;
    if (fase.f === 'revision' && flujo.current) { setFase({ f: 'viva' }); return; }
    void encender(frontal, true);
  }

  function aceptar() {
    if (!vista) return;
    soltarRevision(fase, vista.url);
    apagar();
    setFase({ f: 'hecha', url: vista.url });
    onCambio(vista);
  }

  function cambiarCamara() {
    const otra = !frontal;
    setFrontal(otra);
    enfocar.current = true;
    void encender(otra, false);
  }

  function elegirArchivo(archivo: File) {
    apagar();
    turnoToma.current += 1;
    setProcesando(false);
    soltarRevision(fase);
    if (urlCruda.current) URL.revokeObjectURL(urlCruda.current);
    const url = URL.createObjectURL(archivo);
    urlCruda.current = url;
    const img = new Image();
    img.onload = () => { if (urlCruda.current === url) setImagen(img); };
    // Un HEIC en un navegador de escritorio, un archivo roto: se dice.
    img.onerror = () => { if (urlCruda.current === url) salirDelEncuadre({ f: 'ilegible' }); };
    img.src = url;
    setImagen(null);
    setFase({ f: 'encuadre' });
  }

  function salirDelEncuadre(siguiente: Fase) {
    if (urlCruda.current) URL.revokeObjectURL(urlCruda.current);
    urlCruda.current = null;
    setImagen(null);
    if (entrada.current) entrada.current.value = '';
    setFase(siguiente);
  }

  function cancelarEncuadre() {
    enfocar.current = true;
    salirDelEncuadre(camaraFallida ? { f: 'sin-camara', motivo: camaraFallida } : { f: 'apagada' });
  }

  const abrirArchivo = () => entrada.current?.click();

  /* LA GUÍA. Velo fuera del busto y la línea encima. Presentación: no viaja en
     la foto y el lector no la oye. */
  const guia = (
    <svg className="fcar-guia" viewBox="0 0 300 400" aria-hidden="true" focusable="false">
      <path className="fcar-velo" fillRule="evenodd" d={`M0 0H300V400H0Z${SILUETA_BUSTO}`} />
      <path className="fcar-linea" d={SILUETA_BUSTO} />
    </svg>
  );

  /* EL AVISO: uno a la vez, y lo que dice. Se PINTA sobre el visor y se ANUNCIA
     desde una región viva que existe siempre —una región que aparece ya con su
     texto, muchos lectores no la anuncian—. */
  let aviso: { icono: 'movil' | 'camara'; texto: string } | null = null;
  if (fase.f === 'pidiendo') aviso = { icono: 'camara', texto: 'Esperando el permiso para usar la cámara…' };
  else if (fase.f === 'viva' && horizontal) aviso = { icono: 'movil', texto: 'Pon el teléfono en vertical' };
  else if (fase.f === 'sin-camara') aviso = { icono: 'camara', texto: MENSAJE_SIN_CAMARA[fase.motivo] };
  else if (fase.f === 'ilegible') aviso = { icono: 'camara', texto: MENSAJE_ILEGIBLE };

  /* EL BOTÓN PRINCIPAL ES SIEMPRE EL MISMO ELEMENTO: al tomar la foto el foco
     no salta a otra parte, y el pulgar no busca la siguiente acción. Cambia su
     texto, no su lugar debajo del visor. */
  const otroArchivo = { texto: 'Elegir otro archivo', onClick: abrirArchivo };
  let principal: { texto: string; icono?: 'camara'; onClick: () => void; desactivado?: boolean };
  switch (fase.f) {
    case 'pidiendo':
    case 'viva':
      principal = {
        texto: 'Tomar foto', icono: 'camara', onClick: disparar,
        desactivado: fase.f === 'pidiendo' || horizontal || procesando,
      };
      break;
    case 'revision':
      principal = { texto: 'Usar esta foto', onClick: aceptar };
      break;
    case 'encuadre':
      principal = {
        texto: 'Usar este encuadre', onClick: () => editor.current?.grabar(),
        desactivado: !imagen || procesando,
      };
      break;
    case 'sin-camara':
      principal = { texto: 'Elegir un archivo', onClick: abrirArchivo };
      break;
    case 'ilegible':
      principal = otroArchivo;
      break;
    case 'hecha':
      principal = camaraFallida
        ? otroArchivo
        : { texto: 'Volver a tomar', icono: 'camara', onClick: volverATomar };
      break;
    default:
      principal = valor
        ? { texto: 'Volver a tomar', icono: 'camara', onClick: volverATomar }
        : { texto: 'Abrir cámara', icono: 'camara', onClick: () => void encender(frontal, true) };
  }

  const retrato = vista ? vista.url : fase.f === 'hecha' ? fase.url : fase.f === 'apagada' ? valor : null;

  return (
    <div className="fcar" role="group" aria-labelledby={idEt}>
      <span className="cx-et" id={idEt}>{etiqueta}</span>

      {fase.f === 'encuadre' ? (
        <EditorEncuadre
          ref={editor}
          imagen={imagen}
          marco={{ vw: 300, vh: 400 }}
          lado={lado}
          superposicion={guia}
          onGrabado={() => {}}
          exportar={(corte) => { void procesar(corte); }}
        />
      ) : (
        <div className="fcar-visor">
          {enVivo && (
            <video
              ref={video}
              className={frontal ? 'fcar-video fcar-espejo' : 'fcar-video'}
              autoPlay
              muted
              playsInline
              aria-label={`Cámara en vivo — ${etiqueta}`}
            />
          )}
          {retrato && <img className="fcar-img" src={retrato} alt={`${etiqueta}: foto tomada`} />}
          {!retrato && guia}
          {aviso && (
            <p className="fcar-aviso" id={idAviso}>
              <Icono nombre={aviso.icono} tam="estado" />
              <span>{aviso.texto}</span>
            </p>
          )}
        </div>
      )}

      <div className="fcar-acciones">
        <Boton
          ref={principalRef}
          variante="principal"
          icono={principal.icono ? <Icono nombre={principal.icono} /> : undefined}
          disabled={principal.desactivado}
          aria-describedby={[aviso ? idAviso : '', idError ?? ''].filter(Boolean).join(' ') || undefined}
          onClick={principal.onClick}
        >
          {principal.texto}
        </Boton>
      </div>

      <div className="fcar-otras">
        {fase.f === 'revision' && fase.ajustada && (
          <Interruptor etiqueta="Ajustar la luz" activo={conAjuste} onCambio={setConAjuste} />
        )}
        {fase.f === 'revision' && <Boton mini variante="neutra" onClick={volverATomar}>Volver a tomar</Boton>}
        {fase.f === 'viva' && variasCamaras && (
          <Boton mini variante="neutra" onClick={cambiarCamara}>
            {frontal ? 'Usar la cámara trasera' : 'Usar la cámara frontal'}
          </Boton>
        )}
        {fase.f === 'sin-camara' && fase.motivo === 'ocupada' && (
          <Boton mini variante="neutra" onClick={() => { enfocar.current = true; void encender(frontal, true); }}>
            Probar otra vez
          </Boton>
        )}
        {fase.f === 'encuadre' && <Boton mini variante="neutra" onClick={cancelarEncuadre}>Cancelar</Boton>}
        {(fase.f === 'apagada' || fase.f === 'pidiendo' || fase.f === 'viva' || fase.f === 'encuadre'
          || (fase.f === 'hecha' && !camaraFallida)) && (
          <Boton mini variante="terciaria" onClick={abrirArchivo}>
            {fase.f === 'encuadre' ? 'Elegir otro archivo' : 'Elegir un archivo'}
          </Boton>
        )}
      </div>

      <span className="sr-solo" role="status" aria-live="polite">{aviso?.texto ?? ''}</span>
      {error && <span className="cx-error" id={idError}><Icono nombre="alerta" />{error}</span>}
      {nota && <span className="cx-nota">{nota}</span>}

      {/* El input real, fuera del tabulador: el control accesible es el Boton.
          La misma pieza que `CargaImagen`. */}
      <input
        ref={entrada}
        className="ci-entrada"
        type="file"
        accept="image/*"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) elegirArchivo(f); }}
      />
    </div>
  );
}
