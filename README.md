# Venta de Celulares

**Alumno:** Alexis Hernández Zamudio · **Grupo:** 1760 · Programación Web 2 · FES Aragón, UNAM

## Objetivo

Aplicación web para administrar el catálogo de una tienda de teléfonos celulares. Permite agregar, consultar, editar y eliminar celulares (CRUD) y marcar un celular como vendido arrastrando su tarjeta. Usa Node.js, Express, Handlebars y MariaDB.

## Requisitos

- Node.js 18 o superior
- MariaDB 10 o superior (también funciona con MySQL 8)

## Instalación y ejecución

1. Instalar las dependencias (crea la carpeta `node_modules`):
   ```
   npm install
   ```
2. Crear la base de datos y la tabla con registros de prueba:
   ```
   mariadb -u root -p < base_datos.sql
   ```
   (Con MySQL se usa `mysql` en lugar de `mariadb`. En Linux puede ser necesario `sudo mariadb < base_datos.sql`.)
3. Abrir `db.js` y escribir el usuario y la contraseña de tu servidor (en el código viene `tu_password`).
4. Iniciar el servidor:
   ```
   npm start
   ```
5. Abrir en el navegador: http://localhost:3000

Si el puerto 3000 está ocupado, se puede usar otro: `PORT=3001 npm start`.

## Configuración de MariaDB

- Base de datos: `tienda_celulares`
- Tabla: `celulares` (`id`, `marca`, `modelo`, `color`, `almacenamiento`, `precio`, `estado`)
- El campo `estado` solo puede ser `disponible` o `vendido`.
- La conexión está en `db.js`. Si el servidor responde `RSA public key is not available`, la opción `allowPublicKeyRetrieval: true` ya incluida en `db.js` lo resuelve.
- Si `root` no puede entrar con contraseña (común en Linux), crear un usuario propio y ponerlo en `db.js`:
  ```sql
  CREATE USER 'alumno'@'localhost' IDENTIFIED BY 'tu_clave';
  GRANT ALL ON tienda_celulares.* TO 'alumno'@'localhost';
  ```
- Las consultas SQL están en `models/celular.js` y usan `?` (consultas parametrizadas).

## Estructura

```
app.js               Servidor Express y configuración de Handlebars
db.js                Conexión a MariaDB
base_datos.sql       Creación de la base, la tabla y registros de prueba
models/celular.js    Consultas SQL (INSERT, SELECT, UPDATE, DELETE)
routes/celulares.js  Rutas, lectura de req.body y validaciones del servidor
views/               layout.hbs, index.hbs, formulario.hbs y partials/tarjeta.hbs
public/css/          Estilos, transiciones y animaciones
public/js/           JavaScript del navegador (tablero.js y validaciones.js)
```

## Rutas principales

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/celulares` | Listado (tablero Disponibles / Vendidos) |
| GET | `/celulares/nuevo` | Formulario para agregar |
| POST | `/celulares/nuevo` | Guarda el nuevo celular |
| GET | `/celulares/editar/:id` | Formulario con los datos cargados |
| POST | `/celulares/editar/:id` | Guarda los cambios |
| POST | `/celulares/eliminar/:id` | Elimina el celular (tras la confirmación en pantalla) |
| POST | `/celulares/estado/:id` | Cambia el estado a disponible o vendido; lo usa el drag and drop |

La ruta `/` redirige a `/celulares`.

## Drag and drop

El listado tiene dos zonas: **Disponibles** y **Vendidos**. Cuando se vende un celular, se arrastra su tarjeta a la zona "Vendidos". También se puede regresar de "Vendidos" a "Disponibles".

- `dragstart`: guarda el id de la tarjeta con `dataTransfer.setData`; la tarjeta se ve semitransparente.
- `dragover`: llama a `preventDefault()` para permitir soltar y resalta la zona con una transición de color.
- `dragleave`: quita el resaltado.
- `drop`: mueve la tarjeta en el DOM, actualiza los contadores y envía un formulario oculto a `POST /celulares/estado/:id`. El servidor hace el `UPDATE` en la base de datos, así que el cambio se conserva al recargar la página.

## Validaciones y efectos

- **Validaciones:** `public/js/validaciones.js` revisa el formulario antes de enviarlo (marca y modelo con mínimo 2 caracteres, color obligatorio, almacenamiento y precio mayores a 0) y muestra el error debajo de cada campo. `routes/celulares.js` repite las mismas comprobaciones en el servidor.
- **Mensajes:** después de cada operación aparece un mensaje de éxito o error que se puede cerrar.
- **Eliminar:** el botón muestra primero una confirmación dentro de la tarjeta ("¿Eliminar este celular?"); el borrado ocurre solo con "Sí, eliminar".
- **Animaciones y transiciones (CSS):** las tarjetas aparecen con animación, el campo con error tiembla, el mensaje entra y sale deslizándose, y las zonas y botones cambian de color con transición.
