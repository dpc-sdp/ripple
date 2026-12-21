import { defineComponent, h, type PropType } from 'vue'
import RplAccordion from '../../../ripple-ui-core/src/components/accordion/RplAccordion.vue'
import type { AccordionItem } from '../../../ripple-ui-core/src/components/accordion/constants'
import items from './fixtures/accordion'

export const Default = defineComponent({
  props: {
    id: { type: String, default: '1234' },
    items: { type: Array as PropType<AccordionItem[]>, default: () => items },
    numbered: { type: Boolean, default: false },
    displayToggleAll: { type: Boolean, default: true }
  },
  setup: (props) => () => h(RplAccordion, { title: 'Title', ...props })
})
