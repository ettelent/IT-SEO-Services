<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text scroll-animate fade-left">
            <h1 class="hero-title">
              Создаем <span class="accent">успешные</span> IT-проекты
            </h1>
            <p class="hero-description">
              Профессиональная разработка веб-сайтов, SEO-продвижение и digital-маркетинг
              для роста вашего бизнеса в интернете
            </p>
            <div class="hero-buttons">
              <a href="#contact" class="btn btn-accent btn-lg">Начать проект</a>
              <router-link to="/projects" class="btn btn-outline btn-lg">Наши работы</router-link>
            </div>
            <div class="hero-stats">
              <div class="stat">
                <div class="stat-number">120+</div>
                <div class="stat-label">Проектов</div>
              </div>
              <div class="stat">
                <div class="stat-number">98%</div>
                <div class="stat-label">Довольных клиентов</div>
              </div>
              <div class="stat">
                <div class="stat-number">5+</div>
                <div class="stat-label">Лет опыта</div>
              </div>
            </div>
          </div>
          <div class="hero-image scroll-animate fade-right">
            <div class="hero-illustration">
              <svg viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Background circles -->
                <circle cx="350" cy="100" r="80" fill="#10B981" opacity="0.1"/>
                <circle cx="150" cy="300" r="60" fill="#6B7280" opacity="0.1"/>

                <!-- Main device mockup -->
                <rect x="100" y="80" width="300" height="220" rx="12" fill="white" stroke="#E5E7EB" stroke-width="2"/>

                <!-- Browser header -->
                <rect x="100" y="80" width="300" height="35" rx="12" fill="#F3F4F6"/>
                <circle cx="120" cy="97.5" r="4" fill="#EF4444"/>
                <circle cx="135" cy="97.5" r="4" fill="#F59E0B"/>
                <circle cx="150" cy="97.5" r="4" fill="#10B981"/>

                <!-- Content blocks -->
                <rect x="120" y="135" width="120" height="60" rx="6" fill="#E5E7EB"/>
                <rect x="260" y="135" width="120" height="25" rx="4" fill="#10B981" opacity="0.2"/>
                <rect x="260" y="170" width="80" height="10" rx="2" fill="#D1D5DB"/>
                <rect x="260" y="188" width="100" height="10" rx="2" fill="#D1D5DB"/>

                <rect x="120" y="215" width="260" height="8" rx="2" fill="#E5E7EB"/>
                <rect x="120" y="235" width="220" height="8" rx="2" fill="#E5E7EB"/>
                <rect x="120" y="255" width="240" height="8" rx="2" fill="#E5E7EB"/>

                <!-- Floating elements -->
                <g transform="translate(420, 150)">
                  <rect width="60" height="60" rx="8" fill="white" stroke="#10B981" stroke-width="2"/>
                  <path d="M 20 30 L 30 40 L 50 20" stroke="#10B981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                </g>

                <g transform="translate(40, 200)">
                  <circle cx="25" cy="25" r="25" fill="white" stroke="#6B7280" stroke-width="2"/>
                  <path d="M 15 25 L 22 32 L 35 19" stroke="#6B7280" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                </g>

                <!-- Decorative dots -->
                <circle cx="450" cy="320" r="6" fill="#10B981"/>
                <circle cx="470" cy="340" r="4" fill="#6B7280"/>
                <circle cx="50" cy="120" r="5" fill="#10B981" opacity="0.6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="section services">
      <div class="container">
        <div class="section-header scroll-animate fade-up">
          <h2 class="section-title">Наши услуги</h2>
          <p class="section-subtitle">
            Полный спектр IT и digital-услуг для развития вашего бизнеса
          </p>
        </div>

        <div class="grid grid-cols-3 scroll-animate fade-up">
          <div class="card service-card stagger-item" v-for="service in services" :key="service.id">
            <div class="service-icon" v-html="service.icon"></div>
            <h3 class="card-title">{{ service.title }}</h3>
            <p class="card-text">{{ service.description }}</p>
            <a href="#" class="service-link">
              Узнать больше
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Us Section -->
    <section class="section-lg why-us">
      <div class="container">
        <div class="why-us-content">
          <div class="why-us-image scroll-animate fade-left">
            <div class="image-placeholder">
              <svg viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Background elements -->
                <circle cx="175" cy="175" r="140" fill="#F3F4F6"/>
                <circle cx="175" cy="175" r="110" fill="white" stroke="#E5E7EB" stroke-width="2"/>

                <!-- Central icon - target/goal -->
                <circle cx="175" cy="175" r="70" fill="#10B981" opacity="0.1"/>
                <circle cx="175" cy="175" r="50" stroke="#10B981" stroke-width="3" fill="none"/>
                <circle cx="175" cy="175" r="30" stroke="#10B981" stroke-width="3" fill="none"/>
                <circle cx="175" cy="175" r="15" fill="#10B981"/>

                <!-- Floating icons around -->
                <g transform="translate(90, 70)">
                  <rect width="40" height="40" rx="8" fill="white" stroke="#6B7280" stroke-width="2"/>
                  <path d="M 13 20 L 18 25 L 27 16" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                </g>

                <g transform="translate(240, 90)">
                  <circle cx="20" cy="20" r="20" fill="white" stroke="#6B7280" stroke-width="2"/>
                  <path d="M 14 20 H 26 M 20 14 V 26" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
                </g>

                <g transform="translate(80, 220)">
                  <rect width="35" height="35" rx="6" fill="white" stroke="#6B7280" stroke-width="2"/>
                  <circle cx="17.5" cy="17.5" r="6" stroke="#10B981" stroke-width="2.5" fill="none"/>
                </g>

                <g transform="translate(250, 230)">
                  <circle cx="18" cy="18" r="18" fill="white" stroke="#6B7280" stroke-width="2"/>
                  <path d="M 12 18 L 16 22 L 24 14" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                </g>

                <!-- Connection lines -->
                <path d="M 110 90 Q 140 130 145 145" stroke="#E5E7EB" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
                <path d="M 260 110 Q 230 140 205 155" stroke="#E5E7EB" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
                <path d="M 100 240 Q 130 210 145 195" stroke="#E5E7EB" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
                <path d="M 270 250 Q 230 220 205 195" stroke="#E5E7EB" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
              </svg>
            </div>
          </div>
          <div class="why-us-text scroll-animate fade-right">
            <h2 class="section-title">Почему выбирают нас</h2>
            <p class="section-subtitle">
              Мы создаем не просто сайты, а эффективные инструменты для развития вашего бизнеса
            </p>

            <div class="features">
              <div class="feature stagger-item" v-for="feature in features" :key="feature.id">
                <div class="feature-icon">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h4 class="feature-title">{{ feature.title }}</h4>
                  <p class="feature-text">{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Technologies Section -->
    <section class="section technologies">
      <div class="container">
        <div class="section-header scroll-animate fade-up">
          <h2 class="section-title">Технологии</h2>
          <p class="section-subtitle">
            Используем современный стек технологий для создания качественных решений
          </p>
        </div>

        <div class="tech-stack scroll-animate fade-up">
          <div class="tech-category stagger-item" v-for="category in techStack" :key="category.name">
            <div class="tech-category-header">
              <div class="tech-category-icon" v-html="category.icon"></div>
              <h3 class="tech-category-title">{{ category.name }}</h3>
            </div>
            <div class="tech-items">
              <span class="tech-tag" v-for="tech in category.items" :key="tech">
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-card scroll-animate scale-in">
          <h2 class="cta-title">Готовы начать свой проект?</h2>
          <p class="cta-text">
            Свяжитесь с нами и получите бесплатную консультацию по развитию вашего бизнеса в интернете
          </p>
          <a href="#contact" class="btn btn-accent btn-lg">Получить консультацию</a>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section" id="contact">
      <div class="container">
        <div class="section-header scroll-animate fade-up">
          <h2 class="section-title">Свяжитесь с нами</h2>
          <p class="section-subtitle">
            Заполните форму и мы свяжемся с вами в ближайшее время
          </p>
        </div>

        <div class="contact-wrapper">
          <form @submit.prevent="handleSubmit" class="contact-form scroll-animate fade-left">
            <div class="form-group">
              <label for="name">Ваше имя</label>
              <input
                type="text"
                id="name"
                v-model="formData.name"
                required
                placeholder="Иван Иванов"
              />
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                v-model="formData.email"
                required
                placeholder="ivan@example.com"
              />
            </div>

            <div class="form-group">
              <label for="phone">Телефон</label>
              <input
                type="tel"
                id="phone"
                v-model="formData.phone"
                placeholder="+7 (999) 123-45-67"
              />
            </div>

            <div class="form-group">
              <label for="message">Сообщение</label>
              <textarea
                id="message"
                v-model="formData.message"
                rows="5"
                required
                placeholder="Расскажите о вашем проекте..."
              ></textarea>
            </div>

            <button type="submit" class="btn btn-accent btn-lg" :disabled="isSubmitting">
              {{ isSubmitting ? 'Отправка...' : 'Отправить заявку' }}
            </button>

            <p v-if="submitMessage" class="submit-message" :class="{ success: submitSuccess }">
              {{ submitMessage }}
            </p>
          </form>

          <div class="contact-info scroll-animate fade-right">
            <div class="contact-info-item stagger-item">
              <div class="contact-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </div>
              <div>
                <h4>Email</h4>
                <a href="mailto:info@uspewniy.ru">info@uspewniy.ru</a>
              </div>
            </div>

            <div class="contact-info-item stagger-item">
              <div class="contact-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
              </div>
              <div>
                <h4>Телефон</h4>
                <a href="tel:+79991234567">+7 (999) 123-45-67</a>
              </div>
            </div>

            <div class="contact-info-item stagger-item">
              <div class="contact-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <h4>Адрес</h4>
                <p>Москва, Россия</p>
              </div>
            </div>

            <div class="contact-info-item stagger-item">
              <div class="contact-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <h4>Время работы</h4>
                <p>Пн-Пт: 9:00 - 18:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'

// Initialize scroll animations
useScrollAnimation()

const services = [
  {
    id: 1,
    title: 'Веб-разработка',
    description: 'Разработка адаптивных веб-сайтов и приложений на Vue.js, React, Node.js. От лендингов до сложных SaaS-платформ с высокой производительностью',
    icon: `<svg width="48" height="48" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
    </svg>`
  },
  {
    id: 2,
    title: 'SEO продвижение',
    description: 'Выведем ваш сайт в ТОП Яндекс и Google. Техническая оптимизация, контент-стратегия, наращивание ссылочной массы. Гарантированный рост трафика',
    icon: `<svg width="48" height="48" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9 9a2 2 0 114 0 2 2 0 01-4 0z"/>
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a4 4 0 00-3.446 6.032l-2.261 2.26a1 1 0 101.414 1.415l2.261-2.261A4 4 0 1011 5z" clip-rule="evenodd"/>
    </svg>`
  },
  {
    id: 3,
    title: 'Мобильные приложения',
    description: 'Создание iOS и Android приложений под ключ. Нативная и кроссплатформенная разработка. Интеграция с API, push-уведомления, аналитика',
    icon: `<svg width="48" height="48" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"/>
    </svg>`
  },
  {
    id: 4,
    title: 'UI/UX дизайн',
    description: 'Проектирование удобных интерфейсов с фокусом на конверсию. User Research, прототипирование, дизайн-системы, A/B тестирование',
    icon: `<svg width="48" height="48" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"/>
    </svg>`
  },
  {
    id: 5,
    title: 'Digital маркетинг',
    description: 'Комплексное продвижение бизнеса в интернете. Контекстная и таргетированная реклама, SMM, email-маркетинг. Полная аналитика и отчетность',
    icon: `<svg width="48" height="48" fill="currentColor" viewBox="0 0 20 20">
      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
    </svg>`
  },
  {
    id: 6,
    title: 'Техподдержка',
    description: 'Техническая поддержка 24/7. Мониторинг работоспособности, обновления, резервное копирование, устранение неполадок в течение 1 часа',
    icon: `<svg width="48" height="48" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .993-.241 1.929-.668 2.754l-1.524-1.525a3.997 3.997 0 00.078-2.183l1.562-1.562C15.802 8.249 16 9.1 16 10zm-5.165 3.913l1.58 1.58A5.98 5.98 0 0110 16a5.976 5.976 0 01-2.516-.552l1.562-1.562a4.006 4.006 0 001.789.027zm-4.677-2.796a4.002 4.002 0 01-.041-2.08l-.08.08-1.53-1.533A5.98 5.98 0 004 10c0 .954.223 1.856.619 2.657l1.54-1.54zm1.088-6.45A5.974 5.974 0 0110 4c.954 0 1.856.223 2.657.619l-1.54 1.54a4.002 4.002 0 00-2.346.033L7.246 4.668zM12 10a2 2 0 11-4 0 2 2 0 014 0z" clip-rule="evenodd"/>
    </svg>`
  }
]

const features = [
  {
    id: 1,
    title: 'Индивидуальный подход',
    description: 'Разрабатываем уникальные решения под задачи вашего бизнеса'
  },
  {
    id: 2,
    title: 'Современные технологии',
    description: 'Используем актуальный стек технологий и лучшие практики разработки'
  },
  {
    id: 3,
    title: 'Прозрачность работы',
    description: 'Регулярные отчеты и полный контроль на всех этапах проекта'
  },
  {
    id: 4,
    title: 'Гарантия результата',
    description: 'Обеспечиваем качество работы и поддержку после сдачи проекта'
  }
]

const techStack = [
  {
    name: 'Frontend',
    icon: `<svg width="40" height="40" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clip-rule="evenodd"/>
    </svg>`,
    items: ['Vue.js', 'React', 'TypeScript', 'Vite', 'Tailwind CSS']
  },
  {
    name: 'Backend',
    icon: `<svg width="40" height="40" fill="currentColor" viewBox="0 0 20 20">
      <path d="M3 12v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.134 3-7 3s-7-1.343-7-3z"/>
      <path d="M3 7v3c0 1.657 3.134 3 7 3s7-1.343 7-3V7c0 1.657-3.134 3-7 3S3 8.657 3 7z"/>
      <path d="M17 5c0 1.657-3.134 3-7 3S3 6.657 3 5s3.134-3 7-3 7 1.343 7 3z"/>
    </svg>`,
    items: ['Node.js', 'Express', 'MySQL', 'MongoDB', 'PostgreSQL']
  },
  {
    name: 'DevOps & Tools',
    icon: `<svg width="40" height="40" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd"/>
    </svg>`,
    items: ['Docker', 'Git', 'AWS', 'CI/CD', 'Nginx']
  }
]

const formData = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const isSubmitting = ref(false)
const submitMessage = ref('')
const submitSuccess = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  submitMessage.value = ''

  try {
    // TODO: Replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    submitSuccess.value = true
    submitMessage.value = 'Спасибо! Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.'

    // Reset form
    Object.keys(formData).forEach(key => formData[key] = '')
  } catch (error) {
    submitSuccess.value = false
    submitMessage.value = 'Произошла ошибка при отправке. Пожалуйста, попробуйте позже.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* Hero Section */
.hero {
  background: linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%);
  padding: var(--spacing-3xl) 0;
  overflow: hidden;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  align-items: center;
}

.hero-title {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-lg);
  line-height: 1.1;
}

