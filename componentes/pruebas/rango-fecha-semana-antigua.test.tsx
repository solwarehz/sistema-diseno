/**
 * R184 · con `maxDias`, elegir una semana antigua de un clic. El reloj es el del
 * requerimiento: «Hasta» en ayer y tope de siete días.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useState } from 'react';
import { RangoFecha } from '../src/RangoFecha';

type R = { desde: string | null; hasta: string | null };
const HOY = new Date(2026, 2, 15, 13, 30); // domingo 15 de marzo de 2026, por la tarde
const AYER = '2026-03-14';

const campos = (c: HTMLElement) => [...c.querySelectorAll('.fc-campo')] as HTMLElement[];
const dia = (c: HTMLElement, nombre: string) =>
  c.querySelector(`.fc-d[aria-label*="${nombre}"]`) as HTMLElement;
const apagado = (c: HTMLElement, nombre: string) => dia(c, nombre).getAttribute('aria-disabled') === 'true';

function Pantalla({ inicial, alCambiar, meses = 2, fechaMaxima = AYER }: {
  inicial: R; alCambiar: (r: R) => void; meses?: 1 | 2; fechaMaxima?: string;
}) {
  const [r, setR] = useState(inicial);
  return (
    <RangoFecha titulo="Rango de fechas" hoy={HOY} meses={meses} maxDias={7} fechaMaxima={fechaMaxima}
      desde={r.desde} hasta={r.hasta} onCambio={(n) => { setR(n); alCambiar(n); }} />
  );
}

describe('R184 · una semana antigua de un clic', () => {
  for (const meses of [1, 2] as const) {
    it(`[33] R184 · un clic en un lunes de hace dos meses deja esa semana, y el siguiente elige el final (${meses} mes/es)`, () => {
      const alCambiar = vi.fn();
      const { container } = render(
        <Pantalla meses={meses} inicial={{ desde: '2026-03-08', hasta: AYER }} alCambiar={alCambiar} />,
      );
      fireEvent.click(campos(container)[0]);
      for (let k = 0; k < 2; k++) fireEvent.click(screen.getByRole('button', { name: 'Mes anterior' }));
      const lunes = 'lunes 12 de enero de 2026';
      expect(apagado(container, lunes)).toBe(false);
      fireEvent.click(dia(container, lunes));
      expect(alCambiar.mock.calls).toEqual([[{ desde: '2026-01-12', hasta: '2026-01-18' }]]);
      // Sigue abierto y eligiendo el final, con el tope apagando lo que pasa.
      expect(screen.getByRole('dialog').getAttribute('aria-label')).toBe('Elegir fecha hasta');
      expect(apagado(container, 'domingo 18 de enero')).toBe(false);
      expect(apagado(container, 'lunes 19 de enero')).toBe(true);
      fireEvent.click(dia(container, 'viernes 16 de enero'));
      expect(alCambiar).toHaveBeenLastCalledWith({ desde: '2026-01-12', hasta: '2026-01-16' });
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  }

  it('[33] R184 · igual con teclado', () => {
    const alCambiar = vi.fn();
    const { container } = render(<Pantalla inicial={{ desde: '2026-03-09', hasta: AYER }} alCambiar={alCambiar} />);
    fireEvent.click(campos(container)[0]);
    const tecla = (key: string) => fireEvent.keyDown(document.activeElement!, { key });
    tecla('PageUp'); tecla('PageUp'); // 9 de enero, viernes
    tecla('Home');                    // lunes 5
    expect(document.activeElement!.getAttribute('aria-label')).toContain('lunes 5 de enero');
    tecla('Enter');
    expect(alCambiar).toHaveBeenLastCalledWith({ desde: '2026-01-05', hasta: '2026-01-11' });
    tecla('ArrowDown');               // lunes 12: pasa del tope
    tecla('Enter');
    expect(alCambiar, 'eligió un final fuera del tope').toHaveBeenCalledTimes(1);
    tecla('ArrowLeft'); tecla('ArrowLeft'); // sábado 10
    tecla('Enter');
    expect(alCambiar).toHaveBeenLastCalledWith({ desde: '2026-01-05', hasta: '2026-01-10' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('[33] R184 · el final que completa no pasa de la máxima', () => {
    // Un rango que llegó con el final más allá de la máxima: el 10 no cabe con él.
    const alCambiar = vi.fn();
    const { container } = render(<Pantalla inicial={{ desde: null, hasta: '2026-03-30' }} alCambiar={alCambiar} />);
    fireEvent.click(campos(container)[0]);
    fireEvent.click(dia(container, 'martes 10 de marzo'));
    expect(alCambiar).toHaveBeenLastCalledWith({ desde: '2026-03-10', hasta: AYER });
  });

  it('[33] R184 · sin final puesto no se completa nada', () => {
    const alCambiar = vi.fn();
    const { container } = render(<Pantalla inicial={{ desde: null, hasta: null }} alCambiar={alCambiar} />);
    fireEvent.click(campos(container)[0]);
    fireEvent.click(dia(container, 'lunes 2 de marzo'));
    expect(alCambiar).toHaveBeenLastCalledWith({ desde: '2026-03-02', hasta: null });
  });

  it('[33] R184 · sin gobierno externo hace lo mismo', () => {
    const alCambiar = vi.fn();
    const { container } = render(<RangoFecha titulo="Rango de fechas" hoy={HOY} maxDias={7} onCambio={alCambiar} />);
    fireEvent.click(campos(container)[1]);
    fireEvent.click(dia(container, 'sábado 28 de marzo'));
    fireEvent.click(campos(container)[0]);
    fireEvent.click(dia(container, 'lunes 2 de marzo'));
    expect(alCambiar).toHaveBeenLastCalledWith({ desde: '2026-03-02', hasta: '2026-03-08' });
  });

  it('[33] R184 · la previsualización enseña la semana que dejaría el clic', () => {
    const { container } = render(<Pantalla inicial={{ desde: null, hasta: AYER }} alCambiar={() => {}} />);
    fireEvent.click(campos(container)[0]);
    fireEvent.mouseEnter(dia(container, 'lunes 2 de marzo'));
    expect([...container.querySelectorAll('.fc-ini, .fc-dentro, .fc-fin')].map((b) => b.textContent))
      .toEqual(['2', '3', '4', '5', '6', '7', '8']);
  });
});
