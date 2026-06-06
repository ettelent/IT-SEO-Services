<template>
  <div class="project-detail">
    <section class="page-hero">
      <div class="container">
        <h1>Проект #{{ $route.params.id }}</h1>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <router-link to="/projects" class="back-link">
          ← Вернуться к проектам
        </router-link>
        <p class="text-center text-secondary">Детальная страница проекта в разработке...</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-hero {
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
  color: white;
  padding: var(--spacing-3xl) 0;
  text-align: center;
}

.page-hero h1 {
  color: white;
}

.back-link {
  display: inline-block;
  margin-bottom: var(--spacing-xl);
  color: var(--color-accent);
  font-weight: var(--font-weight-medium);
}
</style>
