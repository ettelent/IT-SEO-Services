<template>
  <div class="projects-page">
    <section class="page-hero">
      <div class="container">
        <h1>Наши проекты</h1>
        <p>Портфолио успешных решений для бизнеса</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid grid-cols-3">
          <div class="card" v-for="project in projects" :key="project.id">
            <div class="project-image">
              <div class="image-placeholder">{{ project.id }}</div>
            </div>
            <h3 class="card-title">{{ project.title }}</h3>
            <p class="card-text">{{ project.description }}</p>
            <router-link :to="`/projects/${project.id}`" class="btn btn-outline">
              Подробнее
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const projects = [
  {
    id: 1,
    title: 'Интернет-магазин электроники',
    description: 'Разработка полнофункционального интернет-магазина с системой управления товарами'
  },
  {
    id: 2,
    title: 'Корпоративный сайт',
    description: 'Современный корпоративный сайт с адаптивным дизайном'
  },
  {
    id: 3,
    title: 'SaaS платформа',
    description: 'Облачное решение для управления проектами'
  }
]
</script>

<style scoped>
.page-hero {
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
  color: white;
  padding: var(--spacing-3xl) 0;
  text-align: center;
}

.page-hero h1 {
  color: white;
  margin-bottom: var(--spacing-md);
}

.page-hero p {
  color: var(--color-secondary-light);
  font-size: var(--font-size-lg);
}

.project-image {
  margin-bottom: var(--spacing-lg);
}

.image-placeholder {
  width: 100%;
  height: 200px;
  background-color: var(--color-secondary-light);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-4xl);
  color: var(--color-primary-light);
  font-weight: var(--font-weight-bold);
}
</style>
