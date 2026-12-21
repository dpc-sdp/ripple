import {
  createApp,
  h,
  nextTick,
  shallowRef,
  type App,
  type Component
} from 'vue'
import {
  RplLink,
  RplImg,
  RplIcon,
  RplButton,
  RplContent,
  RplTextLink,
  RplPromoCard
} from '../../ripple-ui-core/src/components'
import '../../ripple-ui-core/src/styles'
import registerRplFormPlugin from '../../ripple-ui-forms/src/register'
import registerRplMapsPlugin from '../../ripple-ui-maps/src/plugins/register'
import MapWrapper from '../playwright/MapWrapper.vue'
import Wrapper from '../playwright/Wrapper.vue'

const modules = import.meta.glob<Record<string, Component>>(
  '../specs/**/*.story.ts',
  {
    eager: true
  }
)
const story = shallowRef<Component | null>(null)
const props = shallowRef<Record<string, unknown>>({})
let app: App | undefined

declare global {
  interface Window {
    mount: (params: {
      story: string
      props?: Record<string, unknown>
    }) => Promise<void>
    unmount: () => Promise<void>
  }
}

window.mount = async ({ story: id, props: nextProps }) => {
  const separator = id.lastIndexOf('/')
  const file = id.slice(0, separator)
  const name = id.slice(separator + 1)
  const module = modules[`../specs/${file}.story.ts`]
  if (separator < 0 || !module || !name) throw new Error(`Unknown story: ${id}`)
  const component = module[name]
  if (!component) throw new Error(`Unknown story: ${id}`)

  story.value = component
  props.value = nextProps ?? {}
  if (!app) {
    app = createApp({
      render: () =>
        h(Wrapper, null, {
          default: () => (story.value ? h(story.value, props.value) : null)
        })
    })
    app.config.errorHandler = (error) => {
      throw error
    }
    for (const [name, component] of Object.entries({
      RplLink,
      RplImg,
      RplIcon,
      RplButton,
      RplContent,
      RplTextLink,
      RplPromoCard,
      MapWrapper
    })) {
      app.component(name, component)
    }
    registerRplFormPlugin(app)
    registerRplMapsPlugin(app, {})
    app.mount('#root')
  }
  await nextTick()
}

window.unmount = async () => {
  app?.unmount()
  app = undefined
  story.value = null
}
