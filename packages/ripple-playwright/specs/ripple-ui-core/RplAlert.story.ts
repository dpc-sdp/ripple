import { defineComponent, h, ref } from 'vue'
import RplAlert from '../../../ripple-ui-core/src/components/alert/RplAlert.vue'

type Props = InstanceType<typeof RplAlert>['$props']

export const Default = defineComponent(
  (props: Props) => {
    const dismissed = ref(false)
    return () => [
      h(RplAlert, {
        ...props,
        onDismiss: () => {
          dismissed.value = true
        }
      }),
      h('input', {
        type: 'hidden',
        'data-testid': 'dismissed',
        value: String(dismissed.value)
      })
    ]
  },
  {
    props: [
      'variant',
      'iconName',
      'message',
      'linkText',
      'linkUrl',
      'dismissed',
      'alertId',
      'isDismissible'
    ]
  }
)
