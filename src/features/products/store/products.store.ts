import { create } from 'zustand'
import type { Product } from '../api/products.types'
import { getProducts, searchProducts } from '../api/products.api'

const PAGE_SIZE = 20

export type SortField = 'title' | 'brand' | 'sku' | 'rating' | 'price'
export type SortOrder = 'asc' | 'desc'

interface ProductsState {
  items: Product[]
  total: number
  limit: number
  skip: number
  page: number
  search: string
  loading: boolean
  error: string | null
  selectedIds: number[]
  sortBy: SortField | null
  sortOrder: SortOrder
  setSearch: (search: string) => void
  setPage: (page: number) => void
  setSort: (field: SortField) => void
  addProductLocal: (payload: { title: string; price: number; brand: string; sku: string; thumbnail?: string }) => void
  toggleSelected: (id: number) => void
  selectAllOnPage: () => void
  clearSelection: () => void
  fetchProducts: () => Promise<void>
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  items: [],
  total: 0,
  limit: PAGE_SIZE,
  skip: 0,
  page: 1,
  search: '',
  loading: false,
  error: null,
  selectedIds: [],
  sortBy: null,
  sortOrder: 'asc',
  setSearch: (search) => set({ search, page: 1 }),
  setPage: (page) => set({ page, skip: (page - 1) * PAGE_SIZE }),
  setSort: (field) => {
    const { sortBy, sortOrder } = get()
    const nextOrder: SortOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc'
    set({ sortBy: field, sortOrder: nextOrder })
  },
  addProductLocal: (payload) => {
    const { items } = get()
    const nextId = items.length > 0 ? Math.max(...items.map((p) => p.id)) + 1 : 1
    const thumbnail = payload.thumbnail?.trim() ?? ''
    const newProduct: Product = {
      id: nextId,
      title: payload.title,
      description: '',
      category: '',
      price: payload.price,
      discountPercentage: 0,
      rating: 0,
      stock: 0,
      brand: payload.brand,
      sku: payload.sku,
      thumbnail,
      images: thumbnail ? [thumbnail] : [],
    }
    set({ items: [newProduct, ...items], total: get().total + 1 })
  },
  toggleSelected: (id) => {
    const { selectedIds } = get()
    const next = selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]
    set({ selectedIds: next })
  },
  selectAllOnPage: () => {
    set({ selectedIds: get().items.map((p) => p.id) })
  },
  clearSelection: () => set({ selectedIds: [] }),
  fetchProducts: async () => {
    const { search, page, limit } = get()
    const skip = (page - 1) * limit
    set({ loading: true, error: null })
    try {
      const data = search.trim()
        ? await searchProducts({ q: search, limit, skip })
        : await getProducts({ limit, skip })
      const total = typeof data.total === 'number' ? data.total : (data.products?.length ?? 0)
      const totalPages = Math.max(1, Math.ceil(total / limit))
      const currentPage = page > totalPages ? 1 : page
      const rawProducts = data.products ?? []
      const items =
        rawProducts.length > limit
          ? rawProducts.slice(skip, skip + limit)
          : rawProducts
      set({
        items,
        total,
        skip,
        limit,
        page: currentPage,
        loading: false,
        error: null,
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Ошибка загрузки'
      set({ loading: false, error: message })
    }
  },
}))
