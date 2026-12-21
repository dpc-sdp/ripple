import { defineComponent, h } from 'vue'
import RplPrimaryNav from '../../../ripple-ui-core/src/components/primary-nav/RplPrimaryNav.vue'

type Props = InstanceType<typeof RplPrimaryNav>['$props'] & {
  showUserAction?: boolean
}

export const Default = defineComponent(
  (props: Props, { attrs }) =>
    () => {
      const { showUserAction, ...navProps } = props
      return h(
        RplPrimaryNav,
        { ...attrs, ...navProps },
        showUserAction
          ? { userAction: () => h('a', { href: '/login' }, 'Login') }
          : undefined
      )
    },
  { inheritAttrs: false, props: ['primaryLogo', 'items', 'showUserAction'] }
)
