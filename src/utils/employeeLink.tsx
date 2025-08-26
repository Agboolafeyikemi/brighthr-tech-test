import { Link, useMatchRoute } from '@tanstack/react-router'
import { AbsenceRecord, Conflict } from 'types'

export function EmployeeLink({
  employee,
  conflict
}: {
  employee: AbsenceRecord['employee']
  conflict?: Conflict
}) {
  const matchRoute = useMatchRoute()
  const match = matchRoute({ to: '/employees/$employeeId' })
  const isActive = match !== false && match.employeeId === String(employee.id)

  return (
    <Link
      to="/employees/$employeeId"
      params={{ employeeId: employee.id }}
      disabled={isActive}
      className={isActive ? 'cursor-not-allowed opacity-50' : ''}
    >
      {employee.firstName} {employee.lastName}
      {conflict?.conflicts && (
        <span
          aria-label="Conflict"
          title="Conflict"
          className="cursor-help select-none ml-1"
        >
          ❌
        </span>
      )}
    </Link>
  )
}