.hero-title .accent {
  color: var(--color-accent);
}

.hero-description {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-2xl);
  line-height: 1.6;
}

.hero-buttons {
  display: flex;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-xl);
  padding-top: var(--spacing-xl);
  border-top: 1px solid var(--color-border);
}

.stat {
  text-align: center;
}

.stat-number {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary-dark);
  margin-bottom: var(--spacing-xs);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.hero-illustration {
  max-width: 100%;
  height: auto;
}

.hero-illustration svg {
  width: 100%;
  height: auto;
}

/* Services Section */
.services {
  background-color: var(--color-surface);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.section-title {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-md);
}

.section-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.service-card {
  text-align: center;
}

.service-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-lg);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(16, 185, 129, 0.1);
  border-radius: var(--radius-xl);
}

.service-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-accent);
  font-weight: var(--font-weight-medium);
  margin-top: var(--spacing-md);
  transition: gap var(--transition-base);
}

.service-link:hover {
  gap: var(--spacing-sm);
}

/* Why Us Section */
.why-us {
  background-color: var(--color-secondary-light);
}

.why-us-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  align-items: center;
}

.image-placeholder svg {
  width: 100%;
  height: auto;
}

.features {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
  margin-top: var(--spacing-2xl);
}

.feature {
  display: flex;
  gap: var(--spacing-lg);
}

