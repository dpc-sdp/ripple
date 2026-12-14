import { defineComponent, h } from 'vue'
import RplLinkList from '../../../ripple-ui-core/src/components/link-list/RplLinkList.vue'
import RplLinkListItem from '../../../ripple-ui-core/src/components/link-list/RplLinkListItem.vue'

export const Default = defineComponent(
  (props: { content?: string }) => () =>
    h(
      RplLinkList,
      null,
      props.content ? { default: () => props.content } : undefined
    ),
  { props: ['content'] }
)

export const Item = defineComponent(
  (props: { url: string; content: string }) => () =>
    h(RplLinkListItem, { url: props.url }, { default: () => props.content }),
  { props: ['url', 'content'] }
)
