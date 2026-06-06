<template>
  <header class="header">
    <div class="container">
      <nav class="nav">
        <router-link to="/" class="logo">
          <span class="logo-text">Успешный</span>
          <span class="logo-accent">проект</span>
        </router-link>

        <button
          class="mobile-menu-btn"
          @click="toggleMenu"
          :class="{ active: isMenuOpen }"
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul class="nav-menu" :class="{ active: isMenuOpen }">
          <li>
            <router-link to="/" @click="closeMenu">Главная</router-link>
          </li>
          <li>
            <router-link to="/projects" @click="closeMenu">Проекты</router-link>
          </li>
          <li>
            <router-link to="/blog" @click="closeMenu">Блог</router-link>
          </li>
          <li>
            <router-link to="/faq" @click="closeMenu">FAQ</router-link>
          </li>
          <li>
            <a href="#contact" @click="closeMenu" class="btn btn-accent">Связаться</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<style scoped>
.header {
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: var(--shadow-sm);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg) 0;
}

.logo {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.logo-text {
  color: var(--color-primary-dark);
}

.logo-accent {
  color: var(--color-accent);
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-sm);
}

.mobile-menu-btn span {
  width: 25px;
  height: 3px;
  background-color: var(--color-primary);
  border-radius: var(--radius-sm);
  transition: all var(--transition-base);
}

.mobile-menu-btn.active span:nth-child(1) {
  transform: rotate(45deg) translate(7px, 7px);
}

.mobile-menu-btn.active span:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
  list-style: none;
}

.nav-menu a {
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
  transition: color var(--transition-fast);
  padding: var(--spacing-sm) 0;
}

.nav-menu a:hover,
.nav-menu a.router-link-active {
  color: var(--color-primary-dark);
}

.nav-menu .btn {
  padding: var(--spacing-sm) var(--spacing-lg);
}

@media (max-width: 768px) {
  .mobile-menu-btn {
    display: flex;
  }

  .nav-menu {
    position: fixed;
    left: -100%;
    top: 73px;
    flex-direction: column;
    background-color: var(--color-surface);
    width: 100%;
    text-align: center;
    transition: left var(--transition-base);
    box-shadow: var(--shadow-lg);
    padding: var(--spacing-xl) 0;
    gap: var(--spacing-lg);
  }

  .nav-menu.active {
    left: 0;
  }

  .nav-menu li {
    width: 100%;
  }

  .nav-menu a {
    display: block;
    padding: var(--spacing-md);
  }
}
</style>
