# Wild Motors - Frontend

Sitio web de **Wild Motors**, una concesionaria de autos deportivos. Los usuarios pueden ver el catálogo, filtrarlo, mirar el detalle de cada auto y enviar consultas. Los administradores gestionan vehículos, marcas y usuarios desde un panel.

## Tecnologías

- React 19 con Vite 8
- wouter 3 (rutas)
- axios (conexión con el backend)
- react-icons (íconos)
- oxlint (revisión del código)

## Requisitos

- Node.js instalado
- El backend funcionando en `http://localhost:3000`
- La carpeta del backend (`Backend`) al lado de esta (`Frontend`), porque guarda las imágenes de los autos dentro de `src/imagenes/vehiculos`

## Instalación y ejecución

```bash
npm install
npm run dev
```

La página se abre en la dirección que muestra la terminal (normalmente `http://localhost:5173`).

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Para programar |
| `npm run build` | Genera la versión final |
| `npm run preview` | Prueba la versión final en tu computadora |
| `npm run lint` | Revisa el código en busca de errores |

## Páginas

| Ruta | Qué muestra |
|---|---|
| `/` | Inicio |
| `/Modelos` | Catálogo con filtros por categoría, marca, precio y motorización |
| `/usuario/Vista_producto/:id` | Detalle de un auto |
| `/Consultas` | Consultas del usuario |
| `/Tendencias` | Modelos destacados |

Los filtros también se pueden aplicar desde la dirección, por ejemplo `/Modelos?motorizacion=Nafta` o `/Modelos?tipo_id=1`.

## Panel de administración

- **Vehículos:** agregar, editar y eliminar autos.
- **Marcas:** agregar, editar y eliminar marcas.
- **Usuarios:** ver los usuarios registrados y restringir o devolver su acceso.

## Cómo está organizado

| Archivo | Para qué sirve |
|---|---|
| `Vehiculos.jsx` | Formulario y lista de vehículos del panel |
| `Hooks/useVehiculos.js` | Lógica del formulario: carga, guardado y envío al backend |
| `Hooks/opcionesVehiculos.js` | Opciones fijas (tipo, color, motorización, transmisión, tracción y estado) |
| `Listadoprod.jsx`, `Filtroprod.jsx`, `Tarjetas.jsx` | Catálogo, filtros y tarjetas de autos |
| `VistaProducto.jsx` | Página de detalle de un auto |
| `Usuarios.jsx` | Lista de usuarios del panel |
| `Footer.jsx`, `Home.jsx` | Pie de página e inicio |

## Reglas del formulario de vehículos

- Todos los datos son obligatorios, incluidas las 6 fotos y los textos secundarios que se agreguen.
- La cilindrada no se pide en los autos eléctricos.
- Las imágenes pueden ser `png`, `jpg`, `jpeg` o `webp`, de hasta 5 MB.
- El navegador no deja enviar el formulario si falta un dato o se pasa un límite.

## Imágenes

Las fotos se cargan desde `src/imagenes/vehiculos` con `import.meta.glob` de Vite. Funciona en desarrollo (`npm run dev`); en la versión final (`npm run build`) las imágenes subidas después no aparecen, salvo que el backend las publique.

## Ramas

- `main`: versión estable.
- `testing`: pruebas antes de pasar los cambios a `main`.

## Autor

Gonzalo German Oliva - Programación 7°1