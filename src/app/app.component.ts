import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { PRODUCTOS } from './data/productos';
import { Producto } from './models/product';

type Vista = 'tarjetas' | 'listado';
type Orden = 'relevancia' | 'nombre' | 'precio-asc' | 'precio-desc' | 'stock';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, ProductCardComponent, ProductListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  productos: Producto[] = PRODUCTOS;

  // Modelos enlazados con [(ngModel)] y botones
  filtro = '';
  vista: Vista = 'tarjetas';
  categoriaActiva = 'Todas';
  orden: Orden = 'relevancia';
  oscuro = false;

  get categorias(): string[] {
    const unicas = [...new Set(this.productos.map(p => p.categoria))]
      .sort((a, b) => a.localeCompare(b, 'es'));
    return ['Todas', ...unicas];
  }

  get productosFiltrados(): Producto[] {
    const texto = this.filtro.trim().toLowerCase();
    const filtrados = this.productos.filter(p =>
      p.nombre.toLowerCase().includes(texto) &&
      (this.categoriaActiva === 'Todas' || p.categoria === this.categoriaActiva)
    );
    return this.ordenar(filtrados);
  }

  get valorInventario(): number {
    return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
  }

  get cantidadCategorias(): number {
    return this.categorias.length - 1;
  }

  private ordenar(lista: Producto[]): Producto[] {
    const copia = [...lista];
    switch (this.orden) {
      case 'nombre':     return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      case 'precio-asc': return copia.sort((a, b) => a.precio - b.precio);
      case 'precio-desc':return copia.sort((a, b) => b.precio - a.precio);
      case 'stock':      return copia.sort((a, b) => b.stock - a.stock);
      default:           return copia;
    }
  }

  cambiarVista(vista: Vista): void {
    this.vista = vista;
  }

  elegirCategoria(categoria: string): void {
    this.categoriaActiva = categoria;
  }

  alternarTema(): void {
    this.oscuro = !this.oscuro;
    document.documentElement.classList.toggle('oscuro', this.oscuro);
  }
}
