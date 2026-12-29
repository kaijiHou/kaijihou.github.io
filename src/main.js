import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import '@fontsource-variable/dm-sans'
import './style.css'
import './product.css'

const app = createApp(App)
app.use(router)
router.isReady().then(() => app.mount('#app'))
