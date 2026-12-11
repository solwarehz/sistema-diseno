/**
 * EL MENÚ QUE EL CATÁLOGO ENSEÑA CONTRA EL QUE EL COMPONENTE EMITE.
 *
 * Nace de R135 y de las dos versiones anteriores, que dejaron el mismo rastro
 * tres veces: el catálogo prometía algo que la entrega no hacía —el globito del
 * carril plegado, el hover con el menú desplegado— o **no demostraba** lo que la
 * entrega sí hace —el panel flotante, el tercer nivel—. Ninguno de los catorce
 * candados podía verlo: **ninguno compara atributos de marcado**, y `title` es
 * un atributo.
 *
 * Lo que se mira aquí es lo que ellos no miran.
 */
import { render } from '@testing-library/react';
import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';
import { TextEncoder, TextDecoder } from 'node:util';
import { MarcoApp, type GrupoNav } from '../src/MarcoApp';
import { Icono } from '../src/Icono';

let HTML: string;
beforeAll(() => {
  HTML = readFileSync(resolve(process.cwd(), '..', 'cascaron', 'index.html'), 'utf8');
});

/* UNA SOLA VEZ, Y CERRADO AL TERMINAR. Esto decia `new JSDOM(HTML, …)` en cada
   llamada y se llama siete veces: siete arboles de 2,8 MB vivos a la vez, que
   es el mismo agotamiento de memoria que ya esta documentado veinte lineas mas
   abajo para `catalogoVivo()` —y que alli se arreglo cerrando las ventanas—.
   Aqui no se cerro ninguna, y el 2026-09-22 el archivo reventaba el monton:
   «FATAL ERROR: Ineffective mark-compacts near heap limit», 58 archivos en
   verde de 59 y QUINCE PRUEBAS SIN CORRER. Estas siete no ejecutan guiones y
   solo LEEN el marcado, asi que comparten un arbol sin pisarse. */
let CATALOGO: InstanceType<typeof JSDOM> | null = null;
const doc = () => (CATALOGO ??= new JSDOM(HTML, { virtualConsole: new VirtualConsole() })).window.document;
afterAll(() => { CATALOGO?.window.close(); CATALOGO = null; });

/** Toda la navegación del catálogo, esté donde esté. */
const navegacionDelCatalogo = (d: Document) => [
  ...d.querySelectorAll('.nav-item, .nav-hijo, .nav-nieto'),
  ...[...d.querySelectorAll('template')]
    .flatMap((t) => [...(t as HTMLTemplateElement).content.querySelectorAll('.nav-item, .nav-hijo, .nav-nieto')]),
];

describe('[10] el archivo que se ENTREGA ya nace coherente, sin ejecutar nada', () => {
  it('ningún grupo anuncia abierto con su panel oculto, ni al revés', () => {
    /* El catálogo salía con sus nueve grupos diciendo `aria-expanded="true"` y
       ninguno con el atributo de ocultar: era el guión, al cargar, quien los
       cerraba. El daño en pantalla es pequeño —dura un instante—, pero el
       ARCHIVO que se entrega decía «todos abiertos», que es exactamente el
       criterio que la regla 9 deroga, y la regla 10 llama a eso «el atributo
       miente». Quien lea el HTML, lo indexe o lo sirva sin JavaScript ve el
       menú viejo. Lo cazó una auditoría el 2026-09-15: 9 de 19 incoherentes. */
    const d = doc();
    const grupos = [...d.querySelectorAll('.nav-grupo')];
    expect(grupos.length, 'no hay grupos que mirar en el catálogo').toBeGreaterThan(5);
    const mienten = grupos
      .filter((g) => g.querySelector('.nav-grupo-tit') && g.querySelector('.nav-hijos'))
      .filter((g) => {
        const dice = g.querySelector('.nav-grupo-tit')!.getAttribute('aria-expanded') === 'true';
        const seVe = !g.querySelector('.nav-hijos')!.hasAttribute('hidden');
        return dice !== seVe;
      })
      .map((g) => g.querySelector('.nav-txt')?.textContent?.trim());
    expect(mienten, 'grupos que anuncian un estado y enseñan otro').toEqual([]);
  });

  it('cada lateral dice UNA sola pantalla en curso', () => {
    /* La maqueta desplegada marcaba Dashboard Y Fichas con `aria-current`: dos
       «estás aquí» a la vez, que el componente nunca emite. Ya venía así en la
       v1.154.0; lo vio la revisión de las maquetas a 360 px (v1.155.1). */
    const dobles = [...doc().querySelectorAll('aside.lat')]
      .map((a) => [...a.querySelectorAll('[aria-current="page"]')].map((e) => e.textContent?.trim()))
      .filter((actuales) => actuales.length > 1);
    expect(dobles, 'laterales con más de una pantalla en curso').toEqual([]);
  });

  it('el lienzo de cada maqueta es la caja de su lateral', () => {
    /* Bajo 700 px la regla de la lateral del catálogo (absoluta, top 0 y bottom
       0) alcanza también a la de cada maqueta. Sin `.lienzo` relativo se
       colocaba contra el catálogo entero: a 360 px la maqueta desplegada tapaba
       la página con 236 × 4306 px. JSDOM no maqueta, así que se mira la regla. */
    const regla = [...doc().querySelectorAll('style')]
      .map((s) => s.textContent ?? '')
      .join('\n')
      .match(/(?:^|\n)\.lienzo\s*\{[^}]*\}/)?.[0] ?? '';
    expect(regla, 'no se encontró la regla base de `.lienzo`').not.toBe('');
    expect(regla).toMatch(/position:\s*relative/);
  });
});

