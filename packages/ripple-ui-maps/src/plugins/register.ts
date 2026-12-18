import OpenLayersMap from 'vue3-openlayers'
import 'vue3-openlayers/vue3-openlayers.css'

export default function registerRplMapsPlugin(vueApp, config) {
  vueApp.use(OpenLayersMap, {
    debug: false,
    ...config
  })
}
