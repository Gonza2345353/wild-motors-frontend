# Wild Motors - Frontend

Sitio web de **Wild Motors**, una concesionaria de autos deportivos. Los clientes ven el catálogo y envían consultas; los administradores gestionan vehículos, marcas, usuarios y consultas.

## Tecnologías

- React 19 y Vite 8
- wouter (rutas), axios (peticiones) y react-icons
- oxlint (revisión del código)

## Requisitos

- Node.js 20.19 o superior (o 22.12+)
- El backend funcionando en `http://localhost:3000`

## Instalación y ejecución

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173` (el backend solo acepta esa dirección).

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Desarrollo |
| `npm run build` | Genera la versión final |
| `npm run preview` | Prueba la versión final |
| `npm run lint` | Revisa el código |

## Páginas

Sin sesión iniciada se muestra siempre el inicio de sesión y registro.

**Cliente**

| Ruta | Qué muestra |
|---|---|
| `/` | Inicio |
| `/Modelos` | Catálogo con filtros |
| `/usuario/Vista_producto/:id` | Detalle de un auto |
| `/Tendencias` | Modelos destacados |
| `/Quienes_somos` | Sobre nosotros |
| `/Consultas` | Enviar, editar y borrar consultas |

**Administrador**

| Ruta | Qué muestra |
|---|---|
| `/` | Resumen y gestión de marcas |
| `/admin/vehiculos` | Agregar, editar y eliminar autos |
| `/admin/usuarios` | Restringir o devolver acceso |
| `/admin/consultas` | Consultas recibidas |

## Estructura

```
src/
  App.jsx              Rutas según el rol
  componentes/
    admin/             Panel, vehículos, usuarios, consultas y menú
    usuario/           Login, inicio, detalle, filtros y demás páginas
    UsuariosAdmin/     Partes compartidas: header, footer, tarjetas y listados
    Hooks/             useVehiculos, useMarcas, useUsuario, useConsultas
  styles/              Un CSS por pantalla o componente
  imagenes/            Imágenes fijas del sitio
```

## Sesión

El token, rol, nombre y correo se guardan en `sessionStorage`, así que la sesión se cierra al cerrar la pestaña.

## Imágenes

Las fotos de los autos las publica el backend en `http://localhost:3000/imagenes/vehiculos/`.

## Formulario de vehículos

- Todos los datos son obligatorios, con las 6 fotos y de 1 a 3 textos secundarios con su imagen.
- Los autos eléctricos no llevan cilindrada.
- Imágenes `png`, `jpg`, `jpeg` o `webp`, hasta 5 MB.

## Autor

Gonzalo German Oliva - Programación 7°1