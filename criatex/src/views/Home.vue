<template>
  <div class="min-h-screen">
    <!-- Героическая секция -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-5">
      <!-- Градиентный фон -->
      <div class="absolute inset-0 bg-gradient-to-br from-criatex-dark via-criatex-dark/80 to-criatex-purple/10"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Левая колонка - Текст -->
          <div class="flex flex-col justify-center">
            <h1 class="text-5xl lg:text-7xl font-bold text-white leading-tight">
              <span class="text-white">Привет, я</span> <span class="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent pixel-text" style="text-shadow: 0 0 30px rgba(147, 51, 234, 0.3), 0 0 20px rgba(147, 51, 234, 0.2);">criatex</span>
            </h1>
            <p class="text-2xl lg:text-3xl text-purple-300 mt-4 mb-8">@criatex</p>
            <p class="text-xl text-gray-300 mb-8">
              Создаю уникальные цифровые решения для вашего бизнеса. 
              От концепции до реализации - полный цикл разработки.
              <span class="text-purple-400 font-semibold">Основная коммуникация проходит в Telegram канале.</span>
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 py-4 px-8 rounded-xl text-white font-bold text-lg criatex-glow hover:scale-105">
                Начать проект
              </button>
              <button class="border border-purple-400/50 text-purple-300 hover:bg-purple-400/10 transition-all duration-300 py-4 px-8 rounded-xl font-bold text-lg">
                Портфолио
              </button>
            </div>
          </div>

          <!-- Правая колонка - Анимированный персонаж -->
          <div class="flex justify-center lg:justify-end items-start">
            <div class="relative">
              <!-- Изображение criatex -->
              <img :src="$asset('images/criatex.png')" alt="Criatex" class="w-[500px] h-[500px] object-contain float-animation">
            </div>
          </div>
        </div>

        <!-- Блок "приятное сотрудничество" -->
        <div class="text-center mt-20 cooperation-block">
          <div class="inline-block p-4 border border-purple-400/20 rounded-2xl">
            <p class="text-2xl text-white">
              Приятное сотрудничество с <span class="text-purple-400 font-bold">гарантированным результатом</span>
            </p>
           
          </div>
        </div>
      </div>
    </section>

    <!-- Секция преимуществ -->
    <section class="py-20 animate-on-scroll-scale">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl lg:text-4xl font-bold text-center text-purple-400 mb-16">
          Почему тебе нужно выбрать именно <span class="text-white">меня</span>
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Карточка 1 - Только изображение -->
          <div class="group">
            <img :src="$asset('images/team-icon.png')" alt="Я не один! У меня целая команда специалистов! Full проект!" class="w-full h-64 object-contain rounded-lg group-hover:scale-105 transition-transform duration-300">
          </div>
          <!-- Карточка 2 - Только изображение -->
          <div class="group">
            <img :src="$asset('images/care-icon.png')" alt="Нам не всё равно" class="w-full h-64 object-contain rounded-lg group-hover:scale-105 transition-transform duration-300">
          </div>
          <!-- Карточка 3 - Только изображение -->
          <div class="group">
            <img :src="$asset('images/prices-icon.png')" alt="Лучшие цены" class="w-full h-64 object-contain rounded-lg group-hover:scale-105 transition-transform duration-300">
          </div>
        </div>
      </div>
    </section>

    <!-- Секция услуг -->
    <section class="py-20 bg-gray-900/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 animate-on-scroll" ref="servicesTitle">
          <h2 class="text-4xl lg:text-5xl font-bold text-white mb-4">
            Наши <span class="text-purple-400 neon-text">услуги</span>
          </h2>
          <p class="text-gray-400 text-lg max-w-2xl mx-auto">
            Полный цикл разработки от идеи до запуска
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group animate-on-scroll-scale" ref="serviceCard1">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
              </svg>
            </div>
            <h3 class="text-white font-bold text-xl mb-4">Дизайн</h3>
            <p class="text-gray-400">Создаем уникальные дизайны, которые привлекают внимание и конвертируют</p>
          </div>

          <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group animate-on-scroll-scale" ref="serviceCard2">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
              </svg>
            </div>
            <h3 class="text-white font-bold text-xl mb-4">Программирование</h3>
            <p class="text-gray-400">Разрабатываем современные веб-приложения и мобильные решения</p>
          </div>

          <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group animate-on-scroll-scale" ref="serviceCard3">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-white font-bold text-xl mb-4">Реклама</h3>
            <p class="text-gray-400">Эффективные рекламные кампании, которые приносят результат</p>
          </div>

          <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group animate-on-scroll-scale" ref="serviceCard4">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-white font-bold text-xl mb-4">Полный проект</h3>
            <p class="text-gray-400">Комплексные решения под ключ от идеи до запуска</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA секция -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-on-scroll" ref="ctaSection">
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-8">
          Готовы начать <span class="text-purple-400 neon-text">проект</span>?
        </h2>
        <p class="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Свяжитесь с нами и получите бесплатную консультацию по вашему проекту
        </p>
        <router-link 
          to="/contact" 
          class="inline-block bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 px-8 py-4 rounded-xl text-white font-bold text-lg criatex-glow hover:scale-105"
        >
          Начать проект
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  mounted() {
    this.initScrollAnimations()
  },
  methods: {
    initScrollAnimations() {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      }, observerOptions)

      // Наблюдаем за элементами с анимацией
      const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-on-scroll-scale')
      animatedElements.forEach(el => observer.observe(el))
    }
  }
}
</script> 

<style scoped>
@media (max-width: 640px) {
  .cooperation-block {
    margin-bottom: 2.5rem;
  }
}
</style> 