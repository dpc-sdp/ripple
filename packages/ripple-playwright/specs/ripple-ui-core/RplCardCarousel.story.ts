import { defineComponent, h } from 'vue'
import RplCardCarousel from '../../../ripple-ui-core/src/components/card-carousel/RplCardCarousel.vue'
import RplPromoCard from '../../../ripple-ui-core/src/components/card/RplPromoCard.vue'

type Props = InstanceType<typeof RplCardCarousel>['$props'] & {
  slotItems?: { type?: string; title?: string }[]
}

export const Default = defineComponent(
  (props: Props, { attrs }) =>
    () => {
      const { slotItems, ...carouselProps } = props
      return h(
        RplCardCarousel,
        { ...attrs, ...carouselProps },
        slotItems
          ? {
              default: () =>
                slotItems.map((item) =>
                  h(RplPromoCard, {
                    type: item.type,
                    title: `${item.title} slot`
                  })
                )
            }
          : undefined
      )
    },
  { inheritAttrs: false, props: ['items', 'perView', 'slotItems'] }
)
