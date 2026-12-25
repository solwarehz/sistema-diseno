/**
 * TARJETA DE RETRATO Y SU CUADRÍCULA (R180)
 *
 * El comportamiento, y que el catálogo pinta lo mismo que el componente.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { TarjetaRetrato, CuadriculaRetratos } from '../src/Tarjeta';

const ROSA = { id: '71234567', nombre: 'QUISPE MAMANI, Rosa' };

describe('TarjetaRetrato', () => {
  it('toda la tarjeta es un solo botón, y se llama como la persona', async () => {
    const u = userEvent.setup();
    const elegir = vi.fn();
    const { container } = render(<TarjetaRetrato {...ROSA} foto="/f.webp" onElegir={elegir} />);
    const boton = screen.getByRole('button', { name: ROSA.nombre });
    expect(container.firstElementChild).toBe(boton);
    expect(container.querySelectorAll('button, a, [tabindex]')).toHaveLength(1);
    await u.tab();
    expect(boton).toHaveFocus();
    await u.keyboard('{Enter}');
    await u.click(container.querySelector('img')!);
    expect(elegir).toHaveBeenCalledTimes(2);
  });

  it('sin foto salen las iniciales, y el lector no las lee delante del nombre', () => {
    const { container } = render(<TarjetaRetrato {...ROSA} onElegir={() => {}} />);
    expect(container.querySelector('.tret-foto .avatar')!.textContent).toBe('QR');
    expect(screen.getByRole('button', { name: ROSA.nombre })).toBeInTheDocument();
  });

  it('si la foto no carga, las iniciales ocupan el mismo hueco', () => {
    const { container } = render(<TarjetaRetrato {...ROSA} foto="/caida.webp" onElegir={() => {}} />);
    fireEvent.error(container.querySelector('img')!);
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('.tret-foto .tret-avatar')!.textContent).toBe('QR');
  });
});

describe('CuadriculaRetratos', () => {
  it('es una lista con nombre y entrega el id de la persona elegida', async () => {
    const u = userEvent.setup();
    const elegir = vi.fn();
    render(<CuadriculaRetratos etiqueta="Hijos" personas={[ROSA, { id: '9', nombre: 'QUISPE MAMANI, Luis' }]} onElegir={elegir} />);
    expect(screen.getByRole('list', { name: 'Hijos' }).children).toHaveLength(2);
    await u.click(screen.getByRole('button', { name: 'QUISPE MAMANI, Luis' }));
    expect(elegir.mock.calls).toEqual([['9']]);
  });

  it('el catálogo pinta el mismo marcado que el componente', () => {
    const html = readFileSync(resolve(process.cwd(), '..', 'cascaron', 'index.html'), 'utf8');
    const trozo = html.match(/<ul class="tret-cuadricula"[\s\S]*?<\/ul>/)?.[0];
    expect(trozo).toBeTruthy();
    const cat = new DOMParser().parseFromString(trozo!, 'text/html').querySelector('ul')!;
    const fotos = [...cat.querySelectorAll('li')].map((li) => li.querySelector('img')?.getAttribute('src') ?? undefined);
    const ids = ['71234567', '71234568', '71234569', '71234570', '71234571', '71234572'];
    const personas = [...cat.querySelectorAll('.tret-nom')].map((n, i) => ({ id: ids[i], nombre: n.textContent!, foto: fotos[i] }));
    const { container } = render(<CuadriculaRetratos etiqueta={cat.getAttribute('aria-label')!} personas={personas} onElegir={() => {}} />);
    expect(container.innerHTML === cat.outerHTML).toBe(true);
  });
});
