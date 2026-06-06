<template>
  <div class="blog-page">
    <section class="page-hero">
      <div class="container">
        <h1>Блог</h1>
        <p>Статьи и новости о IT и SEO</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid grid-cols-2">
          <article class="card blog-card" v-for="post in posts" :key="post.id">
            <div class="blog-meta">
              <span class="blog-date">{{ post.date }}</span>
              <span class="blog-category">{{ post.category }}</span>
            </div>
            <h3 class="card-title">{{ post.title }}</h3>
            <p class="card-text">{{ post.excerpt }}</p>
            <router-link :to="`/blog/${post.slug}`" class="btn btn-outline">
              Читать далее
            </router-link>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const posts = [
  {
    id: 1,
    slug: 'seo-trends-2026',
    title: 'SEO тренды 2026 года',
    excerpt: 'Актуальные тренды поисковой оптимизации в новом году',
    date: '15 февраля 2026',
    category: 'SEO'
  },
  {
    id: 2,
    slug: 'vuejs-best-practices',
    title: 'Best Practices Vue.js разработки',
    excerpt: 'Лучшие практики для создания масштабируемых приложений',
    date: '10 февраля 2026',
    category: 'Разработка'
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

.blog-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.blog-meta {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  font-size: var(--font-size-sm);
}

.blog-date {
  color: var(--color-text-light);
}

.blog-category {
  color: var(--color-accent);
  font-weight: var(--font-weight-medium);
}
</style>
