# Catálogo Simple de Productos (Angular)

## Requisitos
- Node.js 18.13 o superior
- npm

## Instalación y ejecución
```bash
npm install
npm start
```
Abre http://localhost:4200

## Componentes
- `ProductCardComponent` (`app-product-card`): muestra un producto en tarjeta.
- `ProductListComponent` (`app-product-list`): muestra los productos en tabla.
- `AppComponent`: buscador, filtro por categoría, ordenamiento, cambio de vista y tema claro/oscuro.

Los datos están en `src/app/data/productos.ts` (61 productos). Las imágenes son ilustraciones SVG en `src/assets/productos/`.

## Novedades visuales
- Tarjetas con color por categoría, sellos de "Agotado" y "¡Últimas unidades!".
- Animación de entrada escalonada y efectos al pasar el cursor.
- Chips de categoría, orden por nombre/precio/stock y resumen con el valor del inventario.
- Tema oscuro con botón en el encabezado (respeta `prefers-reduced-motion`).
