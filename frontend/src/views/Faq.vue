<template>
  <div class="faq-page">
    <section class="page-hero">
      <div class="container">
        <h1>FAQ</h1>
        <p>Часто задаваемые вопросы</p>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 800px;">
        <div class="faq-list">
          <div class="faq-item" v-for="item in faqs" :key="item.id">
            <button
              class="faq-question"
              @click="toggleFaq(item.id)"
              :class="{ active: activeFaq === item.id }"
            >
              {{ item.question }}
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>
            </button>
            <div class="faq-answer" v-show="activeFaq === item.id">
              <p>{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeFaq = ref(null)

const toggleFaq = (id) => {
  activeFaq.value = activeFaq.value === id ? null : id
}

const faqs = [
  {
    id: 1,
    question: 'Сколько времени занимает разработка сайта?',
    answer: 'Срок разработки зависит от сложности проекта. Простой лендинг можно создать за 1-2 недели, корпоративный сайт - за 1-2 месяца, а сложный интернет-магазин или веб-приложение может занять от 2 до 6 месяцев.'
  },
  {
    id: 2,
    question: 'Какие технологии вы используете?',
    answer: 'Мы работаем с современным стеком технологий: Vue.js, React, Node.js, Express, MongoDB, MySQL, Docker и другими. Выбор конкретных технологий зависит от задач проекта.'
  },
  {
    id: 3,
    question: 'Предоставляете ли вы техническую поддержку?',
    answer: 'Да, мы предоставляем техническую поддержку и обслуживание после запуска проекта. Предлагаем различные пакеты поддержки в зависимости от ваших потребностей.'
  },
  {
    id: 4,
    question: 'Как формируется стоимость проекта?',
    answer: 'Стоимость рассчитывается индивидуально и зависит от сложности проекта, используемых технологий, дизайна и дополнительных функций. Свяжитесь с нами для бесплатной консультации и расчета стоимости.'
  },
  {
    id: 5,
    question: 'Занимаетесь ли вы SEO-продвижением?',
    answer: 'Да, мы предоставляем услуги комплексного SEO-продвижения, включая техническую оптимизацию, контент-маркетинг и link-building.'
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

.faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.faq-item {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.faq-question {
  width: 100%;
  padding: var(--spacing-lg);
  background: none;
  border: none;
  text-align: left;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all var(--transition-base);
}

.faq-question:hover {
  background-color: var(--color-secondary-light);
}

.faq-question svg {
  flex-shrink: 0;
  transition: transform var(--transition-base);
}

.faq-question.active svg {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 var(--spacing-lg) var(--spacing-lg);
}

.faq-answer p {
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0;
}
</style>
