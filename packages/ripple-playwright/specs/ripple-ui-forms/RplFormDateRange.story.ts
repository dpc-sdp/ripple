import { defineComponent, h, ref } from 'vue'
import RplFormDateRange from '../../../ripple-ui-forms/src/components/RplFormDateRange/RplFormDateRange.vue'

type Props = Omit<InstanceType<typeof RplFormDateRange>['$props'], 'onChange'>

export const Default = defineComponent(
  (props: Props, { attrs }) => {
    const calls = ref<unknown[]>([])
    return () => [
      h(RplFormDateRange, {
        ...attrs,
        ...props,
        onChange: (value: unknown) => calls.value.push(value)
      }),
      h('input', {
        type: 'hidden',
        'data-testid': 'change-calls',
        value: JSON.stringify(calls.value)
      })
    ]
  },
  {
    inheritAttrs: false,
    props: [
      'id',
      'name',
      'label',
      'fromLabel',
      'toLabel',
      'value',
      'min',
      'max',
      'dateFormat'
    ]
  }
)
