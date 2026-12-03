<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";

const nowplaying = ref([]);
const cargando = ref(true);
const error = ref("");

const getNowplayingMovies = async () => {
  cargando.value = true;
  error.value = "";

  try {
    // Consultar nuestro backend, sin enviar la clave TMDB
    const respuesta = await fetch("http://127.0.0.1:3001/api/movies");

    if (!respuesta.ok) {
      throw new Error("No se pudieron obtener las películas");
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos.results)) {
      throw new Error("Respuesta inesperada del servidor");
    }

    nowplaying.value = datos.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      overview: movie.overview,
      poster_path: movie.poster_path,
    }));
  } catch (e) {
    console.error("Error al consultar películas:", e);
    error.value = "No fue posible cargar las películas.";
    nowplaying.value = [];
  } finally {
    cargando.value = false;
  }
};

onMounted(getNowplayingMovies);
</script>

<template>
  <section class="movies-page">
    <div class="section-heading">
      <span class="eyebrow">CATÁLOGO DE PELÍCULAS</span>
      <h1>Películas en cartelera</h1>
      <p>
        Descubre películas, consulta sus sinopsis y conoce a los actores
        principales.
      </p>
    </div>

    <div v-if="cargando" class="status">Cargando películas...</div>

    <div v-else-if="error" class="status">
      <p>{{ error }}</p>
      <button class="details-button" @click="getNowplayingMovies">
        Reintentar
      </button>
    </div>

    <div v-else-if="nowplaying.length === 0" class="status">
      No hay películas disponibles.
    </div>

    <div v-else class="movies-grid">
      <article v-for="movie in nowplaying" :key="movie.id" class="movie-card">
        <RouterLink
          :to="{ name: 'movie-details', params: { id: movie.id } }"
          class="poster-link"
        >
          <img
            v-if="movie.poster_path"
            :src="`https://image.tmdb.org/t/p/w342${movie.poster_path}`"
            :alt="`Póster de ${movie.title}`"
            class="movie-poster"
            loading="lazy"
          />

          <div v-else class="poster-empty">🎬</div>
        </RouterLink>

        <div class="movie-info">
          <h2>{{ movie.title }}</h2>

          <p>
            {{ movie.overview || "Sin sinopsis disponible." }}
          </p>

          <RouterLink
            :to="{ name: 'movie-details', params: { id: movie.id } }"
            class="details-button"
          >
            Ver detalles
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.section-heading {
  margin-bottom: 30px;
}

.eyebrow {
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.section-heading h1 {
  color: #172554;
  font-weight: 700;
  margin: 12px 0;
}

.section-heading p {
  color: #64748b;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.movie-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.movie-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.12);
}

.poster-link {
  display: block;
}

.movie-poster {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  display: block;
}

.poster-empty {
  aspect-ratio: 2 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dbeafe;
  font-size: 45px;
}

.movie-info {
  padding: 18px;
}

.movie-info h2 {
  font-size: 18px;
  font-weight: 700;
  color: #172554;
  margin-bottom: 12px;
}

.movie-info p {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 67px;
}

.details-button {
  display: block;
  margin-top: 18px;
  padding: 10px;
  background: #2563eb;
  color: white;
  border-radius: 8px;
  text-align: center;
  text-decoration: none;
  font-weight: 600;
}

.details-button:hover {
  background: #1d4ed8;
}

.status {
  padding: 40px;
  text-align: center;
  color: #64748b;
}

@media (max-width: 900px) {
  .movies-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 540px) {
  .movies-grid {
    grid-template-columns: 1fr;
  }
}
</style>
