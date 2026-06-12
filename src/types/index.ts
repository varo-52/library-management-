export type BookStatus = 'Available' | 'Borrowed' | 'Reserved'

export interface Book {
  id: string
  title: string
  author: string
  status: BookStatus
  categoryId: string
  isbn?: string
  publishedYear?: number
  description?: string
}

export interface Category {
  id: string
  name: string
  description?: string
}

export interface BorrowRecord {
  id: string
  bookId: string
  bookTitle: string
  borrowerName: string
  borrowDate: string
  returnDate?: string
  status: 'Active' | 'Returned'
}

export interface BookFormData {
  title: string
  author: string
  status: BookStatus
  categoryId: string
  isbn?: string
  publishedYear?: number
  description?: string
}
