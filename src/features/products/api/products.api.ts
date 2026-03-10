import axios from 'axios'
import type { ProductsResponse, GetProductsParams, SearchProductsParams } from './products.types'

const productsApi = axios.create({
  baseURL: 'https://dummyjson.com',
})

export async function getProducts(params: GetProductsParams): Promise<ProductsResponse> {
  const { data } = await productsApi.get<ProductsResponse>('/products', {
    params: { limit: params.limit, skip: params.skip },
  })
  return data
}

export async function searchProducts(params: SearchProductsParams): Promise<ProductsResponse> {
  const { data } = await productsApi.get<ProductsResponse>('/products/search', {
    params: { q: params.q, limit: params.limit, skip: params.skip },
  })
  return data
}
