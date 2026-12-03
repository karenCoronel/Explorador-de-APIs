
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({
    path: path.join(__dirname, '.env')
});

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Permitir solicitudes desde Vue en desarrollo
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173'
    ]
}));

app.use(express.json());

// Comprobar que el backend funciona
app.get('/api/health', (req, res) => {
    res.json({
        mensaje: 'Backend de Explorador de APIs funcionando correctamente'
    });
});

/* Consultar películas en cartelera desde TMDB */
app.get('/api/movies', async (req, res) => {
    const apiKey = process.env.TMDB_API_KEY;

    if (!apiKey) {
        return res.status(503).json({
            error: 'La clave de TMDB no está configurada'
        });
    }

    try {
        const url = new URL(
            'https://api.themoviedb.org/3/movie/now_playing'
        );

        url.searchParams.set('api_key', apiKey);

        const respuesta = await fetch(url, {
            signal: AbortSignal.timeout(15000)
        });

        if (!respuesta.ok) {
            console.error('Error de TMDB:', respuesta.status);

            return res.status(502).json({
                error: 'No se pudieron obtener las películas'
            });
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos.results)) {
            return res.status(502).json({
                error: 'Respuesta inesperada de TMDB'
            });
        }

        res.json(datos);

    } catch (error) {
        console.error('Error de conexión:', error.message);

        res.status(502).json({
            error: 'No fue posible conectar con TMDB'
        });
    }
});

/* Consultar series de televisión desde TMDB */
app.get('/api/tv', async (req, res) => {
    const apiKey = process.env.TMDB_API_KEY;

    if (!apiKey) {
        return res.status(503).json({
            error: 'La clave de TMDB no está configurada'
        });
    }

    try {
        const url = new URL(
            'https://api.themoviedb.org/3/tv/airing_today'
        );

        url.searchParams.set('api_key', apiKey);

        const respuesta = await fetch(url, {
            signal: AbortSignal.timeout(15000)
        });

        if (!respuesta.ok) {
            console.error('Error de TMDB:', respuesta.status);

            return res.status(502).json({
                error: 'No se pudieron obtener las series'
            });
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos.results)) {
            return res.status(502).json({
                error: 'Respuesta inesperada de TMDB'
            });
        }

        res.json(datos);

    } catch (error) {
        console.error('Error de conexión:', error.message);

        res.status(502).json({
            error: 'No fue posible conectar con TMDB'
        });
    }
});

/* Consultar detalles y reparto de una película */
async function consultarPelicula(req, res, incluirReparto = false) {
    const id = req.params.id;
    const apiKey = process.env.TMDB_API_KEY;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            error: 'Identificador de película no válido'
        });
    }

    if (!apiKey) {
        return res.status(503).json({
            error: 'La clave de TMDB no está configurada'
        });
    }

    try {
        const endpoint = incluirReparto
            ? `https://api.themoviedb.org/3/movie/${id}/credits`
            : `https://api.themoviedb.org/3/movie/${id}`;

        const url = new URL(endpoint);
        url.searchParams.set('api_key', apiKey);

        const respuesta = await fetch(url, {
            signal: AbortSignal.timeout(15000)
        });

        if (!respuesta.ok) {
            return res.status(respuesta.status === 404 ? 404 : 502)
                .json({
                    error: 'No se pudo consultar la película'
                });
        }

        const datos = await respuesta.json();
        res.json(datos);

    } catch (error) {
        console.error('Error al consultar TMDB:', error.message);

        res.status(502).json({
            error: 'Error de conexión con TMDB'
        });
    }
}

// Detalles de una película
app.get('/api/movies/:id', (req, res) => {
    consultarPelicula(req, res);
});

// Reparto de una película
app.get('/api/movies/:id/credits', (req, res) => {
    consultarPelicula(req, res, true);
});

/* Consultar detalles y reparto de una serie */
async function consultarSerie(req, res, incluirReparto = false) {
    const id = req.params.id;
    const apiKey = process.env.TMDB_API_KEY;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            error: 'Identificador de serie no válido'
        });
    }

    if (!apiKey) {
        return res.status(503).json({
            error: 'La clave de TMDB no está configurada'
        });
    }

    try {
        const endpoint = incluirReparto
            ? `https://api.themoviedb.org/3/tv/${id}/credits`
            : `https://api.themoviedb.org/3/tv/${id}`;

        const url = new URL(endpoint);
        url.searchParams.set('api_key', apiKey);

        const respuesta = await fetch(url, {
            signal: AbortSignal.timeout(15000)
        });

        if (!respuesta.ok) {
            return res.status(
                respuesta.status === 404 ? 404 : 502
            ).json({
                error: 'No se pudo consultar la serie'
            });
        }

        const datos = await respuesta.json();
        res.json(datos);

    } catch (error) {
        console.error(
            'Error al consultar la serie:',
            error.message
        );

        res.status(502).json({
            error: 'Error de conexión con TMDB'
        });
    }
}

// Detalles de una serie
app.get('/api/tv/:id', (req, res) => {
    consultarSerie(req, res);
});

// Reparto de una serie
app.get('/api/tv/:id/credits', (req, res) => {
    consultarSerie(req, res, true);
});

// Iniciar servidor
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});
