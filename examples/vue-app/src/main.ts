import { createApp } from 'vue'
import { rplEventBus } from '@dpc-sdp/ripple-ui-core'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.provide('$rplEvent', rplEventBus)
app.use(router)

app.mount('#app')
