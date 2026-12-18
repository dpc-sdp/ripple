// ***********************************************************
// This example support/component.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
// import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Ensure global styles are loaded
import '@dpc-sdp/ripple-ui-core/style'
import '@dpc-sdp/ripple-ui-core/style/components'
import { plugin, defaultConfig } from '@formkit/vue'

import { mount } from 'cypress/vue'
import { h } from 'vue'
import RplFauxForm from './components/RplFauxForm.vue'
import { rplEventBus } from '@dpc-sdp/ripple-ui-core'
import { RplButton, RplContent, RplIcon } from '@dpc-sdp/ripple-ui-core/vue'
declare global {
  // Cypress's global namespace is the supported augmentation point for Chainable.
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to mount a Vue component.
       * @example cy.mount(MyComponent)
       */
      mount: typeof mount
      mountComponent: typeof mount
    }
  }
}

Cypress.on('uncaught:exception', (err) => {
  // https://stackoverflow.com/a/50387233 Ignore Resize observer loop
  if (err.message.includes('ResizeObserver loop')) {
    return false
  }
})

const globalOptions = {
  components: { RplButton, RplContent, RplIcon },
  provide: { $rplEvent: rplEventBus }
}

Cypress.Commands.add('mount', ((component: any, options: any = {}) => {
  return mount(
    () => {
      return h(RplFauxForm, { component, componentProps: options.props })
    },
    {
      ...options,
      global: {
        ...options.global,
        plugins: [[plugin, defaultConfig], ...(options.global?.plugins || [])],
        components: {
          ...globalOptions.components,
          ...options.global?.components
        },
        provide: { ...globalOptions.provide, ...options.global?.provide }
      }
    }
  )
}) as typeof mount)

// Useful when you don't want the extra form wrapper
Cypress.Commands.add('mountComponent', ((component: any, options: any = {}) => {
  return mount(component, {
    ...options,
    global: {
      ...options.global,
      components: {
        ...globalOptions.components,
        ...options.global?.components
      },
      provide: { ...globalOptions.provide, ...options.global?.provide }
    }
  }).then(({ wrapper }) => {
    return cy.wrap(wrapper).as('vue')
  })
}) as any)

// Example use:
// cy.mount(MyComponent)
// cy.mountComponent(MyComponent)
