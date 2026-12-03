
<script setup>
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';

const airingToday = ref([]);
const cargando = ref(true);
const error = ref('');

const getAiringTodayShows = async () => {
  cargando.value = true;
  error.value = '';

  try {
    const respuesta = await fetch(
      'http://127.0.0.1:3001/api/tv'
    );

    if (!respuesta.ok) {
      throw new Error('No se pudieron obtener las series');
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos.results)) {
      throw new Error('Respuesta inesperada del servidor');
    }

    airingToday.value = datos.results.map((tv) => ({
      id: tv.id,
      name: tv.name,
      overview: tv.overview,
      poster_path: tv.poster_path
    }));

  } catch (e) {
    console.error('Error al consultar las series:', e);
    error.value = 'No fue posible cargar las series.';
    airingToday.value = [];

  } finally {
    cargando.value = false;
  }
};

onMounted(getAiringTodayShows);
</script>


<template>
  <section class="series-page">
    <div class="section-heading">
      <span class="eyebrow">CATÁLOGO DE SERIES</span>
      <h1>Series de televisión</h1>
      <p>
        Explora series que se transmiten hoy y descubre sus historias,
        calificaciones y reparto.
      </p>
    </div>

    <div v-if="cargando" class="status">Cargando series...</div>

    <div v-else-if="error" class="status">
      <p>{{ error }}</p>
      <button class="retry-button" @click="getAiringTodayShows">
        Reintentar
      </button>
    </div>

    <div v-else-if="airingToday.length === 0" class="status">
      No hay series disponibles.
    </div>

    <div v-else class="series-grid">
      <article v-for="tv in airingToday" :key="tv.id" class="series-card">
        <RouterLink
          :to="{ name: 'tv-details', params: { id: tv.id } }"
          class="poster-link"
        >
          <img
            v-if="tv.poster_path"
            :src="`https://image.tmdb.org/t/p/w342${tv.poster_path}`"
            :alt="`Póster de ${tv.name}`"
            class="series-poster"
            loading="lazy"
          />

          <div v-else class="poster-empty">📺</div>
        </RouterLink>

        <div class="series-info">
          <h2>{{ tv.name }}</h2>

          <p>
            {{ tv.overview || "Sin descripción disponible." }}
          </p>

          <RouterLink
            :to="{ name: 'tv-details', params: { id: tv.id } }"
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

.series-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.series-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.series-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.12);
}

.poster-link {
  display: block;
}

.series-poster {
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

.series-info {
  padding: 18px;
}

.series-info h2 {
  font-size: 18px;
  font-weight: 700;
  color: #172554;
  margin-bottom: 12px;
}

.series-info p {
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
  .series-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 540px) {
  .series-grid {
    grid-template-columns: 1fr;
  }
}

.retry-button {
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 11px 20px;
  cursor: pointer;
}

.retry-button:hover {
  background: #1d4ed8;
}
</style>
