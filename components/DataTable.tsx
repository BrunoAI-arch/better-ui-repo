'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'

interface Column<T> {
  key: keyof T | string
  header: string
  render?: (item: T) => React.ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-muted-foreground">No data available</p>
      </div>
    )
  }

  return (
    <div className="glass-card rounded-2xl border border-border/50 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border/50">
            {columns.map((column) => (
              <TableHead key={String(column.key)} className="text-muted-foreground">{column.header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item, index) => (
            <TableRow key={index} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
              {columns.map((column) => (
                <TableCell key={String(column.key)} className="text-foreground">
                  {column.render
                    ? column.render(item)
                    : String(item[column.key] ?? '')}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

