/**
 * VISTA PREVIA DE CORREO (R172)
 *
 * Un correo YA ARMADO tal como lo verá quien lo recibe: remitente, asunto y el
 * cuerpo sobre papel blanco, al lado del formulario que lo edita. La pieza no
 * arma ni sanea nada: el servidor entrega el HTML con el mismo código que la
 * cola de envío, y aquí solo se muestra.
 *
 * El cuerpo va en un `iframe` con `srcdoc` porque es HTML ajeno a la pantalla:
 * sus estilos no deben tocar la pantalla ni los de la pantalla tocarlo a él.
 *
 *   · `sandbox="allow-same-origin"` y NUNCA `allow-scripts`. Sin scripts el
 *     correo no ejecuta nada (además lo dice su CSP). El mismo origen hace
 *     falta para dos cosas que solo puede hacer la pantalla desde fuera: medir
 *     el alto del correo, para que se lea entero sin un segundo desplazamiento
 *     dentro de la página, y frenar los enlaces. Las dos banderas juntas
 *     anularían el aislamiento: el correo podría quitarse el `sandbox`.
 *   · Los enlaces no navegan: la pantalla cancela el clic, y por si el clic
 *     llega antes de engancharse, `<base target="_blank">` los manda a una
 *     ventana nueva que el `sandbox` (sin `allow-popups`) no deja abrir.
 *   · El papel es blanco también en modo oscuro: así lo pinta el programa de
 *     correo de la familia. Por dentro no hay tokens (las variables de la
 *     pantalla no cruzan al documento del marco), así que se usan los colores
 *     del sistema con `color-scheme: light`: `Canvas` y `CanvasText`, los
 *     mismos que un cliente de correo usa por omisión.
 */
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { EstadoPantalla } from './Estados';

export type EstadoVistaCorreo = 'listo' | 'cargando' | 'error';

export type VistaPreviaCorreoProps = {
  /** El remitente tal como se lee: «Admisión · Colegio Albert Einstein <admision@…>». */
  de: string;
  asunto: string;
  /** El cuerpo ya armado y saneado por el servidor. Solo se usa con `estado="listo"`. */
  html?: string;
  /** `'listo'` por omisión. Con `'cargando'` o `'error'` el papel no queda en blanco. */
  estado?: EstadoVistaCorreo;
  /** El rótulo visible que nombra la pieza. */
  rotulo?: string;
  /** Con él, el error ofrece «Reintentar». Sin él, la línea dice qué hacer. */
  onReintentar?: () => void;
};

/** Alto antes de medir. Un correo corto cabe; uno largo crece al cargar. */
export const ALTO_INICIAL_CORREO = 320;

const CSP = "default-src 'none'; img-src https: data:; style-src 'unsafe-inline'; font-src https: data:";

/**
 * La hoja del DOCUMENTO DEL CORREO, no de la pantalla. Lo mínimo para que un
 * correo sin estilos propios se lea como en un cliente de correo y para que
 * nada obligue a deslizar en horizontal a 360 px: imágenes y tablas al ancho
 * del papel, y las palabras largas (una dirección, un enlace) se parten.
 */
const HOJA_CORREO = [
  ':root{color-scheme:light}',
  'html{background:Canvas;color:CanvasText}',
  'body{margin:0;padding:16px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;overflow-wrap:anywhere}',
  'img{max-width:100%;height:auto}',
  'table{max-width:100%}',
  'a{cursor:default}',
  '@media (min-width:480px){body{padding:24px}}',
].join('');

const escapar = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** El documento entero que recibe `srcdoc`. Exportado para probarlo. */
export function documentoCorreo(html: string, asunto: string): string {
  return '<!doctype html><html lang="es"><head><meta charset="utf-8">'
    + `<meta http-equiv="Content-Security-Policy" content="${CSP}">`
    + '<meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<base target="_blank">'
    + `<title>${escapar(asunto)}</title>`
    + `<style>${HOJA_CORREO}</style>`
    + `</head><body>${html}</body></html>`;
}

const esEnlace = (t: EventTarget | null) =>
  !!t && typeof (t as Element).closest === 'function' && !!(t as Element).closest('a[href], area[href]');

/** Cancela la navegación de un enlace del correo (clic, Intro o clic central). */
export function frenarEnlace(e: Event) {
  if (esEnlace(e.target)) e.preventDefault();
}

export function VistaPreviaCorreo({
  de, asunto, html = '', estado = 'listo', rotulo = 'Así lo recibe la familia', onReintentar,
}: VistaPreviaCorreoProps) {
  const idRotulo = useId();
  const marco = useRef<HTMLIFrameElement>(null);
  const soltar = useRef<(() => void) | null>(null);
  const [alto, setAlto] = useState(ALTO_INICIAL_CORREO);

  const medir = useCallback(() => {
    const cuerpo = marco.current?.contentDocument?.body;
    if (!cuerpo) return;
    const h = Math.ceil(cuerpo.getBoundingClientRect().height);
    // jsdom y un documento aún vacío miden 0: se queda el alto que había.
    if (h > 0) setAlto(h);
  }, []);

  const alCargar = useCallback(() => {
    soltar.current?.();
    soltar.current = null;
    const doc = marco.current?.contentDocument;
    if (!doc) return;
    doc.addEventListener('click', frenarEnlace, true);
    doc.addEventListener('auxclick', frenarEnlace, true);
    // Una imagen que llega tarde cambia el alto; `load` no burbujea, se captura.
    doc.addEventListener('load', medir, true);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && doc.body) {
      ro = new ResizeObserver(medir);
      ro.observe(doc.body);
    }
    soltar.current = () => {
      doc.removeEventListener('click', frenarEnlace, true);
      doc.removeEventListener('auxclick', frenarEnlace, true);
      doc.removeEventListener('load', medir, true);
      ro?.disconnect();
    };
    medir();
  }, [medir]);

  // El ancho cambia el alto (el texto envuelve distinto). `resize` cubre
  // también el navegador donde ResizeObserver no dispara.
  useEffect(() => {
    window.addEventListener('resize', medir);
    return () => {
      window.removeEventListener('resize', medir);
      soltar.current?.();
      soltar.current = null;
    };
  }, [medir]);

  return (
    <section className="correo" aria-labelledby={idRotulo}>
      <h3 className="correo-rotulo" id={idRotulo}>{rotulo}</h3>
      <div className="correo-sobre">
        <dl className="correo-cab">
          <dt>De</dt><dd>{de}</dd>
          <dt>Asunto</dt><dd className="correo-asunto">{asunto}</dd>
        </dl>
        {estado === 'listo' ? (
          <iframe
            ref={marco}
            className="correo-papel"
            title={`Cuerpo del correo: ${asunto}`}
            sandbox="allow-same-origin"
            referrerPolicy="no-referrer"
            srcDoc={documentoCorreo(html, asunto)}
            height={alto}
            onLoad={alCargar}
          />
        ) : (
          <div className="correo-estado">
            {estado === 'cargando' ? (
              <EstadoPantalla tipo="cargando" titulo="Armando la vista previa" />
            ) : (
              <EstadoPantalla
                tipo="error"
                titulo="No se pudo armar la vista previa"
                linea={onReintentar
                  ? 'El servidor no devolvió el correo armado. Vuelve a intentarlo.'
                  : 'El servidor no devolvió el correo armado. Revisa la plantilla y vuelve a abrir la vista previa.'}
                accion={onReintentar ? { texto: 'Reintentar', onClick: onReintentar } : undefined}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
