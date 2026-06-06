<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-blocks">
        <!-- Block 1: Logo & Contact -->
        <div class="footer-block">
          <h3 class="footer-logo">
            <span class="logo-main">Успешный</span>
            <span class="logo-accent">проект</span>
          </h3>
          <p class="footer-tagline">IT & SEO услуги для вашего бизнеса</p>
          <div class="footer-contact-list">
            <a href="mailto:info@uspewniy.ru" class="contact-link">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              info@uspewniy.ru
            </a>
            <a href="tel:+79991234567" class="contact-link">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              +7 (999) 123-45-67
            </a>
          </div>
        </div>

        <!-- Block 2: Quick Links -->
        <div class="footer-block">
          <h4 class="footer-block-title">Навигация</h4>
          <div class="footer-links-grid">
            <router-link to="/" class="footer-link">Главная</router-link>
            <router-link to="/projects" class="footer-link">Проекты</router-link>
            <router-link to="/blog" class="footer-link">Блог</router-link>
            <router-link to="/faq" class="footer-link">FAQ</router-link>
            <a href="#contact" class="footer-link">Контакты</a>
          </div>
        </div>

        <!-- Block 3: Social Links -->
        <div class="footer-block">
          <h4 class="footer-block-title">Мы в соцсетях</h4>
          <div class="social-grid">
            <a href="#" class="social-link" aria-label="Telegram">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.121.099.155.232.171.325.016.093.036.305.02.469z"/>
              </svg>
              Telegram
            </a>
            <a href="#" class="social-link" aria-label="VK">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6.066 13.369c.734.733 1.508 1.465 2.137 2.284.279.363.543.736.729 1.164.263.607.024 1.274-.512 1.311l-1.681-.001c-.868.072-1.56-.275-2.154-.869-.475-.476-.915-.98-1.373-1.47-.193-.206-.394-.399-.629-.553-.44-.287-.826-.202-1.084.195-.263.401-.324.859-.351 1.32-.036.643-.272.81-.916.841-1.373.067-2.68-.15-3.895-.887-1.078-.653-1.923-1.545-2.664-2.554-1.442-1.966-2.55-4.127-3.551-6.345-.212-.469-.057-.724.459-.732.859-.014 1.718-.014 2.577 0 .347.007.578.207.713.532.496 1.194 1.086 2.331 1.828 3.377.199.281.4.561.676.768.309.231.55.158.708-.193.103-.229.148-.476.173-.724.078-.778.089-1.555-.015-2.33-.073-.542-.35-.893-.891-.989-.278-.048-.236-.144-.102-.29.211-.229.41-.372.807-.372h2.968c.467.092.571.303.636.772l.003 3.295c-.006.188.094.746.434.87.271.095.45-.126.612-.305.737-.815 1.263-1.775 1.738-2.768.208-.436.384-.89.557-1.344.127-.339.326-.506.704-.501l1.933.003c.057 0 .115.001.171.011.509.097.649.342.494.84-.262.84-.75 1.555-1.238 2.268-.526.768-1.088 1.51-1.605 2.288-.465.696-.427 1.046.145 1.663z"/>
              </svg>
              VКонтакте
            </a>
            <a href="#" class="social-link" aria-label="GitHub">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Успешный проект. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background-color: var(--color-background);
  color: var(--color-text-secondary);
  padding: var(--spacing-3xl) 0;
  margin-top: var(--spacing-3xl);
}

.footer-blocks {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.3fr;
  gap: var(--spacing-3xl);
  margin-bottom: var(--spacing-2xl);
}

/* Block 1 - Самый большой, с акцентом */
.footer-block:nth-child(1) {
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  border-left: 4px solid var(--color-accent);
  border-radius: var(--radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
}

.footer-block:nth-child(1):hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
  border-left-color: #059669;
}

/* Block 2 - Средний, простой */
.footer-block:nth-child(2) {
  background: var(--color-secondary-light);
  border: 2px solid var(--color-secondary-dark);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.footer-block:nth-child(2):hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

/* Block 3 - Узкий, с верхней границей */
.footer-block:nth-child(3) {
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  border-top: 4px solid var(--color-accent);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.footer-block:nth-child(3):hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-top-color: #059669;
}

/* Block 1: Logo & Contact */
.footer-logo {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-md);
  display: flex;
  gap: var(--spacing-xs);
}

.logo-main {
  color: var(--color-primary-dark);
}

.logo-accent {
  color: var(--color-accent);
}

.footer-tagline {
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
  margin-bottom: var(--spacing-xl);
}

.footer-contact-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.contact-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
  transition: all var(--transition-fast);
  padding: var(--spacing-xs);
  border-radius: var(--radius-sm);
}

.contact-link:hover {
  color: var(--color-accent);
  background-color: rgba(16, 185, 129, 0.05);
}

.contact-link svg {
  flex-shrink: 0;
  color: var(--color-accent);
}

/* Block 2: Quick Links */
.footer-block-title {
  color: var(--color-text-primary);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-lg);
  border-bottom: 3px solid var(--color-border);
  padding-bottom: var(--spacing-sm);
}

.footer-block:nth-child(3) .footer-block-title {
  border-bottom-color: var(--color-accent);
}

.footer-links-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.footer-link {
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
  transition: all var(--transition-fast);
  padding: var(--spacing-sm);
  border-radius: var(--radius-sm);
}

.footer-link:hover {
  color: var(--color-accent);
  background-color: var(--color-secondary-light);
  padding-left: var(--spacing-md);
}

/* Block 3: Social Links */
.social-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.social-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  transition: all var(--transition-base);
}

.social-link:hover {
  background-color: var(--color-accent);
  color: white;
  border-color: var(--color-accent);
  transform: translateX(8px);
  box-shadow: var(--shadow-md);
}

.social-link svg {
  flex-shrink: 0;
}

/* Footer Bottom */
.footer-bottom {
  border-top: 2px solid var(--color-border);
  padding-top: var(--spacing-xl);
  text-align: center;
}

.footer-bottom p {
  color: var(--color-text-light);
  font-size: var(--font-size-sm);
  margin: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .footer-blocks {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-2xl);
  }

  /* На планшетах блок 3 занимает всю ширину */
  .footer-block:nth-child(3) {
    grid-column: 1 / -1;
  }
}

@media (max-width: 768px) {
  .footer {
    padding: var(--spacing-2xl) 0 var(--spacing-xl);
  }

  .footer-blocks {
    grid-template-columns: 1fr;
    gap: var(--spacing-2xl);
  }

  /* Мобильная версия - все блоки одинаковые */
  .footer-block:nth-child(1),
  .footer-block:nth-child(2),
  .footer-block:nth-child(3) {
    border: 2px solid var(--color-border);
    border-top: 4px solid var(--color-accent);
    border-left: none;
    border-radius: var(--radius-lg);
    padding: var(--spacing-xl);
    background: var(--color-surface);
  }

  .footer-block {
    text-align: center;
  }

  .footer-contact-list,
  .footer-links-grid,
  .social-grid {
    align-items: center;
  }

  .footer-logo {
    justify-content: center;
  }

  .footer-tagline {
    margin-bottom: var(--spacing-lg);
  }

  /* Мобильные ховеры - только тень */
  .footer-block:nth-child(1):hover,
  .footer-block:nth-child(2):hover,
  .footer-block:nth-child(3):hover {
    transform: none;
    box-shadow: var(--shadow-lg);
  }
}
</style>
