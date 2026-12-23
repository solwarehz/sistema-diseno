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
 */

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Boton } from './Boton';
import { Icono } from './Icono';
import { EditorEncuadre, lienzoABlob, type ManejoEncuadre } from './interno/EditorEncuadre';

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
 * De qué lado está el teléfono según la gravedad. `beta` y `gamma` son los de
 * `DeviceOrientationEvent` en grados. Derecho: beta ≈ 90, gamma ≈ 0. De lado:
 * beta ≈ 0, gamma ≈ ±90. Se proyecta la gravedad sobre la pantalla y se mira el
 * ángulo: por debajo de 35° es vertical, por encima de 55° horizontal, y entre
 * medias se queda lo que había (histéresis: sin ella, sostener el teléfono a
 * 45° encendería y apagaría el disparo sin parar).
 *
 * Tumbado sobre la mesa —o casi— la gravedad no dice nada del giro y se
 * devuelve lo anterior. Sin datos (`null`), también.
 */
export function giroPorGravedad(
  beta: number | null | undefined,
  gamma: number | null | undefined,
  anterior: Giro | null,
): Giro | null {
  if (beta == null || gamma == null) return anterior;
  const b = (beta * Math.PI) / 180;
  const g = (gamma * Math.PI) / 180;
  const x = Math.abs(Math.cos(b) * Math.sin(g));
  const y = Math.abs(Math.sin(b));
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
      anterior = giroPorGravedad(e.beta, e.gamma, anterior);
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
 * de giro puesto, no.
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

function motivoDeError(e: unknown): MotivoSinCamara {
  const n = (e as { name?: string })?.name;
  if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') return 'permiso';
  if (n === 'NotFoundError' || n === 'OverconstrainedError' || n === 'DevicesNotFoundError') return 'sin-camara';
  return 'ocupada';
}

type Fase =
  | { f: 'apagada' }
  | { f: 'pidiendo' }
  | { f: 'viva' }
  | { f: 'revision'; archivo: Blob; url: string }
  | { f: 'encuadre' }
  | { f: 'hecha'; url: string }
  | { f: 'sin-camara'; motivo: MotivoSinCamara };

export type FotoCarnetProps = {
  /** Qué foto es: «Foto del alumno». Nombra el grupo. Obligatoria. */
  etiqueta: string;
  /** La foto que ya tiene la ficha, si la hay. Se ve hasta que se tome otra. */
  valor?: string | null;
  /** La foto aceptada: 3:4, ya recortada y reducida. La subida es del producto. */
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

  const video = useRef<HTMLVideoElement>(null);
  const flujo = useRef<MediaStream | null>(null);
  const entrada = useRef<HTMLInputElement>(null);
  const editor = useRef<ManejoEncuadre>(null);
  const urlCruda = useRef<string | null>(null);
  // Cada petición lleva su número: si llega tarde —se cambió de cámara, se
  // aceptó o se desmontó mientras el navegador preguntaba—, se apaga sin usarse.
  const turno = useRef(0);

  const enVivo = fase.f === 'pidiendo' || fase.f === 'viva';
  const horizontal = useHorizontal(enVivo);

  const apagar = useCallback(() => {
    turno.current += 1;
    flujo.current?.getTracks().forEach((t) => t.stop());
    flujo.current = null;
    if (video.current) video.current.srcObject = null;
  }, []);

  const encender = useCallback(async (usarFrontal: boolean, conGesto: boolean) => {
    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setFase({ f: 'sin-camara', motivo: 'inseguro' }); return;
    }
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setFase({ f: 'sin-camara', motivo: 'sin-camara' }); return;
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
      setFase({ f: 'viva' });
      // Los nombres de los dispositivos solo se ven con el permiso dado.
      navigator.mediaDevices.enumerateDevices?.()
        .then((d) => setVariasCamaras(d.filter((x) => x.kind === 'videoinput').length > 1))
        .catch(() => {});
    } catch (e) {
      if (mio !== turno.current) return;
      setFase({ f: 'sin-camara', motivo: motivoDeError(e) });
    }
  }, [apagar]);

  // El flujo al <video> cada vez que el <video> vuelve a montarse.
  useEffect(() => {
    const v = video.current;
    if (!v || !flujo.current || v.srcObject === flujo.current) return;
    v.srcObject = flujo.current;
    v.play?.()?.catch?.(() => {});
  }, [fase]);

  // Sin contexto seguro no se espera al clic para decirlo; y si se pidió,
  // se enciende al montar.
  useEffect(() => {
    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setFase({ f: 'sin-camara', motivo: 'inseguro' });
    } else if (encenderAlMontar) {
      void encender(false, false);
    }
    return () => {
      apagar();
      if (urlCruda.current) URL.revokeObjectURL(urlCruda.current);
    };
  }, []); // solo al montar y al desmontar

  // Pestaña oculta, cámara apagada: el teléfono en el bolsillo no graba.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const f = () => {
      if (document.visibilityState === 'hidden' && flujo.current) { apagar(); setFase({ f: 'apagada' }); }
    };
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, [apagar]);

  function disparar() {
    const v = video.current;
    if (!v || !v.videoWidth || horizontal) return;
    const r = recorteCentrado(v.videoWidth, v.videoHeight);
    const lienzo = document.createElement('canvas');
    lienzo.width = lado;
    lienzo.height = Math.round(lado / PROPORCION_CARNET);
    const ctx = lienzo.getContext('2d');
    if (!ctx) return;
    // La vista de la frontal va en espejo (así se coloca uno); la foto, no.
    ctx.drawImage(v, r.x, r.y, r.w, r.h, 0, 0, lienzo.width, lienzo.height);
    lienzoABlob(lienzo, 'jpeg', (archivo) => {
      setFase({ f: 'revision', archivo, url: URL.createObjectURL(archivo) });
    });
  }

  function volverATomar() {
    if (fase.f === 'revision') URL.revokeObjectURL(fase.url);
    if (fase.f === 'revision' && flujo.current) { setFase({ f: 'viva' }); return; }
    void encender(frontal, true);
  }

  function aceptar(r: { archivo: Blob; url: string }) {
    apagar();
    setFase({ f: 'hecha', url: r.url });
    onCambio(r);
  }

  function cambiarCamara() {
    const otra = !frontal;
    setFrontal(otra);
    void encender(otra, false);
  }

  function elegirArchivo(archivo: File) {
    apagar();
    if (urlCruda.current) URL.revokeObjectURL(urlCruda.current);
    const url = URL.createObjectURL(archivo);
    urlCruda.current = url;
    const img = new Image();
    img.onload = () => setImagen(img);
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

  const abrirArchivo = () => entrada.current?.click();

  /* LA GUÍA. Velo fuera del busto y la línea encima. Presentación: no viaja en
     la foto y el lector no la oye. */
  const guia = (
    <svg className="fcar-guia" viewBox="0 0 300 400" aria-hidden="true" focusable="false">
      <path className="fcar-velo" fillRule="evenodd" d={`M0 0H300V400H0Z${SILUETA_BUSTO}`} />
      <path className="fcar-linea" d={SILUETA_BUSTO} />
    </svg>
  );

  const aviso = (icono: 'movil' | 'camara', texto: string) => (
    <p className="fcar-aviso" id={idAviso} role="status">
      <Icono nombre={icono} tam="estado" />
      <span>{texto}</span>
    </p>
  );

  /* EL BOTÓN PRINCIPAL ES SIEMPRE EL MISMO ELEMENTO, en el mismo sitio: al
     tomar la foto el foco no salta a otra parte, y el pulgar no tiene que
     buscar dónde está la siguiente acción. Cambia su texto, no su lugar. */
  let principal: { texto: string; icono?: 'camara'; onClick: () => void; desactivado?: boolean };
  switch (fase.f) {
    case 'pidiendo':
    case 'viva':
      principal = { texto: 'Tomar foto', icono: 'camara', onClick: disparar, desactivado: fase.f === 'pidiendo' || horizontal };
      break;
    case 'revision':
      principal = { texto: 'Usar esta foto', onClick: () => aceptar({ archivo: fase.archivo, url: fase.url }) };
      break;
    case 'encuadre':
      principal = { texto: 'Usar esta foto', onClick: () => editor.current?.grabar(), desactivado: !imagen };
      break;
    case 'sin-camara':
      principal = { texto: 'Elegir un archivo', onClick: abrirArchivo };
      break;
    case 'hecha':
      principal = { texto: 'Volver a tomar', icono: 'camara', onClick: volverATomar };
      break;
    default:
      principal = valor
        ? { texto: 'Volver a tomar', icono: 'camara', onClick: volverATomar }
        : { texto: 'Abrir cámara', icono: 'camara', onClick: () => void encender(frontal, true) };
  }

  const retrato = fase.f === 'revision' || fase.f === 'hecha' ? fase.url : fase.f === 'apagada' ? valor : null;

  return (
    <div className="fcar" role="group" aria-labelledby={idEt}>
      <span className="cx-et" id={idEt}>{etiqueta}</span>

      {fase.f === 'encuadre' ? (
        <EditorEncuadre
          ref={editor}
          imagen={imagen}
          marco={{ vw: 300, vh: 400 }}
          lado={lado}
          reserva="jpeg"
          superposicion={guia}
          onGrabado={(r) => { salirDelEncuadre({ f: 'hecha', url: r.url }); onCambio(r); }}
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
          {fase.f === 'pidiendo' && aviso('camara', 'Esperando el permiso para usar la cámara…')}
          {fase.f === 'viva' && horizontal && aviso('movil', 'Pon el teléfono en vertical')}
          {fase.f === 'sin-camara' && aviso('camara', MENSAJE_SIN_CAMARA[fase.motivo])}
        </div>
      )}

      <div className="fcar-acciones">
        <Boton
          variante="principal"
          icono={principal.icono ? <Icono nombre={principal.icono} /> : undefined}
          disabled={principal.desactivado}
          aria-describedby={[fase.f === 'viva' && horizontal ? idAviso : '', idError ?? ''].filter(Boolean).join(' ') || undefined}
          onClick={principal.onClick}
        >
          {principal.texto}
        </Boton>
      </div>

      <div className="fcar-otras">
        {fase.f === 'revision' && <Boton mini variante="neutra" onClick={volverATomar}>Volver a tomar</Boton>}
        {fase.f === 'viva' && variasCamaras && (
          <Boton mini variante="neutra" onClick={cambiarCamara}>
            {frontal ? 'Usar la cámara trasera' : 'Usar la cámara frontal'}
          </Boton>
        )}
        {fase.f === 'sin-camara' && fase.motivo === 'ocupada' && (
          <Boton mini variante="neutra" onClick={() => void encender(frontal, true)}>Probar otra vez</Boton>
        )}
        {fase.f === 'encuadre' && (
          <Boton mini variante="neutra" onClick={() => salirDelEncuadre({ f: 'apagada' })}>Cancelar</Boton>
        )}
        {fase.f !== 'sin-camara' && fase.f !== 'revision' && (
          <Boton mini variante="terciaria" onClick={abrirArchivo}>
            {fase.f === 'encuadre' ? 'Elegir otro archivo' : 'Elegir un archivo'}
          </Boton>
        )}
      </div>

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
