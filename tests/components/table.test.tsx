import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, test, expect } from 'vitest'
import { Table, TableData, TableColumn } from '../../src/components/table'

const columns: TableColumn<'name' | 'date' | 'status'>[] = [
  { headerName: 'Name', field: 'name', sortable: true },
  { headerName: 'Date', field: 'date', sortable: true },
  { headerName: 'Status', field: 'status', sortable: false }
]

const data: TableData<'name' | 'date' | 'status'> = [
  {
    id: 1,
    data: [
      { column: 'name', element: 'Alice', value: 'Alice' },
      { column: 'date', element: '2024-01-01', value: new Date('2024-01-01') },
      { column: 'status', element: 'Present', value: 'Present' }
    ]
  },
  {
    id: 2,
    data: [
      { column: 'name', element: 'Bob', value: 'Bob' },
      { column: 'date', element: '2024-01-02', value: new Date('2024-01-02') },
      { column: 'status', element: 'Absent', value: 'Absent' }
    ]
  }
]

describe('Table component', () => {
  test('renders correctly', () => {
    render(<Table tableData={data} tableColumns={columns} />)
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
  })
})
