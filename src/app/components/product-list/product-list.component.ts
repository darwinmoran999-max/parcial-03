import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Producto } from '../../models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div class="listado">
      <table>
        <thead>
          <tr>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          @for (p of productos; track p.id) {
            <tr [class.fila-agotada]="p.stock === 0">
              <td><img [src]="p.imagen" [alt]="p.nombre"></td>
              <td class="nombre">{{ p.nombre }}</td>
              <td><span class="etiqueta">{{ p.categoria }}</span></td>
              <td class="precio">{{ p.precio | currency:'USD' }}</td>
              <td>
                @if (p.stock === 0) {
                  <span class="pill agotado">Agotado</span>
                } @else if (p.stock <= 3) {
                  <span class="pill aviso">{{ p.stock }} · últimas</span>
                } @else {
                  <span class="pill">{{ p.stock }}</span>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .listado {
      background: var(--superficie);
      color: var(--texto);
      border-radius: 12px;
      overflow-x: auto;
      box-shadow: 0 2px 10px var(--sombra);
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th, td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid var(--borde);
    }

    th {
      background: var(--tinte);
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--texto-suave);
    }

    td img {
      width: 56px;
      height: 56px;
      object-fit: cover;
      border-radius: 10px;
      background: var(--tinte);
      display: block;
      transition: transform 0.25s;
    }

    tbody tr {
      transition: background 0.2s;
    }

    tbody tr:hover {
      background: var(--tinte);
    }

    tbody tr:hover td img {
      transform: scale(1.1) rotate(-2deg);
    }

    .nombre {
      font-weight: 600;
    }

    .etiqueta {
      font-size: 0.8rem;
      color: var(--primario);
      background: var(--tinte);
      padding: 0.15rem 0.6rem;
      border-radius: 999px;
      border: 1px solid var(--borde);
    }

    .precio {
      font-weight: 700;
      color: var(--verde);
    }

    .pill {
      display: inline-block;
      font-size: 0.85rem;
      padding: 0.15rem 0.6rem;
      border-radius: 999px;
      background: var(--tinte);
      color: var(--texto);
    }

    .pill.aviso {
      background: var(--acento);
      color: #222;
      font-weight: 600;
    }

    .pill.agotado {
      background: var(--rojo);
      color: #fff;
      font-weight: 600;
    }

    .fila-agotada td:not(:last-child) {
      opacity: 0.6;
    }
  `]
})
export class ProductListComponent {
  @Input({ required: true }) productos: Producto[] = [];
}
