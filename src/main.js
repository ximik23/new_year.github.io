import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';


const app = createApp(App)

app.use(router)
app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
  license: 'eyJpZCI6ImEzNjRkOGFjLWIxNTQtNGM3Yi04ZjRiLTYzMTgxMTRlYzhiMCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODUxNTMwNjEsImV4cCI6MTgxNjY4OTA2MX0.WiMVpjrZNYgwWoUQ8rCo5afdUJNPvN_QMoDtOjG0a5vWbXafM1bCHgsBGj4So0WvjCWGXQ03V_0K3NlJVm48Dw'
})

app.mount('#app')
