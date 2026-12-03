# Explorador de APIs

Aplicación web desarrollada con **Vue 3 y Vite**, que permite consultar información de películas, series de televisión y publicaciones mediante servicios web.

El proyecto cuenta con una interfaz adaptable a diferentes dispositivos y un backend desarrollado con **Node.js y Express** para realizar consultas a The Movie Database (TMDB) sin exponer la clave API en el frontend.

## Funcionalidades

- Página principal con navegación entre secciones.
- Catálogo de películas en cartelera.
- Consulta de sinopsis, calificaciones, géneros y reparto de películas.
- Catálogo de series de televisión.
- Consulta de información detallada y reparto de series.
- Listado de publicaciones obtenidas desde JSONPlaceholder.
- Paginación para navegar entre publicaciones.
- Indicadores de carga y mensajes de error en las consultas.
- Diseño responsivo.

## Tecnologías utilizadas

**Frontend**
- Vue 3
- Vite
- Vue Router
- JavaScript
- HTML y CSS
- Bootstrap 5

**Backend**
- Node.js
- Express
- CORS
- Dotenv

**APIs utilizadas**
- The Movie Database (TMDB): información de películas y series.
- JSONPlaceholder: publicaciones de ejemplo.

## Capturas de pantalla

### Página principal

![Página principal](docs/Inicio.png)

### Catálogo de películas

![Catálogo de películas](docs/Peliculas.png)

### Catálogo de series

![Catálogo de series](docs/Series.png)

## Instalación y ejecución

**Requisitos:** tener instalados Node.js y npm, y contar con una clave API válida de TMDB.

### 1. Instalar las dependencias del frontend

Desde la carpeta principal del proyecto, ejecutar:

`npm install`

### 2. Configurar el backend

Ingresar a la carpeta del backend:

`cd backend`

Instalar sus dependencias:

`npm install`

Crear un archivo `.env` tomando como referencia `.env.example` e introducir los valores correspondientes:

- `TMDB_API_KEY`: clave personal de TMDB.
- `PORT`: utilizar `3001`.

El archivo `.env` contiene información privada y no debe subirse a GitHub.

### 3. Iniciar el backend

Desde la carpeta `backend`, ejecutar:

`node server.js`

El servidor se ejecutará localmente en el puerto `3001`.

### 4. Iniciar el frontend

Abrir otra terminal en la carpeta principal del proyecto y ejecutar:

`npm run dev`

Acceder desde el navegador a:

`http://localhost:5173/`

**Importante:** el frontend y el backend deben permanecer en ejecución para utilizar las secciones de películas y series.

## Compilación de producción

Para generar los archivos optimizados del frontend, ejecutar:

`npm run build`

El resultado se almacena en la carpeta `dist`.

## Consideraciones

La aplicación está configurada para desarrollo local. Para desplegarla públicamente es necesario alojar el backend y configurar las direcciones de conexión correspondientes.

Las imágenes y los datos de películas y series proceden de TMDB. Las publicaciones de ejemplo proceden de JSONPlaceholder.

## Autoría

Proyecto académico desarrollado como parte de la formación en Informática.

GitHub: [karenCoronel](https://github.com/karenCoronel)