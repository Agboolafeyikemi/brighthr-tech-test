import { describe, expect } from 'vitest'
import {
  absencesToTableRows,
  TABLE_COLUMNS
} from '../../src/utils/absenceTableRows'

import { AbsenceRecord, TableColumnFields } from 'types'

const mockAbsences: AbsenceRecord[] = [
  {
    id: 1,
    employee: { id: '1', firstName: 'John', lastName: 'Doe' },
    absenceType: 'SICKNESS',
    startDate: new Date('2024-01-01'),
    days: 3,
    approved: true
  },
  {
    id: 2,
    employee: { id: '2', firstName: 'Jane', lastName: 'Smith' },
    absenceType: 'ANNUAL_LEAVE',
    startDate: new Date('2024-01-02'),
    days: 5,
    approved: false
  }
]


describe('absencesToTableData', () => {
  test('returns the correct amount of rows', () => {
    const result = absencesToTableRows(mockAbsences)
    expect(result).toHaveLength(2)
    expect(result[0].data).toHaveLength(TABLE_COLUMNS.length)
  })


  test('formats dates correctly', () => {
    // Start date
    const result = absencesToTableRows(mockAbsences)
    const startDateCell = result[0].data.find(
      (row) => row.column === TableColumnFields.startDate
    )

    const startDateCell2 = result[1].data.find(
      (row) => row.column === TableColumnFields.startDate
    )

    assert(startDateCell, 'startDateCell is undefined')
    assert(startDateCell2, 'startDateCell2 is undefined')

    expect(startDateCell.element).toBe('01/01/2024')
    expect(startDateCell2.element).toBe('02/01/2024')

    // End date
    const endDateCell = result[0].data.find(
      (row) => row.column === TableColumnFields.endDate
    )

    const endDateCell2 = result[1].data.find(
      (row) => row.column === TableColumnFields.endDate
    )

    assert(endDateCell, 'endDateCell is undefined')
    assert(endDateCell2, 'endDateCell2 is undefined')

    expect(endDateCell.element).toBe('04/01/2024')
    expect(endDateCell2.element).toBe('07/01/2024')
  })
})
