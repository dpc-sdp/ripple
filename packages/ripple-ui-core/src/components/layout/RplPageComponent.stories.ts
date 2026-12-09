import type { Meta, StoryObj } from '@storybook/vue3'
import RplAccordion from '../accordion/RplAccordion.vue'
import RplAccordionItem from '../accordion/RplAccordionItem.vue'
import RplPageComponent from './RplPageComponent.vue'

export default {
  title: 'Core/Layout/PageComponent',
  component: RplPageComponent,
  args: {
    title: 'This is a sample header. A really really super long extra stretched out sample header. Not what you would normally put in any normal sample header.'
  }
} satisfies Meta<typeof RplPageComponent>

type Story = StoryObj<typeof RplPageComponent>

export const WithContent: Story = {
  args: {
    id: 'with-content'
  },
  render: (args: any) => ({
    components: { RplPageComponent, RplAccordion, RplAccordionItem },
    setup() {
      return { args }
    },
    template: `
      <RplPageComponent v-bind="args">
        <RplAccordion id="accordion">
          <RplAccordionItem id="item1">
            <template #title>Title content here</template>
            <p>Body content here</p>
          </RplAccordionItem>
        </RplAccordion>
      </RplPageComponent>
    `
  })
}
