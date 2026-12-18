import type { IRplListItemArray } from '../list/constants'
import type { RplLink } from '../../lib/constants'

export const RplHeaderThemes = ['default', 'reverse', 'neutral'] as const

export interface IRplHeaderLinkExtended extends RplLink {
  title?: string
}

export interface IRplHeaderLinksList {
  title?: string
  items: IRplListItemArray[]
  type?: 'link' | 'button'
  more?: RplLink
}

export type RplHeaderGraphicPlacement = 'top' | 'bottom'
