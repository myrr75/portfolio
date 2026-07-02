<template>
  <div class="min-h-screen py-20">
    <!-- Заголовок страницы -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
      <div class="text-center">
        <h1 class="text-5xl lg:text-6xl font-bold text-white mb-6">
          Вопросы и <span class="text-purple-400 neon-text">ответы</span>
        </h1>
        <p class="text-gray-400 text-xl max-w-3xl mx-auto">
          Все что нужно знать о работе с нами, условиях и процессе разработки
        </p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Основные вопросы -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <!-- Левая колонка -->
        <div class="space-y-8">
          <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
            <h3 class="text-2xl font-bold text-white mb-4">Как происходит работа?</h3>
            <div class="space-y-4 text-gray-300">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span class="text-white text-sm font-bold">1</span>
                </div>
                <p>Обсуждение проекта и составление технического задания</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span class="text-white text-sm font-bold">2</span>
                </div>
                <p>Создание дизайна и согласование с клиентом</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span class="text-white text-sm font-bold">3</span>
                </div>
                <p>Разработка и тестирование функционала</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span class="text-white text-sm font-bold">4</span>
                </div>
                <p>Запуск проекта и передача клиенту</p>
              </div>
            </div>
          </div>

          <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
            <h3 class="text-2xl font-bold text-white mb-4">Какие условия оплаты?</h3>
            <div class="space-y-4 text-gray-300">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>50% предоплата при начале работы</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>50% перед сдачей проекта</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Оплата через банковский перевод или криптовалюту</p>
              </div>
            </div>
          </div>

          <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
            <h3 class="text-2xl font-bold text-white mb-4">Сколько времени занимает разработка?</h3>
            <div class="space-y-4 text-gray-300">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Лендинг: 3-7 дней</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Корпоративный сайт: 2-4 недели</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Интернет-магазин: 1-2 месяца</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Веб-приложение: от 2 месяцев</p>
                
              </div>
            </div>
          </div>
        </div>

        <!-- Правая колонка -->
        <div class="space-y-8">
          
    

          <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
            <h3 class="text-2xl font-bold text-white mb-4">Гарантии и поддержка</h3>
            <div class="space-y-4 text-gray-300">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Гарантия на работу 3 месяца</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Бесплатная поддержка 1 месяц</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Исправление ошибок в течение гарантии</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Договор и все документы</p>
              </div>
            </div>
          </div>

          <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20">
            <h3 class="text-2xl font-bold text-white mb-4">Дополнительные услуги</h3>
            <div class="space-y-4 text-gray-300">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>SEO-оптимизация</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Настройка рекламы</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Техническая поддержка</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <p>Доработка функционала</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Условия работы -->
      <div class="bg-gray-900/50 backdrop-blur-md rounded-2xl p-8 border border-purple-400/20 mb-20">
        <h2 class="text-3xl font-bold text-white mb-8 text-center">Условия работы</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-6">
            <div>
              <h3 class="text-xl font-bold text-purple-400 mb-4">Общие положения</h3>
              <div class="space-y-3 text-gray-300">
                <p>• Работаем с четкими сроками</p>
                <p>• Все этапы согласовываются с клиентом</p>
                <p>• Используем современные технологии и стандарты</p>
                <p>• Обеспечиваем безопасность и конфиденциальность</p>
              </div>
            </div>

            <div>
              <h3 class="text-xl font-bold text-purple-400 mb-4">Права и обязанности</h3>
              <div class="space-y-3 text-gray-300">
                <p>• Клиент предоставляет необходимые материалы</p>
                <p>• Мы выполняем работу в оговоренные сроки</p>
                <p>• Возможны правки в рамках технического задания</p>
                <p>• Все исходные файлы передаются клиенту</p>
              </div>
            </div>
          </div>

          <div class="space-y-6">
            <div>
              <h3 class="text-xl font-bold text-purple-400 mb-4">Ответственность</h3>
              <div class="space-y-3 text-gray-300">
                <p>• Гарантируем качество выполненной работы</p>
                <p>• Исправляем ошибки в течение гарантийного срока</p>
                <p>• Не несем ответственность за действия клиента</p>
                <p>• Сохраняем резервные копии проектов</p>
              </div>
            </div>

            <div>
              <h3 class="text-xl font-bold text-purple-400 mb-4">Конфиденциальность</h3>
              <div class="space-y-3 text-gray-300">
                <p>• Не разглашаем информацию о проектах</p>
                <p>• Подписываем NDA при необходимости</p>
                <p>• Защищаем персональные данные клиентов</p>
                <p>• Используем безопасные каналы связи</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA секция -->
      <div class="text-center">
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-8">
          Готовы начать <span class="text-purple-400 neon-text">проект</span>?
        </h2>
        <p class="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Свяжитесь с нами в Telegram и обсудим ваш проект
        </p>
        <router-link 
          to="/contact" 
          class="inline-block bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 px-8 py-4 rounded-xl text-white font-bold text-lg criatex-glow hover:scale-105"
        >
          Начать проект
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FAQ'
}
</script> 