import { defineComponent, h, type Component } from 'vue'
import RplDataTable from '../../../ripple-ui-core/src/components/data-table/RplDataTable.vue'
import { RplDataTableMixedColumns } from './fixtures/data-table'

type Props = Omit<InstanceType<typeof RplDataTable>['$props'], 'columns'> & {
  columns?: InstanceType<typeof RplDataTable>['$props']['columns']
  mixedColumns?: boolean
}

export const Default = defineComponent(
  (props: Props, { attrs }) =>
    () => {
      const { mixedColumns, ...tableProps } = props
      // The mixed fixture uses a Vue component where the table's column type only allows a string.
      return h(RplDataTable as Component, {
        ...attrs,
        ...tableProps,
        columns: mixedColumns
          ? RplDataTableMixedColumns
          : (tableProps.columns ?? [])
      })
    },
  {
    inheritAttrs: false,
    props: [
      'columns',
      'items',
      'showExtraContent',
      'headingType',
      'orientation',
      'mixedColumns'
    ]
  }
)
