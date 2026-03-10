import React from 'react'
import styles from './Table.module.css'
import { clsx } from '../../utils/clsx'

interface TableProps {
  children: React.ReactNode
  className?: string
}

export const Table: React.FC<TableProps> = ({ children, className }) => {
  return <table className={clsx(styles.table, className)}>{children}</table>
}

interface TableHeaderProps {
  children: React.ReactNode
  className?: string
}

export const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => {
  return <thead className={clsx(styles.thead, className)}>{children}</thead>
}

interface TableBodyProps {
  children: React.ReactNode
  className?: string
}

export const TableBody: React.FC<TableBodyProps> = ({ children, className }) => {
  return <tbody className={clsx(styles.tbody, className)}>{children}</tbody>
}

interface TableRowProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export const TableRow: React.FC<TableRowProps> = ({ children, className, onClick }) => {
  return (
    <tr className={clsx(styles.tr, className)} onClick={onClick}>
      {children}
    </tr>
  )
}

interface TableHeadProps {
  children: React.ReactNode
  className?: string
}

export const TableHead: React.FC<TableHeadProps> = ({ children, className }) => {
  return <th className={clsx(styles.th, className)}>{children}</th>
}

interface TableCellProps {
  children: React.ReactNode
  className?: string
}

export const TableCell: React.FC<TableCellProps> = ({ children, className }) => {
  return <td className={clsx(styles.td, className)}>{children}</td>
}
