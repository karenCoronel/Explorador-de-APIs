
<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="home-page">

    <section class="hero">
      <span class="tag">PROYECTO WEB · VUE 3</span>

      <h1>Explorador de APIs</h1>

      <p>
        Explora películas, descubre series de televisión
        y consulta publicaciones mediante servicios web.
      </p>

      <RouterLink to="/movie" class="hero-button">
        Explorar películas
      </RouterLink>
    </section>

    <section class="explore-section">
      <div class="section-heading">
        <h2>¿Qué deseas explorar?</h2>
        <p>
          Selecciona una categoría para consultar
          información de diferentes APIs.
        </p>
      </div>

      <div class="cards">

        <article class="category-card">
          <div class="category-icon">🎬</div>
          <h3>Películas</h3>
          <p>
            Descubre películas en cartelera,
            sinopsis, calificaciones y actores.
          </p>
          <RouterLink to="/movie" class="card-link">
            Ver películas →
          </RouterLink>
        </article>

        <article class="category-card">
          <div class="category-icon">📺</div>
          <h3>Series de televisión</h3>
          <p>
            Consulta series, fechas de emisión,
            información y detalles del reparto.
          </p>
          <RouterLink to="/tv" class="card-link">
            Ver series →
          </RouterLink>
        </article>

        <article class="category-card">
          <div class="category-icon">📝</div>
          <h3>Publicaciones</h3>
          <p>
            Explora publicaciones obtenidas
            mediante una API REST de ejemplo.
          </p>
          <RouterLink to="/post" class="card-link">
            Ver publicaciones →
          </RouterLink>
        </article>

      </div>
    </section>

  </div>
</template>

<style scoped>
.home-page {
  width: 100%;
}

.hero {
  background: linear-gradient(135deg, #172554, #2563eb);
  color: white;
  padding: 65px 40px;
  border-radius: 18px;
  text-align: center;
}

.tag {
  display: inline-block;
  background: rgba(255, 255, 255, 0.15);
  padding: 8px 14px;
  border-radius: 30px;
  font-size: 12px;
  letter-spacing: 1px;
  margin-bottom: 20px;
}

.hero h1 {
  font-size: clamp(30px, 5vw, 46px);
  font-weight: 700;
  margin-bottom: 16px;
}

.hero p {
  font-size: 17px;
  max-width: 650px;
  margin: 0 auto 30px;
  line-height: 1.7;
  color: #dbeafe;
}

.hero-button {
  display: inline-block;
  background: white;
  color: #172554;
  padding: 12px 24px;
  text-decoration: none;
  border-radius: 9px;
  font-weight: 600;
}

.hero-button:hover {
  background: #dbeafe;
}

.explore-section {
  padding: 45px 0;
}

.section-heading {
  margin-bottom: 28px;
}

.section-heading h2 {
  font-size: 28px;
  font-weight: 700;
  color: #172554;
}

.section-heading p {
  color: #64748b;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.category-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 15px;
  padding: 28px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s, box-shadow 0.2s;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.08);
}

.category-icon {
  font-size: 35px;
  margin-bottom: 18px;
}

.category-card h3 {
  font-size: 21px;
  font-weight: 700;
  color: #172554;
  margin-bottom: 12px;
}

.category-card p {
  color: #64748b;
  line-height: 1.7;
  min-height: 90px;
}

.card-link {
  display: inline-block;
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
  margin-top: 10px;
}

.card-link:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .hero {
    padding: 45px 22px;
  }

  .cards {
    grid-template-columns: 1fr;
  }

  .category-card p {
    min-height: auto;
  }
}
</style>