describe('[8] el catálogo cumple la regla del globito que él mismo exige', () => {
  it('ni un solo elemento de navegación sin `title`', () => {
    /* Iban 16 de 86 sin rótulo para el ratón —los títulos de grupo y de rama de
       la barra propia—, justo donde la entrega debería demostrarlo. Lo midió
       Control Administrativos V2.0, y ese defecto iba al revés de lo habitual:
       su producto los tenía y el catálogo no. */
    const sin = navegacionDelCatalogo(doc())
      .filter((a) => a.getAttribute('title') === null)
      .map((a) => a.textContent?.trim().slice(0, 30));
    expect(sin, 'hay navegación del catálogo sin rótulo para el ratón').toEqual([]);
  });

  it('y el `title` dice lo mismo que el rótulo', () => {
    for (const a of navegacionDelCatalogo(doc())) {
      const txt = a.querySelector('.nav-txt');
      if (txt) expect(a.getAttribute('title')).toBe(txt.textContent);
    }
  });
});

describe('[12] el catálogo DEMUESTRA el tercer nivel, y en el estado que lo enseña', () => {
  /* SIN `#lateral`, que TAMBIEN es un `<aside class="lat">`. Con el selector a
     secas, «la maqueta extendida» resolvía a la barra propia del catálogo y la
     prueba de la rama extendida medía otra cosa creyendo que medía la maqueta.
     Lo cazó una auditoría el 2026-09-15. */
  const maquetas = (d: Document) =>
    [...d.querySelectorAll('aside.lat')].filter((l) => l.id !== 'lateral');

  it('la maqueta plegada trae un grupo abierto con rama de tercer nivel', () => {
    /* Estaba en el marcado y en `display:none`: se veía en el HTML y no en la
       pantalla. Es el mismo defecto que la v1.114.0 vino a cerrar un nivel más
       arriba, repetido más abajo. */
    const plegada = maquetas(doc()).find((l) => l.classList.contains('colapsado'));
    expect(plegada, 'el catálogo no pinta el carril plegado').not.toBeUndefined();
    const abierto = plegada!.querySelector('.nav-grupo.abierto');
    expect(abierto, 'plegada, ningún grupo abierto: el panel flotante no se ve').not.toBeNull();
    expect(abierto!.querySelector('.nav-hijos')!.hasAttribute('hidden')).toBe(false);
    const rama = abierto!.querySelector('.nav-rama');
    expect(rama, 'el grupo abierto no lleva rama: el tercer nivel no se demuestra').not.toBeNull();
    expect(rama!.classList.contains('abierta'), 'la rama del panel llega cerrada').toBe(true);
    expect(rama!.querySelectorAll('.nav-nieto').length).toBeGreaterThan(0);
  });

  it('y extendida la rama llega CERRADA, como la emite el componente', () => {
    const ext = maquetas(doc()).find((l) => !l.classList.contains('colapsado'));
    expect(ext, 'no encuentro la maqueta extendida').not.toBeUndefined();
    const rama = ext!.querySelector('.nav-rama');
    expect(rama, 'la maqueta extendida no tiene rama que mirar').not.toBeNull();
    expect(rama!.classList.contains('abierta'), 'extendida promete una rama abierta').toBe(false);
    expect(rama!.querySelector('.nav-nietos')!.hasAttribute('hidden')).toBe(true);
  });

  it('el tercer nivel del catálogo lleva icono, que es lo que el sistema admite', () => {
    // `OpcionNav.icono` existe (regla 17). Si el catálogo no lo demuestra, cada
    // producto descubre montándolo si cabe o no — que es justo lo que pasó.
    const plegada = maquetas(doc()).find((l) => l.classList.contains('colapsado'));
    const nieto = plegada!.querySelector('.nav-nieto');
    expect(nieto, 'no hay tercer nivel que mirar').not.toBeNull();
    expect(nieto!.querySelector('.nav-ic'), 'el tercer nivel se demuestra sin icono').not.toBeNull();
  });
});

