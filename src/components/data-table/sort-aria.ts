import { type AriaAttributes } from 'react'
import { type Column } from '@tanstack/react-table'

type SortableColumnState = Pick<
  Column<unknown, unknown>,
  'getCanSort' | 'getIsSorted'
>

export function getAriaSort(
  column: SortableColumnState
): AriaAttributes['aria-sort'] {
  if (!column.getCanSort()) return undefined

  const sorted = column.getIsSorted()
  if (sorted === 'asc') return 'ascending'
  if (sorted === 'desc') return 'descending'
  return 'none'
}
