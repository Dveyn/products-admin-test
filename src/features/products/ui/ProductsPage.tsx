import React, { useEffect, useMemo, useState, useRef } from 'react'
import { Input, Checkbox, Button, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Pagination } from '../../../shared/ui'
import { useProductsStore, type SortField } from '../store/products.store'
import type { Product } from '../api/products.types'
import { AddProductModal } from './AddProductModal'
import { clsx } from '../../../shared/utils/clsx'
import styles from './ProductsPage.module.css'
import searchIcon from '../../../assets/search.png'
import refreshIcon from '../../../assets/refresh.svg'
import addIcon from '../../../assets/add.svg'
import plusIcon from '../../../assets/plus.svg'
import dotsIcon from '../../../assets/dots.svg'

const LOW_RATING = 3
const SEARCH_DEBOUNCE_MS = 350

function formatPrice(value: number): string {
  return new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
}

function sortProducts(items: Product[], sortBy: SortField | null, sortOrder: 'asc' | 'desc'): Product[] {
  if (!sortBy) return items
  const order = sortOrder === 'asc' ? 1 : -1
  return [...items].sort((a, b) => {
    const aVal = a[sortBy]
    const bVal = b[sortBy]
    if (typeof aVal === 'string' && typeof bVal === 'string') return order * aVal.localeCompare(bVal)
    if (typeof aVal === 'number' && typeof bVal === 'number') return order * (aVal - bVal)
    return 0
  })
}

export const ProductsPage: React.FC = () => {
  const {
    items,
    total,
    limit,
    page,
    search,
    loading,
    error,
    selectedIds,
    sortBy,
    sortOrder,
    setSearch,
    setPage,
    setSort,
    toggleSelected,
    selectAllOnPage,
    clearSelection,
    fetchProducts,
  } = useProductsStore()

  const [isAddModalOpen, setAddModalOpen] = useState(false)
  const [searchInput, setSearchInput] = useState(search)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sortedItems = useMemo(() => sortProducts(items, sortBy, sortOrder), [items, sortBy, sortOrder])

  useEffect(() => {
    setSearchInput(search)
  }, [search])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setSearch(searchInput)
      debounceRef.current = null
    }, SEARCH_DEBOUNCE_MS)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [searchInput, setSearch])

  useEffect(() => {
    fetchProducts()
  }, [page, search, fetchProducts])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Товары</h1>
        <div className={styles.searchWrap}>
          <Input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Найти"
            icon={<img src={searchIcon as unknown as string} alt="" className={styles.searchIcon} />}
          />
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Все позиции</h2>
          <div className={styles.actions}>
            <Button type="button" className={styles.iconBtn} onClick={() => fetchProducts()} aria-label="Обновить">
              <img src={refreshIcon as unknown as string} alt="" />
            </Button>
            <Button className={styles.addBtn} onClick={() => setAddModalOpen(true)}>
              <img src={addIcon as unknown as string} alt="" className={styles.addBtnIcon} />
              Добавить
            </Button>
          </div>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.tableWrap}>
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.loadingBarTrack}>
                <div className={styles.loadingBar} />
              </div>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={styles.thCheck}>
                    <div role="presentation" onMouseDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={items.length > 0 && items.every((p) => selectedIds.includes(p.id))}
                        onCheckedChange={(checked) => (checked ? selectAllOnPage() : clearSelection())}
                      />
                    </div>
                  </TableHead>
                  <TableHead className={styles.thTitle}>
                    <button type="button" className={styles.sortBtn} onClick={() => setSort('title')}>
                      Наименование {sortBy === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                  </TableHead>
                  <TableHead className={styles.thTitle}>
                    <button type="button" className={styles.sortBtn} onClick={() => setSort('brand')}>
                      Вендор {sortBy === 'brand' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                  </TableHead>
                  <TableHead className={styles.thTitle}>
                    <button type="button" className={styles.sortBtn} onClick={() => setSort('sku')}>
                      Артикул {sortBy === 'sku' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                  </TableHead>
                  <TableHead className={styles.thTitle}>
                    <button type="button" className={styles.sortBtn} onClick={() => setSort('rating')}>
                      Оценка {sortBy === 'rating' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                  </TableHead>
                  <TableHead className={styles.thTitle}>
                    <button type="button" className={styles.sortBtn} onClick={() => setSort('price')}>
                      Цена, Р {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                  </TableHead>
                  <TableHead className={styles.thActions}>{' '}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedItems.map((product) => (
                  <TableRow
                    key={product.id}
                    className={selectedIds.includes(product.id) ? styles.rowSelected : undefined}
                    onClick={() => toggleSelected(product.id)}
                  >
                    <TableCell className={styles.tdCheck}>
                      <div role="presentation" onMouseDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedIds.includes(product.id)}
                          onCheckedChange={() => toggleSelected(product.id)}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={styles.nameCell}>
                        <div className={styles.imgWrap}>
                          {product.thumbnail ? (
                            <img src={product.thumbnail} alt="" className={styles.thumb} />
                          ) : (
                            <div className={styles.thumbPlaceholder} />
                          )}
                        </div>
                        <div className={styles.nameWrap}>
                          <span className={styles.productName}>{product.title}</span>
                          <span className={styles.category}>{product.category}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{product.brand}</TableCell>
                    <TableCell>{product.sku}</TableCell>
                    <TableCell>
                      <span className={clsx(styles.rating, product.rating < LOW_RATING ? styles.ratingLow : undefined)}>
                        {product.rating > 0 ? `${product.rating.toFixed(1)}/5` : '—'}
                      </span>
                    </TableCell>
                    <TableCell>{formatPrice(product.price)}</TableCell>
                    <TableCell className={styles.tdActions}>
                      <Button type="button" className={styles.iconBtnPrimary} onClick={(e) => e.stopPropagation()}>
                        <img src={plusIcon as unknown as string} alt="" />
                      </Button>
                      <Button type="button" className={styles.iconBtnDots} onClick={(e) => e.stopPropagation()}>
                        <img src={dotsIcon as unknown as string} alt="" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </section>


      <Pagination page={page} total={total} pageSize={limit} onChange={setPage} />

      <AddProductModal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} />
    </div>
  )
}
