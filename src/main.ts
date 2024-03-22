import {createApp} from 'vue'
import {createPinia} from 'pinia'

import VueApexCharts from 'vue3-apexcharts';

import App from './App.vue'
import router from './router'

import 'vue-slider-component/theme/default.css'

import 'preline'
import 'simplebar'

import '@vueup/vue-quill/dist/vue-quill.snow.css';
import '@vueup/vue-quill/dist/vue-quill.bubble.css';

import 'flatpickr/dist/flatpickr.min.css'
import 'dropzone/dist/dropzone.css'
import 'swiper/swiper-bundle.css'
import 'dropzone/dist/dropzone.css'

// import 'nouislider/dist/nouislider.css'
import 'swiper/css/free-mode'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'
import 'swiper/css/pagination'

import '@/assets/css/style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueApexCharts)

app.mount('#app')
