import { render, screen } from '@testing-library/react'
import { describe, expect, vi } from 'vitest'
import { EmployeeLink } from '../../src/utils/employeeLink'
import { AbsenceRecord, Conflict } from 'types'
import * as router from '@tanstack/react-router'

// Dummy employee
const employee: AbsenceRecord['employee'] = {
  id: 1,
  firstName: 'John',
  lastName: 'Doe'
}
const conflict: Conflict = { conflicts: true }

// Mock Link and useMatchRoute
vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, ...props }: any) => <a {...props}>{children}</a>,
  useMatchRoute: vi.fn(() => () => false)
}))

describe('EmployeeLink', () => {
  test('renders employee name correctly', () => {
    render(<EmployeeLink employee={employee} />)
    expect(screen.getByText('John Doe')).toBeInTheDocument()
  })

  test('renders conflict icon when conflict exists', () => {
    render(<EmployeeLink employee={employee} conflict={conflict} />)
    expect(screen.getByText('❌')).toBeInTheDocument()
  })

  test('applies disabled state and style when route is active', () => {
    // Access the mocked function
    const useMatchRouteMock = vi.mocked(router.useMatchRoute)
    useMatchRouteMock.mockImplementation(() => () => ({
      employeeId: String(employee.id)
    }))

    render(<EmployeeLink employee={employee} />)
    const link = screen.getByText('John Doe').closest('a')

    expect(link).toHaveAttribute('disabled')
    expect(link).toHaveClass('cursor-not-allowed opacity-50')
  })
})
