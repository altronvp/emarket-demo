export interface Product {
    id: number
    name: string
    price: number
    image: string
}

interface PaginationResponse {
    total: number
    totalPages: number
    currentPage: number
    limit: number
}

export interface ProductResponse extends PaginationResponse {
    products: Product[]
}
