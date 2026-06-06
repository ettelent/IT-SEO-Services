import { onMounted, onUnmounted } from 'vue'

export function useScrollAnimation() {
  let observer = null

  const initScrollAnimation = () => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, options)

    // Наблюдаем за всеми элементами с классом scroll-animate
    const elements = document.querySelectorAll('.scroll-animate')
    elements.forEach(el => observer.observe(el))
  }

  onMounted(() => {
    initScrollAnimation()
  })

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
    }
  })

  return {
    initScrollAnimation
  }
}
