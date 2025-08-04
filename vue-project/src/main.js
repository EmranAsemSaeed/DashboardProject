// import { createApp } from 'vue'
// import App from './App.vue'
// import router from './router'
// import store from './store'
// import './assets/tailwind.css'

// import '@fortawesome/fontawesome-free/css/all.min.css'

// createApp(App)
//   .use(store)
//   .use(router)
//   .mount('#app')

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import './assets/tailwind.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

// تفعيل الوضع الداكن مبكراً قبل إنشاء التطبيق
const savedDarkMode = localStorage.getItem('darkMode') === 'true'
if (savedDarkMode) {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}

createApp(App)
  .use(store)
  .use(router)
  .mount('#app')
