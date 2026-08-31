import { describe, expect, it } from 'vitest'
import { getAriaSort } from './sort-aria'

describe('getAriaSort', () => {
  it.each([
    { canSort: false, sorted: false, expected: undefined },
    { canSort: true, sorted: false, expected: 'none' },
    { canSort: true, sorted: 'asc', expected: 'ascending' },
    { canSort: true, sorted: 'desc', expected: 'descending' },
  ] as const)(
    'maps canSort=$canSort and sorted=$sorted to $expected',
    ({ canSort, sorted, expected }) => {
      expect(
        getAriaSort({
          getCanSort: () => canSort,
          getIsSorted: () => sorted,
        })
      ).toBe(expected)
    }
  )
})
