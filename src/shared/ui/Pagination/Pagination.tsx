import React from 'react'
import styles from './Pagination.module.css'
import { clsx } from '../../utils/clsx'

interface PaginationProps {
  page: number
  total: number
  pageSize: number
  onChange: (page: number) => void
  className?: string
}

export const Pagination: React.FC<PaginationProps> = ({
  page,
  total,
  pageSize,
  onChange,
  className,
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  const pages: number[] = []
  const showPages = 5
  let start = Math.max(1, page - Math.floor(showPages / 2))
  const end = Math.min(totalPages, start + showPages - 1)
  if (end - start + 1 < showPages) {
    start = Math.max(1, end - showPages + 1)
  }
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return (
    <div className={clsx(styles.pagination, className)}>
      <span className={styles.info}>
        Показано {from}-{to} из {total}
      </span>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={page <= 1}
        >
          ←
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={clsx(styles.pageBtn, p === page ? styles.pageBtnActive : undefined)}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          className={styles.arrow}
          onClick={() => onChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
        >
          →
        </button>
      </div>
    </div>
  )
}
