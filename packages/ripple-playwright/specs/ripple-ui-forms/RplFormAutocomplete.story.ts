import { defineComponent, h, ref } from 'vue'
import AutocompleteWrapper from '../../playwright/AutocompleteWrapper.vue'

type Props = InstanceType<typeof AutocompleteWrapper>['$props']

export const Default = defineComponent(
  (props: Props, { attrs }) => {
    const changes = ref<unknown[]>([])
    const selections = ref<unknown[]>([])
    const actions = ref(0)
    return () => [
      h(AutocompleteWrapper, {
        ...attrs,
        ...props,
        onOnChange: (value: unknown) => changes.value.push(value),
        onOnSelectOption: (value: unknown) => selections.value.push(value),
        onOnActionClick: () => {
          actions.value++
        }
      }),
      h('input', {
        type: 'hidden',
        'data-testid': 'change-calls',
        value: JSON.stringify(changes.value)
      }),
      h('input', {
        type: 'hidden',
        'data-testid': 'select-calls',
        value: JSON.stringify(selections.value)
      }),
      h('input', {
        type: 'hidden',
        'data-testid': 'action-calls',
        value: String(actions.value)
      })
    ]
  },
  {
    inheritAttrs: false,
    props: [
      'id',
      'labelId',
      'placeholder',
      'showNoResults',
      'isFreeText',
      'disabled',
      'iconPosition',
      'showAction',
      'actionLabel',
      'customScenario'
    ]
  }
)
