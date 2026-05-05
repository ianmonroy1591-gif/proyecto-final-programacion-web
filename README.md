# Agenda de Partidos Mundial 2026

Proyecto final sencillo para la materia de Programacion Web. El sitio permite administrar partidos del Mundial 2026 usando un CRUD completo conectado a una base de datos SQLite.

## Funciones

- Pagina de inicio con informacion del proyecto.
- Listado dinamico de partidos.
- Formulario para crear partidos.
- Edicion de partidos existentes.
- Vista de detalle.
- Eliminacion de registros.
- Busqueda por equipo, sede o fase.
- Validacion de formulario con JavaScript.

## Tecnologias utilizadas

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Node.js
- Express
- SQLite

## Instrucciones de ejecucion

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar el servidor:

```bash
npm start
```

3. Abrir el navegador en:

```text
http://localhost:3000
```

Si el puerto 3000 esta ocupado, se puede iniciar en otro puerto:

```bash
PORT=3001 npm start
```

Y abrir:

```text
http://localhost:3001
```

La base de datos se crea automaticamente en la carpeta `db/mundial2026.db`.

## Estructura principal

```text
server.js              Backend y rutas API
database.js            Conexion y creacion de SQLite
public/index.html      Pagina de inicio
public/listado.html    Tabla dinamica de partidos
public/formulario.html Formulario para crear y editar
public/detalle.html    Detalle de un partido
public/js/             Archivos JavaScript
public/css/            Estilos personalizados
db/mundial2026.db      Base de datos SQLite generada
```
