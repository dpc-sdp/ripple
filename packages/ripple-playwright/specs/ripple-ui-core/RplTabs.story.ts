import { defineComponent, h, ref } from 'vue'
import RplTabs from '../../../ripple-ui-core/src/components/tabs/RplTabs.vue'

type Props = InstanceType<typeof RplTabs>['$props']

export const Default = defineComponent(
  (props: Props) => {
    const calls = ref<unknown[]>([])
    return () => [
      h(RplTabs, { ...props, onToggleTab: (event) => calls.value.push(event) }),
      h('input', {
        type: 'hidden',
        'data-testid': 'toggle-calls',
        value: JSON.stringify(calls.value)
      })
    ]
  },
  { props: ['tabs', 'activeTab', 'mode'] }
)
