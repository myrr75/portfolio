<template>
  <div class="min-h-screen py-20">
    <!-- Заголовок страницы -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
      <div class="text-center">
        <h1 class="text-5xl lg:text-6xl font-bold text-white mb-6">
          Наше <span class="text-purple-400 neon-text">портфолио</span>
        </h1>
        <p class="text-gray-400 text-xl max-w-3xl mx-auto">
          Реализованные проекты, которые принесли результат нашим клиентам
        </p>
      </div>
    </div>

    <!-- Фильтры -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div class="flex flex-wrap justify-center gap-4">
        <button 
          v-for="category in categories" 
          :key="category.id"
          @click="activeCategory = category.id"
          :class="[
            'px-6 py-3 rounded-xl font-medium transition-all duration-300',
            activeCategory === category.id 
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' 
              : 'bg-gray-900/50 text-gray-400 hover:text-white border border-purple-400/20 hover:border-purple-400/40'
          ]"
        >
          {{ category.name }}
        </button>
      </div>
    </div>

    <!-- Проекты -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="project in filteredProjects" 
          :key="project.id"
          class="bg-gray-900/50 backdrop-blur-md rounded-xl overflow-hidden border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group"
        >
          <div class="relative overflow-hidden">
            <img :src="project.image" :alt="project.title" class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="tag in project.tags" 
                  :key="tag"
                  class="px-2 py-1 bg-purple-400/20 text-purple-400 rounded-full text-xs border border-purple-400/30"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-white font-bold text-xl mb-2">{{ project.title }}</h3>
            <p class="text-gray-400 mb-4">{{ project.description }}</p>
            <div class="flex items-center justify-between">
              <span class="text-purple-400 font-medium">{{ project.category }}</span>
              <button class="text-purple-400 hover:text-purple-300 transition-colors duration-300">
                Подробнее →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Кнопка смотреть все работы -->
    <div class="flex justify-center mt-16">
      <router-link to="/works" class="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 px-8 py-4 rounded-xl text-white font-bold text-lg criatex-glow hover:scale-105">
        Смотреть все работы
      </router-link>
    </div>
    <!-- Статистика -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-12 border border-purple-400/20">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
            Наши <span class="text-purple-400 neon-text">достижения</span>
          </h2>
          <p class="text-gray-400 text-xl max-w-3xl mx-auto">
            Цифры, которые говорят о качестве нашей работы
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-white font-bold text-2xl">150+</span>
            </div>
            <h3 class="text-white font-bold text-xl mb-2">Реализованных проектов</h3>
            <p class="text-gray-400">Успешно завершенных работ</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-white font-bold text-2xl">50+</span>
            </div>
            <h3 class="text-white font-bold text-xl mb-2">Довольных клиентов</h3>
            <p class="text-gray-400">Постоянных партнеров</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-white font-bold text-2xl">3+</span>
            </div>
            <h3 class="text-white font-bold text-xl mb-2">Года опыта</h3>
            <p class="text-gray-400">В сфере разработки</p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-white font-bold text-2xl">24/7</span>
            </div>
            <h3 class="text-white font-bold text-xl mb-2">Поддержка</h3>
            <p class="text-gray-400">Круглосуточная помощь</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Отзывы клиентов -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <div class="text-center mb-12">
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
          Отзывы <span class="text-purple-400 neon-text">клиентов</span>
        </h2>
        <p class="text-gray-400 text-xl max-w-3xl mx-auto">
          Что говорят о нас наши клиенты
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105">
          <div class="flex items-center mb-6">
            <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
              <span class="text-white font-bold">А</span>
            </div>
            <div>
              <h4 class="text-white font-bold">Александр Петров</h4>
              <p class="text-purple-400 text-sm">CEO, TechStart</p>
            </div>
          </div>
          <p class="text-gray-300 mb-4">
            "Отличная работа! Команда Criatex создала для нас современный сайт, который помог увеличить продажи на 40%. Рекомендую!"
          </p>
          <div class="flex text-purple-400">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </div>

        <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105">
          <div class="flex items-center mb-6">
            <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
              <span class="text-white font-bold">М</span>
            </div>
            <div>
              <h4 class="text-white font-bold">Мария Сидорова</h4>
              <p class="text-purple-400 text-sm">Маркетолог, DigitalAgency</p>
            </div>
          </div>
          <p class="text-gray-300 mb-4">
            "Профессиональный подход и качественный результат. Сайт работает стабильно, дизайн современный и удобный."
          </p>
          <div class="flex text-purple-400">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </div>

        <div class="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105">
          <div class="flex items-center mb-6">
            <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
              <span class="text-white font-bold">Д</span>
            </div>
            <div>
              <h4 class="text-white font-bold">Дмитрий Козлов</h4>
              <p class="text-purple-400 text-sm">Основатель, StartupHub</p>
            </div>
          </div>
          <p class="text-gray-300 mb-4">
            "Быстрая работа, отличная коммуникация. Проект был сдан в срок и превзошел наши ожидания."
          </p>
          <div class="flex text-purple-400">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { asset } from '../utils/asset'

export default {
  name: 'Portfolio',
  data() {
    return {
      activeCategory: 'all',
      categories: [
        { id: 'all', name: 'Все проекты' },
        { id: 'web', name: 'Веб-сайты' },
        { id: 'mobile', name: 'Мобильные приложения' },
        { id: 'design', name: 'Дизайн' },
        { id: 'branding', name: 'Брендинг' }
      ],
      projects: [
        {
          id: 1,
          title: 'E-commerce платформа',
          description: 'Современный интернет-магазин с полным функционалом',
          category: 'web',
          image: asset('images/project1.jpg'),
          tags: ['Vue.js', 'Node.js', 'MongoDB']
        },
        {
          id: 2,
          title: 'Мобильное приложение',
          description: 'iOS и Android приложение для доставки еды',
          category: 'mobile',
          image: asset('images/project2.jpg'),
          tags: ['React Native', 'Firebase', 'Redux']
        },
        {
          id: 3,
          title: 'Корпоративный сайт',
          description: 'Сайт компании с современным дизайном',
          category: 'web',
          image: asset('images/project3.jpg'),
          tags: ['Vue.js', 'Tailwind CSS', 'Vite']
        },
        {
          id: 4,
          title: 'Логотип и брендинг',
          description: 'Создание фирменного стиля для стартапа',
          category: 'branding',
          image: asset('images/project4.jpg'),
          tags: ['Figma', 'Illustrator', 'Photoshop']
        },
        {
          id: 5,
          title: 'UI/UX дизайн',
          description: 'Дизайн интерфейса для финтех приложения',
          category: 'design',
          image: asset('images/project5.jpg'),
          tags: ['Figma', 'Prototyping', 'User Research']
        },
        {
          id: 6,
          title: 'Веб-приложение',
          description: 'CRM система для управления проектами',
          category: 'web',
          image: asset('images/project6.jpg'),
          tags: ['Vue.js', 'Laravel', 'MySQL']
        }
      ]
    }
  },
  computed: {
    filteredProjects() {
      if (this.activeCategory === 'all') {
        return this.projects
      }
      return this.projects.filter(project => project.category === this.activeCategory)
    }
  }
}
</script> 