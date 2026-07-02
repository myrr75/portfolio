<template>
  <div class="min-h-screen py-20">
    <!-- Заголовок страницы -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
      <div class="text-center">
        <h1 class="text-5xl lg:text-6xl font-bold text-white mb-6">
          Наши <span class="text-purple-400 neon-text">услуги</span>
        </h1>
        <p class="text-gray-400 text-xl max-w-3xl mx-auto">
          Полный спектр услуг для развития вашего бизнеса в цифровом мире
        </p>
      </div>
    </div>

    <!-- Основные услуги -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <!-- Дизайн -->
        <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 group hover:scale-105 flex flex-col service-block">
          <div class="flex items-center mb-8 service-header">
            <div class="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 service-icon mr-8">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
              </svg>
            </div>
            <div>
              <h2 class="text-3xl font-bold text-white mb-2 service-title">Дизайн</h2>
              <p class="text-purple-400 font-medium service-desc">UI/UX, Брендинг, Полиграфия</p>
            </div>
          </div>

          <div class="space-y-4 mb-8">
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">UI/UX дизайн веб-сайтов и приложений</span>
            </div>
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">Создание логотипов и фирменного стиля</span>
            </div>
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">Дизайн полиграфической продукции</span>
            </div>
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">Создание иллюстраций и иконок</span>
            </div>
          </div>

          <div class="bg-gray-800/30 rounded-xl p-6 mb-6">
            <h3 class="text-white font-bold mb-4 flex items-center">
              <svg class="w-5 h-5 text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Что вы получаете:
            </h3>
            <ul class="space-y-3 text-gray-300">
              <li class="flex items-center space-x-2">
                <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Современный и функциональный дизайн</span>
              </li>
              <li class="flex items-center space-x-2">
                <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Адаптивность под все устройства</span>
              </li>
              <li class="flex items-center space-x-2">
                <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Уникальный стиль для вашего бренда</span>
              </li>
              <li class="flex items-center space-x-2">
                <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Готовые макеты для разработки</span>
              </li>
            </ul>
          </div>

          <!-- Пример для кнопки Заказать дизайн -->
          <router-link
            :to="{ path: '/contact', query: { subject: 'Хочу заказать дизайн', message: 'Здравствуйте! Хочу заказать дизайн. Опишите, пожалуйста, ваши пожелания:' } }"
            class="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 py-4 px-6 rounded-xl text-white font-bold criatex-glow hover:scale-105 mt-auto text-center block"
          >
            Заказать дизайн
          </router-link>
        </div>

        <!-- Программирование -->
        <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 group hover:scale-105 flex flex-col service-block">
          <div class="flex items-center mb-8 service-header">
            <div class="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 service-icon mr-8">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
              </svg>
            </div>
            <div>
              <h2 class="text-3xl font-bold text-white mb-2 service-title">Программирование</h2>
              <p class="text-purple-400 font-medium service-desc">Веб-разработка, Мобильные приложения</p>
            </div>
          </div>

          <div class="space-y-4 mb-8">
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">Разработка веб-сайтов и веб-приложений</span>
            </div>
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">Создание мобильных приложений</span>
            </div>
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">Интеграция с внешними сервисами</span>
            </div>
            <div class="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
              <div class="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span class="text-gray-300">Техническая поддержка и обслуживание</span>
            </div>
          </div>

          <div class="bg-gray-800/30 rounded-xl p-6 mb-6">
            <h3 class="text-white font-bold mb-4 flex items-center">
              <svg class="w-5 h-5 text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Технологии:
            </h3>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-purple-400/20 text-purple-400 rounded-full text-sm border border-purple-400/30">Vue.js</span>
              <span class="px-3 py-1 bg-purple-400/20 text-purple-400 rounded-full text-sm border border-purple-400/30">React</span>
              <span class="px-3 py-1 bg-purple-400/20 text-purple-400 rounded-full text-sm border border-purple-400/30">Node.js</span>
              <span class="px-3 py-1 bg-purple-400/20 text-purple-400 rounded-full text-sm border border-purple-400/30">Python</span>
              <span class="px-3 py-1 bg-purple-400/20 text-purple-400 rounded-full text-sm border border-purple-400/30">Flutter</span>
            </div>
          </div>

          <router-link
            :to="{ path: '/contact', query: { subject: 'Хочу заказать программирование', message: 'Здравствуйте! Хочу заказать программирование. Опишите, пожалуйста, ваш проект:' } }"
            class="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 py-4 px-6 rounded-xl text-white font-bold criatex-glow hover:scale-105 group-hover:shadow-lg mt-auto text-center block"
          >
            Заказать разработку
          </router-link>
        </div>
      </div>

      <!-- Дополнительные услуги -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        <!-- Реклама -->
        <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group flex flex-col">
          <div class="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <h3 class="text-white font-bold text-2xl mb-4">Реклама</h3>
          <p class="text-gray-400 mb-6">Эффективные рекламные кампании в социальных сетях и поисковых системах</p>
          <ul class="space-y-3 text-gray-300 text-sm mb-8">
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Контекстная реклама</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Реклама в соцсетях</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>SEO оптимизация</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Email маркетинг</span>
            </li>
          </ul>
          <router-link
            :to="{ path: '/contact', query: { subject: 'Хочу заказать рекламу', message: 'Здравствуйте! Хочу заказать рекламу. Опишите, пожалуйста, ваши задачи:' } }"
            class="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 py-3 px-4 rounded-lg text-white font-medium group-hover:shadow-lg mt-auto"
          >
            Заказать рекламу
          </router-link>
        </div>

        <!-- Консультации -->
        <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group flex flex-col">
          <div class="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-white font-bold text-2xl mb-4">Консультации</h3>
          <p class="text-gray-400 mb-6">Профессиональные консультации по развитию вашего цифрового бизнеса</p>
          <ul class="space-y-3 text-gray-300 text-sm mb-8">
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Аудит проектов</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Стратегическое планирование</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Техническая экспертиза</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Оптимизация процессов</span>
            </li>
          </ul>
          <router-link
            :to="{ path: '/contact', query: { subject: 'Хочу получить консультацию', message: 'Здравствуйте! Хочу получить консультацию. Опишите, пожалуйста, ваш вопрос:' } }"
            class="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 py-3 px-4 rounded-lg text-white font-medium group-hover:shadow-lg mt-auto"
          >
            Получить консультацию
          </router-link>
        </div>

        <!-- Поддержка -->
        <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group flex flex-col">
          <div class="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z"></path>
            </svg>
          </div>
          <h3 class="text-white font-bold text-2xl mb-4">Поддержка 24/7</h3>
          <p class="text-gray-400 mb-6">Круглосуточная техническая поддержка и обслуживание ваших проектов</p>
          <ul class="space-y-3 text-gray-300 text-sm mb-8">
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Мониторинг систем</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Обновления и патчи</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Резервное копирование</span>
            </li>
            <li class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Экстренная поддержка</span>
            </li>
          </ul>
          <router-link
            :to="{ path: '/contact', query: { subject: 'Хочу подключить поддержку', message: 'Здравствуйте! Хочу подключить поддержку. Опишите, пожалуйста, ваши пожелания:' } }"
            class="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 py-3 px-4 rounded-lg text-white font-medium group-hover:shadow-lg mt-auto"
          >
            Подключить поддержку
          </router-link>
        </div>
      </div>

      <!-- Полный проект -->
      <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-12 border border-purple-400/20">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span class="text-purple-400 neon-text">Полный проект</span> под ключ
          </h2>
          <p class="text-gray-400 text-xl max-w-3xl mx-auto">
            От идеи до запуска - мы берем на себя все этапы разработки вашего проекта
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </div>
            <h3 class="text-white font-bold text-xl mb-2">Планирование</h3>
            <p class="text-gray-400">Анализ требований, создание технического задания</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
            </div>
            <h3 class="text-white font-bold text-xl mb-2">Разработка</h3>
            <p class="text-gray-400">Создание дизайна и программирование</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 class="text-white font-bold text-xl mb-2">Запуск</h3>
            <p class="text-gray-400">Тестирование, развертывание и поддержка</p>
          </div>
        </div>

        <div class="text-center">
          <button class="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 px-8 py-4 rounded-xl text-white font-bold text-lg criatex-glow hover:scale-105">
            Начать полный проект
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Services'
}
</script>