describe('[8] la anatomía del menú: el catálogo emite lo que el componente', () => {
  const NAV: GrupoNav[] = [
    { clave: 'panel', texto: 'Dashboard', href: '#' },
    {
      clave: 'configuracion', texto: 'Configuración',
      hijos: [
        { clave: 'general', texto: 'General', href: '#' },
        /* CON ICONO en la rama y en los nietos: es lo que el catálogo
           demuestra desde R135, y el sistema lo admite (`OpcionNav.icono`,
           regla 17). Sin icono aquí, la comparación no miraría el caso que el
           equipo reportó — que era justo el del icono. */
        { clave: 'catalogos', texto: 'Catálogos', icono: <Icono nombre="libro" />, hijos: [
          { clave: 'sedes', texto: 'Sedes', href: '#', icono: <Icono nombre="libro" /> },
          { clave: 'cargos', texto: 'Cargos', href: '#', icono: <Icono nombre="libro" /> },
        ] },
      ],
    },
  ];

  /** Etiqueta, clases y los atributos que deciden algo. Sin `id`: es `useId`. */
  const forma = (el: Element): unknown => ({
    tag: el.tagName.toLowerCase(),
    clases: [...el.classList].sort().join(' '),
    ariaHidden: el.getAttribute('aria-hidden') ?? null,
    ariaExpanded: el.getAttribute('aria-expanded') ?? null,
    title: el.getAttribute('title') ?? null,
    hidden: el.hasAttribute('hidden'),
    hijos: [...el.children].filter((h) => h.tagName.toLowerCase() !== 'svg').map(forma),
  });

  it('la rama del catálogo tiene la MISMA anatomía que la del componente', () => {
    const { container } = render(
      <MarcoApp titulo="C" hrefInicio="/" navegacion={NAV} plegado
        usuario={{ id: 'u', nombre: 'Ana', onSalir: () => {} }}>
        <p>x</p>
      </MarcoApp>,
    );
    const delComponente = container.querySelector('.nav-rama')!;
    const plegada = [...doc().querySelectorAll('aside.lat')].find((l) => l.classList.contains('colapsado'))!;
    const delCatalogo = plegada.querySelector('.nav-rama')!;
    expect(forma(delCatalogo)).toEqual(forma(delComponente));
  });
});

