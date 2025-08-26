import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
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
  },
  {
    id: 3,
    data: [
      { column: 'name', element: 'Charlie', value: 'Charlie' },
      { column: 'date', element: '2023-12-31', value: new Date('2023-12-31') },
      { column: 'status', element: 'Present', value: 'Present' }
    ]
  }
]

const numericData: TableData<'name' | 'score' | 'status'> = [
  {
    id: 1,
    data: [
      { column: 'name', element: 'Alice', value: 'Alice' },
      { column: 'score', element: '85', value: 85 },
      { column: 'status', element: 'Pass', value: 'Pass' }
    ]
  },
  {
    id: 2,
    data: [
      { column: 'name', element: 'Bob', value: 'Bob' },
      { column: 'score', element: '92', value: 92 },
      { column: 'status', element: 'Pass', value: 'Pass' }
    ]
  },
  {
    id: 3,
    data: [
      { column: 'name', element: 'Charlie', value: 'Charlie' },
      { column: 'score', element: '78', value: 78 },
      { column: 'status', element: 'Fail', value: 'Fail' }
    ]
  }
]

const numericColumns: TableColumn<'name' | 'score' | 'status'>[] = [
  { headerName: 'Name', field: 'name', sortable: true },
  { headerName: 'Score', field: 'score', sortable: true },
  { headerName: 'Status', field: 'status', sortable: false }
]

describe('Table component', () => {
  test('renders correctly', () => {
    render(<Table tableData={data} tableColumns={columns} />)
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
    expect(screen.getByText('Charlie')).toBeInTheDocument()
  })

  test('renders column headers correctly', () => {
    render(<Table tableData={data} tableColumns={columns} />)

    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Date')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
  })

  test('sorts string data correctly when column header is clicked', () => {
    render(<Table tableData={data} tableColumns={columns} />)

    const nameHeader = screen.getByText('Name')

    // Initial order should be Alice, Bob, Charlie
    const rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('Alice')
    expect(rows[2]).toHaveTextContent('Bob')
    expect(rows[3]).toHaveTextContent('Charlie')

    // Click to sort ascending (A-Z)
    fireEvent.click(nameHeader)
    const rowsAfterFirstClick = screen.getAllByRole('row')
    expect(rowsAfterFirstClick[1]).toHaveTextContent('Alice')
    expect(rowsAfterFirstClick[2]).toHaveTextContent('Bob')
    expect(rowsAfterFirstClick[3]).toHaveTextContent('Charlie')

    // Click again to sort descending (Z-A)
    fireEvent.click(nameHeader)
    const rowsAfterSecondClick = screen.getAllByRole('row')
    expect(rowsAfterSecondClick[1]).toHaveTextContent('Charlie')
    expect(rowsAfterSecondClick[2]).toHaveTextContent('Bob')
    expect(rowsAfterSecondClick[3]).toHaveTextContent('Alice')
  })

  test('sorts numeric data correctly when column header is clicked', () => {
    render(<Table tableData={numericData} tableColumns={numericColumns} />)

    const scoreHeader = screen.getByText('Score')

    // Click to sort ascending (low to high)
    fireEvent.click(scoreHeader)
    const rowsAfterFirstClick = screen.getAllByRole('row')
    expect(rowsAfterFirstClick[1]).toHaveTextContent('Charlie') // 78
    expect(rowsAfterFirstClick[2]).toHaveTextContent('Alice') // 85
    expect(rowsAfterFirstClick[3]).toHaveTextContent('Bob') // 92

    // Click again to sort descending (high to low)
    fireEvent.click(scoreHeader)
    const rowsAfterSecondClick = screen.getAllByRole('row')
    expect(rowsAfterSecondClick[1]).toHaveTextContent('Bob') // 92
    expect(rowsAfterSecondClick[2]).toHaveTextContent('Alice') // 85
    expect(rowsAfterSecondClick[3]).toHaveTextContent('Charlie') // 78
  })

  test('sorts date data correctly when column header is clicked', () => {
    render(<Table tableData={data} tableColumns={columns} />)

    const dateHeader = screen.getByText('Date')

    // Click to sort ascending (earliest to latest)
    fireEvent.click(dateHeader)
    const rowsAfterFirstClick = screen.getAllByRole('row')
    expect(rowsAfterFirstClick[1]).toHaveTextContent('Charlie') // 2023-12-31
    expect(rowsAfterFirstClick[2]).toHaveTextContent('Alice') // 2024-01-01
    expect(rowsAfterFirstClick[3]).toHaveTextContent('Bob') // 2024-01-02

    // Click again to sort descending (latest to earliest)
    fireEvent.click(dateHeader)
    const rowsAfterSecondClick = screen.getAllByRole('row')
    expect(rowsAfterSecondClick[1]).toHaveTextContent('Bob') // 2024-01-02
    expect(rowsAfterSecondClick[2]).toHaveTextContent('Alice') // 2024-01-01
    expect(rowsAfterSecondClick[3]).toHaveTextContent('Charlie') // 2023-12-31
  })

  test('non-sortable columns do not change table order when clicked', () => {
    render(<Table tableData={data} tableColumns={columns} />)

    const statusHeader = screen.getByText('Status')

    // Get initial order
    const initialRows = screen.getAllByRole('row')
    const initialOrder = [
      initialRows[1].textContent,
      initialRows[2].textContent,
      initialRows[3].textContent
    ]

    // Click on non-sortable column
    fireEvent.click(statusHeader)

    // Order should remain the same
    const rowsAfterClick = screen.getAllByRole('row')
    const orderAfterClick = [
      rowsAfterClick[1].textContent,
      rowsAfterClick[2].textContent,
      rowsAfterClick[3].textContent
    ]

    expect(orderAfterClick).toEqual(initialOrder)
  })

  test('sorts data correctly when passed a default sort', () => {
    const defaultSort = { key: 'name' as const, direction: 'desc' as const }
    render(
      <Table
        tableData={data}
        tableColumns={columns}
        defaultSort={defaultSort}
      />
    )

    // Should be sorted by name descending initially
    const rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('Charlie')
    expect(rows[2]).toHaveTextContent('Bob')
    expect(rows[3]).toHaveTextContent('Alice')
  })

  test('non-sortable columns show appropriate indicators', () => {
    render(<Table tableData={data} tableColumns={columns} />)

    const statusHeader = screen.getByText('Status').closest('th')

    // Non-sortable column should not have sort indicators
    expect(statusHeader).toHaveTextContent('Status')
    expect(statusHeader).not.toHaveTextContent('↑')
    expect(statusHeader).not.toHaveTextContent('↓')
  })

  test('applies correct CSS classes for sortable and non-sortable headers', () => {
    render(<Table tableData={data} tableColumns={columns} />)

    const nameHeader = screen.getByText('Name').closest('th')
    const statusHeader = screen.getByText('Status').closest('th')

    // Sortable header should have cursor-pointer class
    expect(nameHeader).toHaveClass('cursor-pointer')

    // Non-sortable header should not have cursor-pointer class
    expect(statusHeader).not.toHaveClass('cursor-pointer')
  })
})