<style scoped>
@media (max-width: 640px) {
  .service-block {
    padding: 1rem !important;
  }
  .service-header {
    flex-direction: column !important;
    align-items: center !important;
    margin-bottom: 0.75rem !important;
  }
  .service-icon {
    width: 4rem;
    height: 4rem;
    min-width: 4rem;
    min-height: 4rem;
    margin-right: 0;
    margin-bottom: 0.5rem;
  }
  .service-title {
    font-size: 1.1rem !important;
    margin-bottom: 0.3rem !important;
    text-align: center !important;
  }
  .service-desc {
    font-size: 0.85rem !important;
    line-height: 1.2;
    text-align: center !important;
  }
  .mb-8 {
    margin-bottom: 1rem !important;
  }
  .mb-6 {
    margin-bottom: 0.75rem !important;
  }
  .mb-4 {
    margin-bottom: 0.5rem !important;
  }
  .space-y-4 > :not([hidden]) ~ :not([hidden]) {
    --tw-space-y-reverse: 0;
    margin-top: 0.5rem !important;
    margin-bottom: 0 !important;
  }
  .service-list-item {
    padding: 0.4rem 0.5rem !important;
    font-size: 0.8rem !important;
  }
  .grid-cols-1.lg\:grid-cols-2.gap-12 {
    gap: 1.5rem !important;
  }
}
</style> 