describe('[12] la barra del catálogo cumple la regla 12 que el catálogo publica', () => {
  /**
   * EL CATÁLOGO EJECUTÁNDOSE, no su marcado en reposo.
   *
   * La regla 12 entró en la v1.115.0 **solo en el componente**. La barra propia
   * del catálogo —que es la que la gente recorre, y la que el equipo usó para
   * reproducir R135b— siguió con sus cinco ramas cerradas: plegada, el panel
   * abría y pasar el ratón por una rama solo la resaltaba. Reproducido con el
   * ratón el 2026-09-15, con la regla ya publicada.
   *
   * Por eso esto ejecuta los guiones: el defecto no está en el HTML, está en
   * lo que el HTML hace al plegarse.
   */
  /* SE CIERRAN AL TERMINAR. Cada catálogo vivo es un jsdom que EJECUTA la
     página entera —2,5 MB de HTML y el paquete de React de 162 KB—, y con seis
     abiertos a la vez el worker de vitest se quedaba sin memoria y moría:
     «Worker exited unexpectedly», 49 archivos en verde de 50 y el archivo que
     faltaba sin decir ni una palabra. El publicador lo cazó por código de
     salida, que es exactamente para lo que mira el código de salida. */
  const vivos: InstanceType<typeof JSDOM>[] = [];
  afterEach(() => { while (vivos.length) vivos.pop()!.window.close(); });

  const catalogoVivo = () => {
    const consola = new VirtualConsole();
    const fallos: string[] = [];
    consola.on('jsdomError', (e: Error) => {
      if (!String(e.message).includes('Not implemented')) fallos.push(String(e.message));
    });
    const dom = new JSDOM(HTML, {
      virtualConsole: consola, runScripts: 'dangerously', pretendToBeVisual: true,
      url: 'http://127.0.0.1/',
      beforeParse(w: any) {
        w.TextEncoder = TextEncoder;
        w.TextDecoder = TextDecoder;
        w.matchMedia = w.matchMedia ?? ((q: string) => ({
          matches: false, media: q,
          addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
        }));
        w.requestAnimationFrame = (f: FrameRequestCallback) => setTimeout(() => f(Date.now()), 0) as unknown as number;
        w.cancelAnimationFrame = (i: number) => clearTimeout(i);
        w.scrollTo = () => {};
      },
    });
    vivos.push(dom);
    if (fallos.length) throw new Error('el guion del catálogo lanzó: ' + fallos[0].slice(0, 160));
    return dom.window.document;
  };

  it('al plegar, las ramas del panel flotante se abren', () => {
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    /* TODAS las ramas de la barra, no las del primer grupo: abriendo solo uno
       la prueba habría pasado igual. La barra tiene siete, en dos grupos. */
    const ramas = [...lat.querySelectorAll('.nav-rama')];
    expect(ramas.length, 'la barra del catálogo no tiene tercer nivel que mirar').toBeGreaterThan(1);
    // Extendida arrancan cerradas: manda la regla 6.
    expect([...lat.querySelectorAll('.nav-rama.abierta')].length).toBe(0);

    (d.getElementById('plegar-cat') as HTMLElement).click();
    expect(lat.classList.contains('colapsado'), 'el botón no plegó').toBe(true);

    const cerradas = ramas.filter((r) => !r.classList.contains('abierta'))
      .map((r) => r.querySelector('.nav-txt')?.textContent);
    expect(cerradas, 'plegada, hay ramas cerradas en el panel flotante').toEqual([]);
    for (const r of ramas) {
      expect(r.querySelector('.nav-rama-tit')!.getAttribute('aria-expanded')).toBe('true');
      expect(r.querySelector('.nav-nietos')!.hasAttribute('hidden'),
        'la rama abierta deja sus nietos con el atributo de ocultar').toBe(false);
    }
  });

  it('y al volver a desplegar se cierran, que es la regla 6', () => {
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    const boton = d.getElementById('plegar-cat') as HTMLElement;
    boton.click();
    boton.click();
    expect(lat.classList.contains('colapsado')).toBe(false);
    const abiertas = [...lat.querySelectorAll('.nav-rama.abierta')]
      .filter((r) => !r.querySelector('.nav-nieto.activo'));
    expect(abiertas.length, 'al desplegar se quedan ramas abiertas que nadie pidió').toBe(0);
  });

  /* ── REGLA 9, POR EL LADO DEL CATÁLOGO ───────────────────────────────────
     Una auditoría lo señaló antes de publicar: estas pruebas cubrían la 8, la
     11 y la 12, y la v1.117.0 se vende por la 9. La mitad nueva del contrato
     no tenía prueba por este lado, que es justo el lado que ha divergido
     cuatro versiones seguidas. */

  it('[9] el menú EXTENDIDO llega corto: un solo grupo abierto, y con `.fijo`', () => {
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    expect(lat.classList.contains('colapsado'), 'arranca plegado y no es lo que se mide').toBe(false);
    const grupos = [...lat.querySelectorAll('.nav-grupo')];
    expect(grupos.length, 'la barra no tiene grupos que comparar').toBeGreaterThan(2);
    expect(
      grupos.filter((g) => g.classList.contains('abierto')).length,
      'el menú extendido llega con más de un grupo abierto: eso es el criterio derogado',
    ).toBe(1);
    expect(
      grupos.filter((g) => g.classList.contains('fijo')).length,
      'el acento no identifica a un solo grupo',
    ).toBe(1);
    // Y lo que se anuncia es lo que se ve, grupo a grupo.
    for (const g of grupos) {
      const ab = g.classList.contains('abierto');
      expect(g.querySelector('.nav-grupo-tit')!.getAttribute('aria-expanded')).toBe(String(ab));
      expect(g.querySelector('.nav-hijos')!.hasAttribute('hidden')).toBe(!ab);
    }
  });

  /* v1.155.0 · LA BARRA DEL CATÁLOGO, COMO LA ENTREGA: SOLO EL CLIC. Abría al
     pasar el ratón desde el principio, y el responsable lo vio el 2026-12-11:
     «cuando se mueve el mouse se deslizan los menús». Las cuatro pruebas de
     cursor que había aquí describían ese gesto y se fueron con él. Los
     booleanos se comparan sueltos: un `toHaveClass` que falla sobre este árbol
     imprime 2,8 MB y tumba el worker. */
  const estado = (lat: HTMLElement) => [...lat.querySelectorAll('.nav-grupo')]
    .map((g) => (g.classList.contains('abierto') ? 'A' : '-') + (g.classList.contains('fijo') ? 'F' : '')).join(' ');

  it('[15] el cursor y el foco NO abren ni cierran nada en la barra', () => {
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    const antes = estado(lat);
    const otro = [...lat.querySelectorAll('.nav-grupo')].find((g) => !g.classList.contains('fijo'))!;
    otro.dispatchEvent(new d.defaultView!.MouseEvent('mouseenter'));
    (otro.querySelector('.nav-grupo-tit') as HTMLElement).focus();
    const fijado = lat.querySelector('.nav-grupo.fijo')!;
    fijado.dispatchEvent(new d.defaultView!.MouseEvent('mouseleave'));
    expect(estado(lat), 'el cursor o el foco movieron el menú').toBe(antes);
  });

  it('[15] el clic abre y cierra SU grupo; pueden estar varios y el acento no se mueve', () => {
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    const grupos = [...lat.querySelectorAll('.nav-grupo')];
    const fijado = grupos.find((g) => g.classList.contains('fijo'))!;
    const otro = grupos.find((g) => !g.classList.contains('fijo'))!;
    const tit = otro.querySelector('.nav-grupo-tit') as HTMLElement;
    tit.click();
    expect(otro.classList.contains('abierto'), 'el clic no abrió el grupo').toBe(true);
    expect(fijado.classList.contains('abierto'), 'abrir otro cerró el de la página en curso').toBe(true);
    expect(otro.classList.contains('fijo'), 'el acento se fue al grupo abierto').toBe(false);
    expect(tit.getAttribute('aria-expanded')).toBe('true');
    tit.click();
    expect(otro.classList.contains('abierto'), 'el segundo clic no lo cerró').toBe(false);
    expect(tit.getAttribute('aria-expanded')).toBe('false');
    expect(otro.querySelector('.nav-hijos')!.hasAttribute('hidden')).toBe(true);
  });

  it('[15] plegada, un panel flotante a la vez: abrir otro reemplaza al anterior', () => {
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    (d.getElementById('plegar-cat') as HTMLElement).click();
    const [uno, otro] = [...lat.querySelectorAll('.nav-grupo')];
    (uno.querySelector('.nav-grupo-tit') as HTMLElement).click();
    (otro.querySelector('.nav-grupo-tit') as HTMLElement).click();
    expect(uno.classList.contains('abierto'), 'quedaron dos paneles flotantes, uno encima del otro').toBe(false);
    expect(otro.classList.contains('abierto')).toBe(true);
  });

  it('[15] plegar cierra los paneles y desplegar devuelve lo que estaba abierto', () => {
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    const boton = d.getElementById('plegar-cat') as HTMLElement;
    const otro = [...lat.querySelectorAll('.nav-grupo')].find((g) => !g.classList.contains('fijo'))!;
    (otro.querySelector('.nav-grupo-tit') as HTMLElement).click();
    const antes = estado(lat);
    boton.click();
    expect(lat.querySelectorAll('.nav-grupo.abierto').length, 'plegada quedó un panel abierto').toBe(0);
    boton.click();
    expect(estado(lat), 'al desplegar no volvió lo que estaba abierto').toBe(antes);
  });

  it('[9] la barra marca la página en curso con `aria-current`, no solo con color', () => {
    /* El propio catálogo publica en su página de Paginación que «el color solo
       no la marca», y su barra la marcaba solo con la clase. */
    const d = catalogoVivo();
    const lat = d.getElementById('lateral')!;
    const activos = [...lat.querySelectorAll('.nav-hijo.activo, .nav-nieto.activo')];
    expect(activos.length, 'ninguna opción marcada como activa').toBe(1);
    expect(
      lat.querySelectorAll('[aria-current="page"]').length,
      'la opción en curso se pinta pero no se anuncia',
    ).toBe(1);
    expect(activos[0].getAttribute('aria-current')).toBe('page');
  });
});
