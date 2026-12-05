import { Producto } from '../models/product';

export const PRODUCTOS: Producto[] = [
  // Computadoras
  { id: 1, nombre: 'Laptop Lenovo IdeaPad', categoria: 'Computadoras', precio: 749.99, stock: 8, imagen: 'assets/productos/01-laptop-lenovo-ideapad.svg' },
  { id: 2, nombre: 'MacBook Air M2 13"', categoria: 'Computadoras', precio: 1099.0, stock: 4, imagen: 'assets/productos/02-macbook-air-m2.svg' },
  { id: 3, nombre: 'Laptop gamer ASUS TUF', categoria: 'Computadoras', precio: 1249.5, stock: 2, imagen: 'assets/productos/03-laptop-gamer-asus-tuf.svg' },
  { id: 4, nombre: 'Mini PC Intel NUC', categoria: 'Computadoras', precio: 425.0, stock: 6, imagen: 'assets/productos/04-mini-pc-intel-nuc.svg' },
  { id: 5, nombre: 'Chromebook Acer 14"', categoria: 'Computadoras', precio: 289.99, stock: 0, imagen: 'assets/productos/05-chromebook-acer-14.svg' },
  { id: 6, nombre: 'Tablet Samsung Galaxy Tab S9', categoria: 'Computadoras', precio: 699.0, stock: 5, imagen: 'assets/productos/06-tablet-samsung-galaxy-tab-s9.svg' },

  // Accesorios
  { id: 7, nombre: 'Mouse inalámbrico', categoria: 'Accesorios', precio: 18.5, stock: 25, imagen: 'assets/productos/07-mouse-inalambrico.svg' },
  { id: 8, nombre: 'Teclado mecánico', categoria: 'Accesorios', precio: 65.0, stock: 0, imagen: 'assets/productos/08-teclado-mecanico.svg' },
  { id: 9, nombre: 'Cámara web HD', categoria: 'Accesorios', precio: 32.75, stock: 0, imagen: 'assets/productos/09-camara-web-hd.svg' },
  { id: 10, nombre: 'Alfombrilla XL para escritorio', categoria: 'Accesorios', precio: 14.99, stock: 40, imagen: 'assets/productos/10-alfombrilla-xl-escritorio.svg' },
  { id: 11, nombre: 'Hub USB-C 7 en 1', categoria: 'Accesorios', precio: 39.9, stock: 3, imagen: 'assets/productos/11-hub-usb-c-7-en-1.svg' },
  { id: 12, nombre: 'Soporte ergonómico para laptop', categoria: 'Accesorios', precio: 27.5, stock: 11, imagen: 'assets/productos/12-soporte-ergonomico-laptop.svg' },
  { id: 13, nombre: 'Cable HDMI 2.1 de 2 m', categoria: 'Accesorios', precio: 12.0, stock: 30, imagen: 'assets/productos/13-cable-hdmi-2-1-2m.svg' },

  // Monitores
  { id: 14, nombre: 'Monitor 24 pulgadas', categoria: 'Monitores', precio: 189.9, stock: 5, imagen: 'assets/productos/14-monitor-24-pulgadas.svg' },
  { id: 15, nombre: 'Monitor curvo 27" QHD', categoria: 'Monitores', precio: 329.0, stock: 3, imagen: 'assets/productos/15-monitor-curvo-27-qhd.svg' },
  { id: 16, nombre: 'Monitor gamer 165 Hz', categoria: 'Monitores', precio: 259.0, stock: 0, imagen: 'assets/productos/16-monitor-gamer-165-hz.svg' },
  { id: 17, nombre: 'Monitor portátil 15.6"', categoria: 'Monitores', precio: 149.0, stock: 7, imagen: 'assets/productos/17-monitor-portatil-15-6.svg' },
  { id: 18, nombre: 'Monitor 4K UHD 32"', categoria: 'Monitores', precio: 449.0, stock: 2, imagen: 'assets/productos/18-monitor-4k-uhd-32.svg' },
  { id: 19, nombre: 'Brazo articulado para monitor', categoria: 'Monitores', precio: 58.0, stock: 9, imagen: 'assets/productos/19-brazo-articulado-monitor.svg' },

  // Audio
  { id: 20, nombre: 'Audífonos Bluetooth', categoria: 'Audio', precio: 45.0, stock: 12, imagen: 'assets/productos/20-audifonos-bluetooth.svg' },
  { id: 21, nombre: 'Audífonos con cancelación de ruido', categoria: 'Audio', precio: 199.0, stock: 4, imagen: 'assets/productos/21-audifonos-cancelacion-ruido.svg' },
  { id: 22, nombre: 'Bocina portátil resistente al agua', categoria: 'Audio', precio: 69.99, stock: 15, imagen: 'assets/productos/22-bocina-portatil-resistente-agua.svg' },
  { id: 23, nombre: 'Micrófono USB para podcast', categoria: 'Audio', precio: 89.0, stock: 0, imagen: 'assets/productos/23-microfono-usb-podcast.svg' },
  { id: 24, nombre: 'Barra de sonido 2.1', categoria: 'Audio', precio: 135.0, stock: 2, imagen: 'assets/productos/24-barra-de-sonido-2-1.svg' },
  { id: 25, nombre: 'Audífonos deportivos in-ear', categoria: 'Audio', precio: 29.5, stock: 20, imagen: 'assets/productos/25-audifonos-deportivos-in-ear.svg' },

  // Almacenamiento
  { id: 26, nombre: 'Disco duro externo 1TB', categoria: 'Almacenamiento', precio: 79.99, stock: 3, imagen: 'assets/productos/26-disco-duro-externo-1tb.svg' },
  { id: 27, nombre: 'SSD externo 1TB USB 3.2', categoria: 'Almacenamiento', precio: 99.0, stock: 10, imagen: 'assets/productos/27-ssd-externo-1tb-usb-3-2.svg' },
  { id: 28, nombre: 'Memoria USB 128 GB', categoria: 'Almacenamiento', precio: 15.5, stock: 50, imagen: 'assets/productos/28-memoria-usb-128gb.svg' },
  { id: 29, nombre: 'Tarjeta microSD 256 GB', categoria: 'Almacenamiento', precio: 24.9, stock: 0, imagen: 'assets/productos/29-tarjeta-microsd-256gb.svg' },
  { id: 30, nombre: 'SSD interno NVMe 2 TB', categoria: 'Almacenamiento', precio: 159.0, stock: 6, imagen: 'assets/productos/30-ssd-interno-nvme-2tb.svg' },
  { id: 31, nombre: 'NAS de 2 bahías', categoria: 'Almacenamiento', precio: 279.0, stock: 1, imagen: 'assets/productos/31-nas-2-bahias.svg' },

  // Impresión
  { id: 32, nombre: 'Impresora multifunción', categoria: 'Impresión', precio: 215.0, stock: 2, imagen: 'assets/productos/32-impresora-multifuncion.svg' },
  { id: 33, nombre: 'Impresora láser monocromática', categoria: 'Impresión', precio: 169.0, stock: 4, imagen: 'assets/productos/33-impresora-laser-monocromatica.svg' },
  { id: 34, nombre: 'Escáner portátil', categoria: 'Impresión', precio: 119.0, stock: 0, imagen: 'assets/productos/34-escaner-portatil.svg' },
  { id: 35, nombre: 'Cartucho de tinta negro', categoria: 'Impresión', precio: 22.0, stock: 18, imagen: 'assets/productos/35-cartucho-tinta-negro.svg' },
  { id: 36, nombre: 'Papel fotográfico 100 hojas', categoria: 'Impresión', precio: 16.75, stock: 25, imagen: 'assets/productos/36-papel-fotografico-100-hojas.svg' },
  { id: 37, nombre: 'Impresora de etiquetas térmica', categoria: 'Impresión', precio: 98.0, stock: 3, imagen: 'assets/productos/37-impresora-etiquetas-termica.svg' },

  // Nuevos · Computadoras
  { id: 38, nombre: 'PC de escritorio gamer RGB', categoria: 'Computadoras', precio: 1399.0, stock: 2, imagen: 'assets/productos/38-pc-torre-gamer-rgb.svg' },
  { id: 39, nombre: 'PC todo en uno 24"', categoria: 'Computadoras', precio: 899.0, stock: 3, imagen: 'assets/productos/39-pc-todo-en-uno-24.svg' },
  { id: 40, nombre: 'Laptop 2 en 1 convertible 360°', categoria: 'Computadoras', precio: 829.0, stock: 4, imagen: 'assets/productos/40-laptop-2-en-1-convertible.svg' },
  { id: 41, nombre: 'Placa Raspberry Pi 5 8 GB', categoria: 'Computadoras', precio: 95.0, stock: 5, imagen: 'assets/productos/41-placa-raspberry-pi-5.svg' },

  // Nuevos · Accesorios
  { id: 42, nombre: 'Control inalámbrico para PC', categoria: 'Accesorios', precio: 49.9, stock: 4, imagen: 'assets/productos/42-control-inalambrico-pc.svg' },
  { id: 43, nombre: 'Lámpara LED de escritorio', categoria: 'Accesorios', precio: 34.5, stock: 6, imagen: 'assets/productos/43-lampara-led-escritorio.svg' },
  { id: 44, nombre: 'Cargador USB-C 65 W GaN', categoria: 'Accesorios', precio: 42.0, stock: 7, imagen: 'assets/productos/44-cargador-usb-c-65w-gan.svg' },
  { id: 45, nombre: 'Mochila antirrobo para laptop', categoria: 'Accesorios', precio: 54.0, stock: 3, imagen: 'assets/productos/45-mochila-antirrobo-laptop.svg' },

  // Nuevos · Monitores
  { id: 46, nombre: 'Monitor ultrawide 34"', categoria: 'Monitores', precio: 519.0, stock: 2, imagen: 'assets/productos/46-monitor-ultrawide-34.svg' },
  { id: 47, nombre: 'Monitor 27" 4K con USB-C', categoria: 'Monitores', precio: 489.0, stock: 3, imagen: 'assets/productos/47-monitor-27-4k-usb-c.svg' },
  { id: 48, nombre: 'Soporte VESA doble para monitores', categoria: 'Monitores', precio: 79.0, stock: 5, imagen: 'assets/productos/48-soporte-vesa-doble-monitores.svg' },
  { id: 49, nombre: 'Proyector portátil Full HD', categoria: 'Monitores', precio: 239.0, stock: 2, imagen: 'assets/productos/49-proyector-portatil-full-hd.svg' },

  // Nuevos · Audio
  { id: 50, nombre: 'Audífonos gamer con micrófono', categoria: 'Audio', precio: 74.9, stock: 4, imagen: 'assets/productos/50-audifonos-gamer-microfono.svg' },
  { id: 51, nombre: 'Audífonos true wireless con estuche', categoria: 'Audio', precio: 59.0, stock: 6, imagen: 'assets/productos/51-audifonos-true-wireless-estuche.svg' },
  { id: 52, nombre: 'Altavoces de escritorio 2.0', categoria: 'Audio', precio: 49.0, stock: 5, imagen: 'assets/productos/52-altavoces-escritorio-2-0.svg' },
  { id: 53, nombre: 'Interfaz de audio USB 2 canales', categoria: 'Audio', precio: 129.0, stock: 2, imagen: 'assets/productos/53-interfaz-audio-usb-2-canales.svg' },

  // Nuevos · Almacenamiento
  { id: 54, nombre: 'Disco duro interno 4 TB', categoria: 'Almacenamiento', precio: 109.0, stock: 3, imagen: 'assets/productos/54-disco-duro-interno-4tb.svg' },
  { id: 55, nombre: 'Lector de tarjetas SD USB-C', categoria: 'Almacenamiento', precio: 19.9, stock: 6, imagen: 'assets/productos/55-lector-tarjetas-sd-usb-c.svg' },
  { id: 56, nombre: 'Tarjeta SD 512 GB', categoria: 'Almacenamiento', precio: 54.0, stock: 4, imagen: 'assets/productos/56-tarjeta-sd-512gb.svg' },
  { id: 57, nombre: 'Caja SSD M.2 NVMe', categoria: 'Almacenamiento', precio: 29.9, stock: 5, imagen: 'assets/productos/57-caja-ssd-m2-nvme.svg' },

  // Nuevos · Impresión
  { id: 58, nombre: 'Impresora 3D FDM', categoria: 'Impresión', precio: 299.0, stock: 1, imagen: 'assets/productos/58-impresora-3d-fdm.svg' },
  { id: 59, nombre: 'Impresora fotográfica portátil', categoria: 'Impresión', precio: 89.0, stock: 2, imagen: 'assets/productos/59-impresora-fotografica-portatil.svg' },
  { id: 60, nombre: 'Cartucho de tinta tricolor', categoria: 'Impresión', precio: 26.5, stock: 6, imagen: 'assets/productos/60-cartucho-tinta-tricolor.svg' },
  { id: 61, nombre: 'Tóner negro para láser', categoria: 'Impresión', precio: 58.0, stock: 5, imagen: 'assets/productos/61-toner-negro-laser.svg' }
];
