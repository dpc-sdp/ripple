import { defineComponent, h, ref } from 'vue'
import RplSearchBar from '../../../ripple-ui-core/src/components/search-bar/RplSearchBar.vue'

type Props = InstanceType<typeof RplSearchBar>['$props'] & {
  customSuggestion?: boolean
}

export const Default = defineComponent(
  (props: Props, { attrs }) => {
    const changes = ref<unknown[]>([])
    const submissions = ref<unknown[]>([])
    return () => {
      const { customSuggestion, ...searchProps } = props
      return [
        h(
          RplSearchBar,
          {
            ...attrs,
            ...searchProps,
            'onUpdate:inputValue': (value) => changes.value.push(value),
            onSubmit: (event) => submissions.value.push(event)
          },
          customSuggestion
            ? { suggestion: () => h('div', 'test - rip') }
            : undefined
        ),
        h('input', {
          type: 'hidden',
          'data-testid': 'changes',
          value: JSON.stringify(changes.value)
        }),
        h('input', {
          type: 'hidden',
          'data-testid': 'submissions',
          value: JSON.stringify(submissions.value)
        })
      ]
    }
  },
  {
    inheritAttrs: false,
    props: ['id', 'suggestions', 'submitOnSuggestionOnly', 'customSuggestion']
  }
)
