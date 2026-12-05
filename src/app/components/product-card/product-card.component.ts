import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Producto } from '../../models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <article class="tarjeta" [class.agotado]="producto.stock === 0" [style.--hue]="tono">
      <div class="imagen">
        <img [src]="producto.imagen" [alt]="producto.nombre">
        @if (producto.stock === 0) {
          <span class="sello">Agotado</span>
        } @else if (producto.stock <= 3) {
          <span class="sello aviso">¡Últimas {{ producto.stock }}!</span>
        }
      </div>
      <div class="tarjeta-cuerpo">
        <span class="categoria">{{ producto.categoria }}</span>
        <h3>{{ producto.nombre }}</h3>
        <p class="precio">{{ producto.precio | currency:'USD' }}</p>
        @if (producto.stock === 0) {
          <p class="stock sin">Sin existencias</p>
        } @else {
          <p class="stock">Stock: {{ producto.stock }}</p>
        }
      </div>
    </article>
  `,
  styles: [`
    :host {
      display: block;
      animation: aparecer 0.45s ease both;
    }

    @keyframes aparecer {
      from { opacity: 0; transform: translateY(14px) scale(0.98); }
      to   { opacity: 1; transform: none; }
    }

    .tarjeta {
      height: 100%;
      background: var(--superficie);
      color: var(--texto);
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 2px 10px var(--sombra);
      border-top: 4px solid hsl(var(--hue) 70% 55%);
      display: flex;
      flex-direction: column;
      transition: transform 0.25s, box-shadow 0.25s;
    }

    .tarjeta:hover {
      transform: translateY(-5px) rotate(-0.4deg);
      box-shadow: 0 12px 24px var(--sombra);
    }

    .imagen {
      position: relative;
      overflow: hidden;
    }

    img {
      width: 100%;
      height: 160px;
      object-fit: cover;
      background: var(--tinte);
      display: block;
      transition: transform 0.4s;
    }

    .tarjeta:hover img {
      transform: scale(1.06);
    }

    .agotado img {
      filter: grayscale(1) opacity(0.55);
    }

    .sello {
      position: absolute;
      top: 10px;
      left: 10px;
      padding: 0.2rem 0.6rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 700;
      color: #fff;
      background: var(--rojo);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    }

    .sello.aviso {
      background: var(--acento);
      color: #222;
      animation: pulso 1.6s ease-in-out infinite;
    }

    @keyframes pulso {
      0%, 100% { transform: scale(1); }
      50%      { transform: scale(1.08); }
    }

    .tarjeta-cuerpo {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      flex: 1;
    }

    h3 {
      font-size: 1.05rem;
    }

    .categoria {
      font-size: 0.78rem;
      align-self: flex-start;
      padding: 0.1rem 0.55rem;
      border-radius: 999px;
      background: hsl(var(--hue) 80% 92%);
      color: hsl(var(--hue) 55% 28%);
      font-weight: 600;
    }

    .precio {
      font-size: 1.25rem;
      font-weight: 800;
      color: var(--verde);
      margin-top: auto;
    }

    .agotado .precio {
      color: var(--texto-suave);
      text-decoration: line-through;
    }

    .stock {
      font-size: 0.85rem;
      color: var(--texto-suave);
    }

    .stock.sin {
      color: var(--rojo);
      font-weight: 600;
    }

    :host-context(.oscuro) .categoria {
      background: hsl(var(--hue) 45% 22%);
      color: hsl(var(--hue) 80% 85%);
    }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) producto!: Producto;

  // Un tono de color estable por categoría (mismo texto, mismo color)
  get tono(): string {
    let h = 0;
    for (const c of this.producto.categoria) {
      h = (h * 31 + c.charCodeAt(0)) % 360;
    }
    return String(h);
  }
}
