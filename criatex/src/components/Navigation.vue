<template>
  <nav class="fixed top-0 w-full z-50 bg-criatex-dark/90 backdrop-blur-md border-b border-criatex-purple/20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Логотип -->
        <router-link to="/" class="flex items-center space-x-2 group">
          <div class="w-10 h-10 rounded-full overflow-hidden shadow-lg">
            <img :src="$asset('images/Avatar.png')" alt="Avatar" class="w-full h-full object-cover" />
          </div>
          <span class="text-white font-bold text-xl neon-text">criatex</span>
        </router-link>

        <!-- Навигационные ссылки -->
        <nav class="hidden md:flex items-center space-x-8">
          <router-link to="/" class="text-gray-300 hover:text-white transition-colors duration-300">Главная</router-link>
          <router-link to="/services" class="text-gray-300 hover:text-white transition-colors duration-300">Услуги</router-link>
          <router-link to="/portfolio" class="text-gray-300 hover:text-white transition-colors duration-300">Портфолио</router-link>
          <router-link to="/faq" class="text-gray-300 hover:text-white transition-colors duration-300">FAQ</router-link>
          <router-link to="/contact" class="text-gray-300 hover:text-white transition-colors duration-300">Контакты</router-link>
        </nav>

        <!-- Кнопка связи -->
        <div class="hidden md:flex items-center space-x-4">
          <a href="#" class="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 px-4 py-2 rounded-xl text-white font-semibold criatex-glow hover:scale-105">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>Telegram</span>
          </a>
        </div>

        <!-- Мобильное меню -->
        <div class="md:hidden">
          <button @click="toggleMobileMenu" class="text-white p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          <!-- Мобильное меню -->
          <div v-if="isMobileMenuOpen" class="absolute top-full left-0 right-0 bg-gray-900/95 backdrop-blur-md border-b border-purple-400/20 z-50">
            <div class="px-4 py-6 space-y-4">
              <router-link to="/" class="block text-white hover:text-purple-400 transition-colors duration-300">Главная</router-link>
              <router-link to="/services" class="block text-white hover:text-purple-400 transition-colors duration-300">Услуги</router-link>
              <router-link to="/portfolio" class="block text-white hover:text-purple-400 transition-colors duration-300">Портфолио</router-link>
              <router-link to="/faq" class="block text-white hover:text-purple-400 transition-colors duration-300">FAQ</router-link>
              <router-link to="/contact" class="block text-white hover:text-purple-400 transition-colors duration-300">Контакты</router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- Мобильное меню -->
      <div 
        v-show="mobileMenuOpen"
        class="md:hidden bg-criatex-dark/95 backdrop-blur-md border-t border-criatex-purple/20"
      >
        <div class="px-2 pt-2 pb-3 space-y-1">
          <router-link 
            v-for="item in navItems" 
            :key="item.path"
            :to="item.path"
            @click="mobileMenuOpen = false"
            class="block px-3 py-2 text-gray-300 hover:text-criatex-purple transition-colors duration-300"
            active-class="text-criatex-purple"
          >
            {{ item.name }}
          </router-link>
          <router-link 
            to="/contact" 
            @click="mobileMenuOpen = false"
            class="block px-3 py-2 bg-criatex-gradient rounded-lg text-white font-medium mt-4"
          >
            Связаться
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navigation',
  data() {
    return {
      mobileMenuOpen: false,
      navItems: [
        { name: 'Главная', path: '/' },
        { name: 'Услуги', path: '/services' },
        { name: 'Портфолио', path: '/portfolio' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Контакты', path: '/contact' }
      ]
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    }
  }
}
</script> 