export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  sku: string
  thumbnail: string
  images: string[]
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface GetProductsParams {
  limit: number
  skip: number
}

export interface SearchProductsParams {
  q: string
  limit: number
  skip: number
}
