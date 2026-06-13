import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { fa } from 'vuetify/locale'

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    locale:{
      locale: 'fa',
      rtl: {
        fa: true,
      }
    }
    // ... your configuration
  })
  app.vueApp.use(vuetify)
})