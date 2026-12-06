# Venta de Celulares

**Alumno:** Alexis Hernández Zamudio · **Grupo:** 1760 · Programación Web 2

## Objetivo

Aplicación web para administrar el catálogo de teléfonos celulares de una tienda. Permite agregar, consultar, editar y eliminar celulares (CRUD), y marcar un celular como vendido arrastrando su tarjeta.

## Requisitos

- Node.js 18 o superior
- MariaDB 10 o superior (también probado con MySQL 8.0)

## Instalación y ejecución

1. Instalar las dependencias:
   ```
   npm install
   ```
2. Crear la base de datos con el archivo `base_datos.sql`:
   ```
   mariadb -u root -p < base_datos.sql
   ```
3. Abrir `db.js` y poner el usuario y la contraseña de tu MariaDB.
4. Iniciar el servidor:
   ```
   npm start
   ```
5. Abrir en el navegador: http://localhost:3000

## Configuración de MariaDB

- Base de datos: `tienda_celulares`
- Tabla: `celulares` (id, marca, modelo, color, almacenamiento, precio, estado)
- El campo `estado` solo puede ser `disponible` o `vendido`.
- La conexión está en `db.js`. Todas las consultas están en `models/celular.js` y usan `?` (consultas parametrizadas).

## Estructura

```
app.js              Servidor Express y configuración de Handlebars
db.js               Conexión a MariaDB
models/celular.js   Consultas SQL (INSERT, SELECT, UPDATE, DELETE)
routes/celulares.js Rutas de la aplicación
views/              Vistas .hbs (layout.hbs, index.hbs, formulario.hbs)
views/partials/     Fragmento reutilizable (tarjeta.hbs)
public/css/         Estilos
public/js/          JavaScript del navegador
```

## Rutas principales

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/celulares` | Listado (tablero Disponibles / Vendidos) |
| GET | `/celulares/nuevo` | Formulario para agregar |
| POST | `/celulares/nuevo` | Guarda el nuevo celular |
| GET | `/celulares/editar/:id` | Formulario con los datos cargados |
| POST | `/celulares/editar/:id` | Guarda los cambios |
| POST | `/celulares/eliminar/:id` | Elimina el celular |
| POST | `/celulares/estado/:id` | Cambia el estado (drag and drop) |

## Drag and drop

El listado tiene dos zonas: **Disponibles** y **Vendidos**. Cuando se vende un celular, el usuario arrastra su tarjeta a la zona "Vendidos".

- `dragstart` guarda el id de la tarjeta con `dataTransfer.setData`.
- `dragover` resalta la zona y llama a `preventDefault()` para permitir soltar.
- `dragleave` quita el resaltado.
- `drop` mueve la tarjeta en el DOM, actualiza los contadores y envía un formulario oculto a `POST /celulares/estado/:id`. Así el nuevo estado se guarda en MariaDB.

También se puede regresar una tarjeta de "Vendidos" a "Disponibles".

## Validaciones

- **En el navegador** (`public/js/validaciones.js`): antes de enviar, revisa que la marca, el modelo y el color no estén vacíos, y que el almacenamiento y el precio sean números mayores a 0. Los errores se muestran debajo de cada campo.
- **En el servidor** (`routes/celulares.js`): se repiten las mismas validaciones con `req.body`. Si algo falla, se vuelve a mostrar el formulario con los errores.

## Animaciones y transiciones

- Las tarjetas y los formularios aparecen con una animación.
- El mensaje de éxito o error entra deslizándose y sale con animación al cerrarlo.
- La zona se resalta con transición mientras se arrastra una tarjeta encima.
- Un campo con error tiembla y se marca en rojo.
