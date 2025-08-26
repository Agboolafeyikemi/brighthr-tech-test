// import { Link, useMatchRoute } from '@tanstack/react-router'
import { TableColumn, TableData } from 'components/table'
import { AbsenceRecord, AbsenceType, Conflict, TableColumnFields } from 'types'
import { EmployeeLink } from './employeeLink'

const absenceTypeMap = {
  SICKNESS: 'Sickness',
  ANNUAL_LEAVE: 'Annual Leave',
  MEDICAL: 'Medical'
}

export const TABLE_COLUMNS: Array<TableColumn<TableColumnFields>> = [
  { headerName: 'Name', field: TableColumnFields.name, sortable: true },
  { headerName: 'Type', field: TableColumnFields.type, sortable: true },
  { headerName: 'Approved', field: TableColumnFields.approved },
  {
    headerName: 'Start Date',
    field: TableColumnFields.startDate,
    sortable: true
  },
  { headerName: 'End Date', field: TableColumnFields.endDate, sortable: true }
]

export function absencesToTableRows(
  absences: AbsenceRecord[],
  conflicts?: Conflict[]
): TableData<TableColumnFields> {
  return absences.map((absence, index) => {
    const startDate = new Date(absence.startDate)
    const endDate = new Date(startDate)
    endDate.setDate(startDate.getDate() + absence.days)

    return {
      id: absence.id,
      data: [
        {
          column: TableColumnFields.name,
          element: (
            <EmployeeLink
              employee={absence.employee}
              conflict={conflicts?.[index]}
            />
          ),
          value: `${absence.employee.firstName} ${absence.employee.lastName}`
        },
        {
          column: TableColumnFields.type,
          element: (
            <>
              {getAbsenceEmoji(absence.absenceType)}
              {absenceTypeMap[absence.absenceType]}
            </>
          ),
          value: absence.absenceType
        },
        {
          column: TableColumnFields.approved,
          element: absence.approved ? 'Yes' : 'No',
          value: absence.approved
        },
        {
          column: TableColumnFields.startDate,
          type: 'date',
          element: startDate.toLocaleDateString('en-GB'),
          value: startDate
        },
        {
          column: TableColumnFields.endDate,
          type: 'date',
          element: endDate.toLocaleDateString('en-GB'),
          value: endDate
        }
      ]
    }
  })
}

function getAbsenceEmoji(type: AbsenceType) {
  switch (type) {
    case 'SICKNESS':
      return (
        <span role="img" aria-label="sneezing face" className="mr-2">
          🤧
        </span>
      )
    case 'ANNUAL_LEAVE':
      return (
        <span role="img" aria-label="palm tree" className="mr-2">
          🌴
        </span>
      )
    case 'MEDICAL':
      return (
        <span role="img" aria-label="stethoscope" className="mr-2">
          🩺
        </span>
      )
    default:
      return ''
  }
}
