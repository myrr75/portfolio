<template>
  <div class="min-h-screen py-20">
    <!-- Заголовок страницы -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
      <div class="text-center">
        <h1 class="text-5xl lg:text-6xl font-bold text-white mb-6">
          Свяжитесь с <span class="text-purple-400 neon-text">нами</span>
        </h1>
        <p class="text-gray-400 text-xl max-w-3xl mx-auto">
          Готовы начать проект? Свяжитесь с нами любым удобным способом
        </p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Контактная информация -->
        <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
          <h2 class="text-3xl font-bold text-white mb-8">Свяжитесь с нами</h2>
          
          <div class="space-y-6">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div>
                <p class="text-purple-400 font-semibold">💬 Основная коммуникация</p>
                <p class="text-white text-lg">Telegram канал</p>
                <p class="text-gray-400 text-sm">Быстрые ответы и удобное общение</p>
              </div>
            </div>

            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <div>
                <p class="text-purple-400 font-semibold">Телефон</p>
                <p class="text-white text-lg">+7 (XXX) XXX-XX-XX</p>
                <p class="text-gray-400 text-sm">Пн-Пт: 9:00 - 18:00</p>
              </div>
            </div>

            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <div>
                <p class="text-purple-400 font-semibold">Telegram</p>
                <p class="text-white text-lg">@criatex_support</p>
                <p class="text-gray-400 text-sm">Основной канал связи</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Форма обратной связи -->
        <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20 flex flex-col">
          <h2 class="text-3xl font-bold text-white mb-8">Отправить сообщение</h2>
          
          <form ref="contactForm" @submit.prevent="submitForm" class="space-y-6 flex-1 flex flex-col">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="name" class="block text-white font-medium mb-2">Имя</label>
                <input 
                  type="text" 
                  id="name" 
                  v-model="form.name"
                  class="w-full px-4 py-3 bg-gray-800/50 border border-purple-400/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                  placeholder="Ваше имя"
                  required
                >
              </div>
              
              <div>
                <label for="telegram" class="block text-white font-medium mb-2">Telegram</label>
                <input 
                  type="text" 
                  id="telegram" 
                  v-model="form.telegram"
                  class="w-full px-4 py-3 bg-gray-800/50 border border-purple-400/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                  placeholder="@ваш_ник"
                  required
                >
              </div>
            </div>

            <div>
              <label for="subject" class="block text-white font-medium mb-2">Тема</label>
              <input 
                type="text" 
                id="subject" 
                v-model="form.subject"
                class="w-full px-4 py-3 bg-gray-800/50 border border-purple-400/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                placeholder="Тема сообщения"
                required
              >
            </div>

            <div class="flex-1">
              <label for="message" class="block text-white font-medium mb-2">Сообщение</label>
              <textarea 
                id="message" 
                v-model="form.message"
                rows="6"
                class="w-full px-4 py-3 bg-gray-800/50 border border-purple-400/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300 resize-none h-full"
                placeholder="Расскажите о вашем проекте..."
                required
              ></textarea>
            </div>

            <div class="pt-8">
              <button 
                type="submit"
                class="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 py-4 px-6 rounded-xl text-white font-bold text-lg criatex-glow hover:scale-105"
              >
                Отправить сообщение
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Модальное окно благодарности -->
      <div v-if="showThankYouModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div class="bg-gray-900/95 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20 max-w-md mx-4 animate-on-scroll-scale">
          <div class="text-center">
            <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Спасибо!</h3>
            <p class="text-gray-300 mb-6">Скоро мы с вами свяжемся в Telegram</p>
            <button 
              @click="closeThankYouModal"
              class="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 px-6 py-3 rounded-xl text-white font-bold criatex-glow hover:scale-105"
            >
              Отлично!
            </button>
          </div>
        </div>
      </div>

      <!-- Социальные сети -->
      <div class="mt-12">
        <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
          <h2 class="text-3xl font-bold text-white mb-8">Социальные сети</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <a href="#" class="flex items-center space-x-3 p-4 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-white font-bold">Twitter</h3>
                <p class="text-gray-400 text-sm">@criatex_studio</p>
              </div>
            </a>

            <a href="#" class="flex items-center space-x-3 p-4 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-white font-bold">Telegram</h3>
                <p class="text-gray-400 text-sm">@criatex_support</p>
              </div>
            </a>

            <a href="#" class="flex items-center space-x-3 p-4 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-white font-bold">Pinterest</h3>
                <p class="text-gray-400 text-sm">criatex_design</p>
              </div>
            </a>

            <a href="#" class="flex items-center space-x-3 p-4 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-white font-bold">LinkedIn</h3>
                <p class="text-gray-400 text-sm">criatex-studio</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <!-- Карта -->
      <div class="mt-20">
        <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
          <h2 class="text-3xl font-bold text-white mb-8 text-center">Наше местоположение</h2>
          <div class="w-full h-96 bg-gray-800/50 rounded-xl flex items-center justify-center">
            <div class="text-center">
              <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <p class="text-gray-400">Карта будет добавлена позже</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


  <script>
export default {
  name: 'Contact',
  data() {
    return {
      form: {
        name: '',
        telegram: '',
        subject: '',
        message: ''
      },
      showThankYouModal: false
    }
  },
  mounted() {
    // Автозаполнение из query-параметров
    const subject = this.$route.query.subject
    const message = this.$route.query.message
    if (subject) this.form.subject = subject
    if (message) this.form.message = message
    // Автоскролл к форме на мобильных
    if ((subject || message) && window.innerWidth <= 640 && this.$refs.contactForm) {
      setTimeout(() => {
        this.$refs.contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    }
  },
  methods: {
    submitForm() {
      // Здесь будет логика отправки формы
      console.log('Форма отправлена:', this.form)
      // Очистка формы
      this.form = {
        name: '',
        telegram: '',
        subject: '',
        message: ''
      }
      // Показываем модальное окно
      this.showThankYouModal = true
    },
    closeThankYouModal() {
      this.showThankYouModal = false
    }
  }
}
</script>
 