<template>
  <div class="min-h-screen py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <h1 class="text-5xl lg:text-6xl font-bold text-white mb-8 text-center">
        Все <span class="text-purple-400 neon-text">работы</span>
      </h1>
      <p class="text-gray-400 text-xl text-center mb-12">Здесь вы найдете больше примеров наших проектов</p>

      <!-- Фильтры -->
      <div class="flex flex-wrap justify-center gap-4 mb-8">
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

      <!-- Поиск -->
      <div class="flex justify-center mb-8">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Поиск по названию..."
          class="w-full max-w-md px-6 py-3 rounded-xl bg-gray-900/50 border border-purple-400/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
        />
      </div>

      <!-- Сетка работ -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div 
          v-for="project in paginatedProjects" 
          :key="project.id"
          class="bg-gray-900/50 backdrop-blur-md rounded-xl overflow-hidden border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 group flex flex-col"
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
          <div class="flex flex-col flex-1 p-6">
            <h3 class="text-white font-bold text-xl mb-2">{{ project.title }}</h3>
            <p class="text-gray-400 mb-4">{{ project.description }}</p>
            <div class="flex items-center justify-between mt-auto gap-2">
              <span class="text-purple-400 font-medium">{{ project.category }}</span>
              <button class="text-purple-400 hover:text-purple-300 transition-colors duration-300 font-bold">
                Подробнее →
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Пагинация -->
      <div class="flex justify-center mt-12 space-x-2">
        <button
          v-for="page in totalPages"
          :key="page"
          @click="currentPage = page"
          :class="[
            'px-4 py-2 rounded-lg font-bold transition-all duration-200',
            currentPage === page
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white criatex-glow'
              : 'bg-gray-900/50 text-purple-400 hover:bg-purple-400/10'
          ]"
        >
          {{ page }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { asset } from '../utils/asset'

export default {
  name: 'Works',
  data() {
    return {
      searchQuery: '',
      currentPage: 1,
      pageSize: 8,
      activeCategory: null, // Добавляем активную категорию
      categories: [
        { id: null, name: 'Все' },
        { id: 'web', name: 'Веб-разработка' },
        { id: 'mobile', name: 'Мобильные приложения' },
        { id: 'branding', name: 'Брендинг' },
        { id: 'design', name: 'Дизайн' },
      ],
      projects: [
        // Примерные данные, можно заменить на реальные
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
        },
        // ...добавьте больше проектов для демонстрации пагинации
        {
          id: 7,
          title: 'Landing Page',
          description: 'Одностраничный сайт для презентации продукта',
          category: 'web',
          image: asset('images/project1.jpg'),
          tags: ['HTML', 'CSS', 'JS']
        },
        {
          id: 8,
          title: 'Сервис аналитики',
          description: 'Панель аналитики для бизнеса',
          category: 'web',
          image: asset('images/project2.jpg'),
          tags: ['Vue.js', 'D3.js']
        },
        {
          id: 9,
          title: 'Мобильный фитнес-трекер',
          description: 'Приложение для отслеживания тренировок',
          category: 'mobile',
          image: asset('images/project3.jpg'),
          tags: ['Flutter', 'Firebase']
        },
        {
          id: 10,
          title: 'Редизайн сайта',
          description: 'Обновление внешнего вида корпоративного сайта',
          category: 'design',
          image: asset('images/project4.jpg'),
          tags: ['Figma', 'UI/UX']
        },
        {
          id: 11,
          title: 'Интернет-магазин одежды',
          description: 'Платформа для онлайн-продажи одежды',
          category: 'web',
          image: asset('images/project5.jpg'),
          tags: ['Vue.js', 'Nuxt.js']
        },
        {
          id: 12,
          title: 'Брендинг для кафе',
          description: 'Разработка фирменного стиля для кофейни',
          category: 'branding',
          image: asset('images/project6.jpg'),
          tags: ['Illustrator', 'Photoshop']
        },
        // ...можно добавить еще больше проектов
      ]
    }
  },
  computed: {
    filteredProjects() {
      let filtered = this.projects
      if (this.activeCategory) {
        filtered = filtered.filter(p => p.category === this.activeCategory)
      }
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase()
        filtered = filtered.filter(p => p.title.toLowerCase().includes(q))
      }
      return filtered
    },
    totalPages() {
      return Math.ceil(this.filteredProjects.length / this.pageSize)
    },
    paginatedProjects() {
      const start = (this.currentPage - 1) * this.pageSize
      return this.filteredProjects.slice(start, start + this.pageSize)
    }
  },
  watch: {
    searchQuery() {
      this.currentPage = 1
    }
  }
}
</script> 