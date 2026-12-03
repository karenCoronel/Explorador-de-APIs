
<script setup>
import { ref, computed, onMounted } from 'vue';

const posts = ref([]);
const cargando = ref(false);
const error = ref('');
const pagina = ref(1);

const porPagina = 10;

// Calcular el total de páginas
const totalPaginas = computed(() =>
  Math.ceil(posts.value.length / porPagina)
);

// Mostrar solo las publicaciones de la página actual
const publicacionesVisibles = computed(() => {
  const inicio = (pagina.value - 1) * porPagina;
  return posts.value.slice(inicio, inicio + porPagina);
});

// Consultar publicaciones
const cargarPublicaciones = async () => {
  cargando.value = true;
  error.value = '';

  try {
    const respuesta = await fetch(
      'https://jsonplaceholder.typicode.com/posts'
    );

    if (!respuesta.ok) {
      throw new Error('No se pudieron obtener las publicaciones');
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos)) {
      throw new Error('Formato de respuesta inesperado');
    }

    posts.value = datos;
    pagina.value = 1;

  } catch (e) {
    posts.value = [];
    error.value = 'No fue posible cargar las publicaciones.';
    console.error(e);

  } finally {
    cargando.value = false;
  }
};

// Cambiar de página
const siguiente = () => {
  if (pagina.value < totalPaginas.value) {
    pagina.value++;
  }
};

const anterior = () => {
  if (pagina.value > 1) {
    pagina.value--;
  }
};

onMounted(cargarPublicaciones);
</script>

<template>
  <section class="posts-page">

    <div class="section-heading">
      <span class="eyebrow">API DE PUBLICACIONES</span>
      <h1>Explorar publicaciones</h1>
      <p>
        Consulta publicaciones obtenidas desde una API REST
        y navega entre los resultados.
      </p>
    </div>

    <div v-if="cargando" class="status">
      Cargando publicaciones...
    </div>

    <div v-else-if="error" class="status">
      <p>{{ error }}</p>
      <button class="retry-button" @click="cargarPublicaciones">
        Reintentar
      </button>
    </div>

    <div v-else-if="posts.length === 0" class="status">
      No hay publicaciones disponibles.
    </div>

    <template v-else>
      <div class="posts-grid">
        <article
          v-for="post in publicacionesVisibles"
          :key="post.id"
          class="post-card"
        >
          <span class="post-number">
            Publicación #{{ post.id }}
          </span>

          <h2>{{ post.title }}</h2>

          <p>{{ post.body }}</p>
        </article>
      </div>

      <div class="pagination">
        <button
          @click="anterior"
          :disabled="pagina === 1"
          class="page-button"
        >
          ← Anterior
        </button>

        <span class="page-info">
          Página {{ pagina }} de {{ totalPaginas }}
        </span>

        <button
          @click="siguiente"
          :disabled="pagina === totalPaginas"
          class="page-button"
        >
          Siguiente →
        </button>
      </div>
    </template>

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

.posts-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.post-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 26px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.post-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.08);
}

.post-number {
  display: inline-block;
  background: #eff6ff;
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  padding: 7px 12px;
  border-radius: 20px;
  margin-bottom: 16px;
}

.post-card h2 {
  color: #172554;
  font-size: 19px;
  font-weight: 700;
  margin-bottom: 14px;
  text-transform: capitalize;
}

.post-card p {
  color: #64748b;
  line-height: 1.7;
  margin-bottom: 0;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 35px;
  flex-wrap: wrap;
}

.page-button,
.retry-button {
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 11px 20px;
  cursor: pointer;
}

.page-button:hover:not(:disabled),
.retry-button:hover {
  background: #1d4ed8;
}

.page-button:disabled {
  background: #cbd5e1;
  cursor: not-allowed;
}

.page-info {
  color: #172554;
  font-weight: 600;
}

.status {
  padding: 50px 20px;
  text-align: center;
  color: #64748b;
}

@media (max-width: 768px) {
  .posts-grid {
    grid-template-columns: 1fr;
  }

  .post-card {
    padding: 20px;
  }
}
</style>
