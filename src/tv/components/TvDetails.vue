
<script setup>
import { ref, onMounted } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const route = useRoute();

const tv = ref({});
const cast = ref([]);
const cargando = ref(true);
const error = ref('');

// Obtener detalles y reparto desde nuestro backend
const getDetailsTvById = async () => {
  cargando.value = true;
  error.value = '';

  try {
    const id = route.params.id;

    const [tvResp, creditsResp] = await Promise.all([
      fetch(`http://127.0.0.1:3001/api/tv/${id}`),
      fetch(`http://127.0.0.1:3001/api/tv/${id}/credits`)
    ]);

    if (!tvResp.ok || !creditsResp.ok) {
      throw new Error('No se pudo consultar la serie');
    }

    const tvData = await tvResp.json();
    const creditsData = await creditsResp.json();

    tv.value = tvData;

    cast.value = Array.isArray(creditsData.cast)
      ? creditsData.cast.slice(0, 10)
      : [];

  } catch (e) {
    console.error('Error al consultar la serie:', e);

    tv.value = {};
    cast.value = [];
    error.value = 'No fue posible cargar los detalles de la serie.';

  } finally {
    cargando.value = false;
  }
};

onMounted(getDetailsTvById);
</script>


<template>
  <section class="details-page">

    <RouterLink to="/tv" class="back-link">
      ← Volver a series
    </RouterLink>

    <div v-if="!tv.id" class="status">
      Cargando información de la serie...
    </div>

    <template v-else>
      <div class="page-heading">
        <span class="eyebrow">DETALLES DE LA SERIE</span>
        <h1>{{ tv.name }}</h1>
      </div>

      <div class="details-card">

        <div class="poster-column">
          <img
            v-if="tv.poster_path"
            :src="`https://image.tmdb.org/t/p/w500${tv.poster_path}`"
            :alt="`Póster de ${tv.name}`"
            class="poster"
          />

          <div v-else class="poster-empty">
            📺
          </div>
        </div>

        <div class="info-column">

          <div class="rating">
            ⭐ {{ Number(tv.vote_average || 0).toFixed(1) }} / 10
          </div>

          <h2>Sinopsis</h2>
          <p class="description">
            {{ tv.overview || 'No hay sinopsis disponible.' }}
          </p>

          <div class="metadata">
            <div>
              <strong>Géneros</strong>
              <p>
                {{ tv.genres?.map(g => g.name).join(', ') || 'No disponibles' }}
              </p>
            </div>

            <div>
              <strong>Primera emisión</strong>
              <p>{{ tv.first_air_date || 'No disponible' }}</p>
            </div>
          </div>

          <div class="cast-section">
            <h2>Reparto principal</h2>

            <ul v-if="cast.length" class="cast-list">
              <li v-for="actor in cast" :key="actor.id">
                <strong>{{ actor.name }}</strong>
                <span>
                  {{ actor.character || 'Personaje no disponible' }}
                </span>
              </li>
            </ul>

            <p v-else class="no-cast">
              No hay información del reparto disponible.
            </p>
          </div>

        </div>
      </div>
    </template>
  </section>
</template>



<style scoped>
.details-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 10px 0 40px;
}

.back-link {
  display: inline-block;
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
  margin-bottom: 25px;
}

.back-link:hover {
  text-decoration: underline;
}

.page-heading {
  margin-bottom: 26px;
}

.eyebrow {
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.page-heading h1 {
  font-size: clamp(26px, 4vw, 36px);
  font-weight: 700;
  color: #172554;
  margin-top: 10px;
}

.details-card {
  display: grid;
  grid-template-columns: minmax(0, 330px) minmax(0, 1fr);
  gap: 35px;
  background: white;
  padding: 30px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
}

.poster {
  width: 100%;
  border-radius: 12px;
  display: block;
}

.poster-empty {
  min-height: 350px;
  display: grid;
  place-items: center;
  background: #dbeafe;
  border-radius: 12px;
  font-size: 65px;
}

.rating {
  display: inline-block;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
  padding: 10px 16px;
  border-radius: 9px;
  margin-bottom: 22px;
}

.info-column h2 {
  font-size: 21px;
  color: #172554;
  font-weight: 700;
  margin-bottom: 12px;
}

.description {
  color: #475569;
  line-height: 1.8;
  margin-bottom: 25px;
}

.metadata {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 20px 0;
  margin-bottom: 25px;
}

.metadata strong {
  color: #172554;
}

.metadata p {
  color: #64748b;
  margin: 8px 0 0;
}

.cast-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.cast-list li {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  border-bottom: 1px solid #f1f5f9;
  padding: 11px 0;
}

.cast-list span,
.no-cast {
  color: #64748b;
}

.status {
  text-align: center;
  padding: 50px 0;
  color: #64748b;
}

@media (max-width: 768px) {
  .details-card {
    grid-template-columns: 1fr;
    padding: 20px;
  }

  .poster-column {
    max-width: 320px;
    margin: auto;
  }

  .metadata {
    grid-template-columns: 1fr;
  }

  .cast-list li {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