.feature-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  background-color: var(--color-accent);
  color: white;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text-primary);
}

.feature-text {
  color: var(--color-text-secondary);
  margin: 0;
}

/* Technologies Section */
.technologies {
  background-color: var(--color-secondary-light);
}

.tech-stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
}

.tech-category {
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  border: 1px solid var(--color-border);
  transition: all var(--transition-base);
}

.tech-category:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.tech-category-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.tech-category-icon {
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
}

.tech-category-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin: 0;
}

.tech-items {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.tech-tag {
  background-color: var(--color-secondary-light);
  color: var(--color-text-primary);
  padding: var(--spacing-xs) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);
}

.tech-tag:hover {
  background-color: var(--color-accent);
  color: white;
  border-color: var(--color-accent);
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
}

.cta-card {
  text-align: center;
  color: white;
  padding: var(--spacing-3xl);
}

.cta-title {
  font-size: var(--font-size-4xl);
  color: white;
  margin-bottom: var(--spacing-lg);
}

.cta-text {
  font-size: var(--font-size-lg);
  color: var(--color-secondary-light);
  max-width: 700px;
  margin: 0 auto var(--spacing-xl);
}

/* Contact Section */
.contact-wrapper {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: var(--spacing-3xl);
  max-width: 1000px;
  margin: 0 auto;
}

