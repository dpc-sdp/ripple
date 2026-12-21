/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // eslint-disable-next-line
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module '@dpc-sdp/ripple-ui-core/vue'
declare module '@dpc-sdp/ripple-ui-maps/plugin'
declare module '@dpc-sdp/ripple-ui-core/style'
declare module '@dpc-sdp/ripple-ui-core/style/components'
