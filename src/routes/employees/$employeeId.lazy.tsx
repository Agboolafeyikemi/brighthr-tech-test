import { useQuery } from '@tanstack/react-query'
import { createLazyFileRoute, useNavigate } from '@tanstack/react-router'
import { getAbsences } from 'api'
import { Table } from 'components/table'
import Page from 'components/page'
import PageTitle from 'components/page-title'
import { absencesToTableRows, TABLE_COLUMNS } from 'utils/absenceTableRows'

// Todo: In future I might use the Tan Router loader method
export const Route = createLazyFileRoute('/employees/$employeeId')({
  component: RouteComponent
})

function RouteComponent() {
  const { employeeId } = Route.useParams()
  const navigate = useNavigate()

  const { data, isError, isLoading } = useQuery({
    queryKey: ['absences'],
    queryFn: getAbsences
  })

  // This would be a reusable error component, or handled by a global error boundary/toast etc.
  if (isError) {
    return (
      <div className="flex h-screen flex-1 items-center justify-center">
        Error fetching data
      </div>
    )
  }

  // This would be a reusable loader component
  if (isLoading || !data) {
    return (
      <div className="flex h-screen flex-1 items-center justify-center">
        Loading...
      </div>
    )
  }

  const employeeAbsences = data.filter(
    (absence) => absence.employee.id === employeeId
  )

  const employee = employeeAbsences[0]

  return (
    <Page>
      <div className="mb-4">
        <button
          className="text-blue-500 hover:text-blue-700"
          onClick={() => navigate({ to: '/' })} // navigate back to index route
        >
          ← Return to all Absences List
        </button>
      </div>
      <PageTitle>
        {employee.employee.firstName} {employee.employee.lastName}
      </PageTitle>

      <Table
        tableData={absencesToTableRows(
          employeeAbsences,
          undefined
          // `/employees${employeeId}`
        )}
        tableColumns={TABLE_COLUMNS}
      />
    </Page>
  )
}