.contact-form {
  background-color: var(--color-surface);
  padding: var(--spacing-2xl);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.form-group {
  margin-bottom: var(--spacing-lg);
}

.form-group label {
  display: block;
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-primary);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-family: inherit;
  font-size: var(--font-size-base);
  transition: border-color var(--transition-fast);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-accent);
}

.submit-message {
  margin-top: var(--spacing-lg);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  background-color: #fee;
  color: #c33;
  text-align: center;
}

.submit-message.success {
  background-color: #efe;
  color: #393;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.contact-info-item {
  display: flex;
  gap: var(--spacing-lg);
}

.contact-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  background-color: var(--color-secondary-light);
  color: var(--color-accent);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.contact-info-item h4 {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text-primary);
}

.contact-info-item p,
.contact-info-item a {
  color: var(--color-text-secondary);
  margin: 0;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .hero-content,
  .why-us-content {
    grid-template-columns: 1fr;
  }

  .hero-image,
  .why-us-image {
    order: -1;
    max-width: 400px;
    margin: 0 auto;
  }

  .contact-wrapper {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: var(--spacing-2xl) 0;
  }

  .hero-title {
    font-size: var(--font-size-3xl);
  }

  .hero-buttons {
    flex-direction: column;
  }

  .hero-stats {
    grid-template-columns: 1fr;
    gap: var(--spacing-md);
  }

  .stat-number {
    font-size: var(--font-size-2xl);
  }
}
</style>
