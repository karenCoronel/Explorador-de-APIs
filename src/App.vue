
<script setup>
import { RouterView, RouterLink } from 'vue-router';
</script>

<template>
  <div class="app-shell">
    <header class="navbar-app">
      <div class="navbar-content">
        <RouterLink to="/" class="brand">
          Explorador de APIs
        </RouterLink>

        <nav class="nav-links">
          <RouterLink to="/" class="nav-item">
            Inicio
          </RouterLink>

          <RouterLink to="/movie" class="nav-item">
            Películas
          </RouterLink>

          <RouterLink to="/tv" class="nav-item">
            Series
          </RouterLink>

          <RouterLink to="/post" class="nav-item">
            Publicaciones
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  background-color: #f5f7fb;
}

.navbar-app {
  background-color: #172554;
  padding: 18px 24px;
}

.navbar-content {
  max-width: 1200px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.brand {
  color: white;
  font-size: 24px;
  font-weight: bold;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.nav-item {
  color: #dbeafe;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 8px;
}

.nav-item:hover,
.nav-item.router-link-exact-active {
  background-color: #2563eb;
  color: white;
}

.main-content {
  max-width: 1200px;
  margin: auto;
  padding: 30px 20px;
}
</style>
