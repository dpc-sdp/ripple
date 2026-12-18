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

import { mount } from 'cypress/vue'
import { h } from 'vue'
import { RplIconSprite, RplLink, RplImg } from '@dpc-sdp/ripple-ui-core/vue'
// Ensure global styles are loaded
import '@dpc-sdp/ripple-ui-core/style'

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
    }
  }
}

const RplAppWrapper = {
  components: { RplIconSprite },
  template: `<div style="margin: 1rem;">
    <RplIconSprite style="display: none;" />
    <slot></slot>
  </div>`
}

Cypress.Commands.add('mount', ((component: any, options: any = {}) => {
  return mount(
    () => {
      return h(RplAppWrapper, null, () =>
        h(component, { ...options.props }, { ...options.slots })
      )
    },
    {
      global: {
        components: { RplLink, RplImg }
      }
    }
  )
}) as typeof mount)

// Example use:
// cy.mount(MyComponent)
