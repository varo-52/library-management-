import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { initialBooks, initialBorrowHistory, initialCategories } from '../data/initialData'
import type { Book, BookFormData, BorrowRecord, Category } from '../types'

interface LibraryContextValue {
  books: Book[]
  categories: Category[]
  borrowHistory: BorrowRecord[]
  addBook: (data: BookFormData) => void
  updateBook: (id: string, data: BookFormData) => void
  deleteBook: (id: string) => void
  addCategory: (name: string, description?: string) => void
  borrowBook: (bookId: string, borrowerName: string) => void
  returnBook: (borrowId: string) => void
  getBookById: (id: string) => Book | undefined
  getCategoryById: (id: string) => Category | undefined
}

const LibraryContext = createContext<LibraryContextValue | null>(null)

function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
}

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>(initialBooks)
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [borrowHistory, setBorrowHistory] = useState<BorrowRecord[]>(initialBorrowHistory)

  const value = useMemo<LibraryContextValue>(() => ({
    books,
    categories,
    borrowHistory,

    addBook: (data) => {
      setBooks((prev) => [...prev, { id: createId('book'), ...data }])
    },

    updateBook: (id, data) => {
      setBooks((prev) => prev.map((book) => (book.id === id ? { ...book, ...data } : book)))
    },

    deleteBook: (id) => {
      setBooks((prev) => prev.filter((book) => book.id !== id))
    },

    addCategory: (name, description) => {
      setCategories((prev) => [...prev, { id: createId('cat'), name, description }])
    },

    borrowBook: (bookId, borrowerName) => {
      const book = books.find((item) => item.id === bookId)
      if (!book || book.status !== 'Available') return

      setBooks((prev) =>
        prev.map((item) => (item.id === bookId ? { ...item, status: 'Borrowed' } : item)),
      )

      setBorrowHistory((prev) => [
        {
          id: createId('borrow'),
          bookId,
          bookTitle: book.title,
          borrowerName,
          borrowDate: new Date().toISOString().slice(0, 10),
          status: 'Active',
        },
        ...prev,
      ])
    },

    returnBook: (borrowId) => {
      const record = borrowHistory.find((item) => item.id === borrowId)
      if (!record || record.status === 'Returned') return

      setBooks((prev) =>
        prev.map((book) =>
          book.id === record.bookId ? { ...book, status: 'Available' } : book,
        ),
      )

      setBorrowHistory((prev) =>
        prev.map((item) =>
          item.id === borrowId
            ? { ...item, status: 'Returned', returnDate: new Date().toISOString().slice(0, 10) }
            : item,
        ),
      )
    },

    getBookById: (id) => books.find((book) => book.id === id),
    getCategoryById: (id) => categories.find((category) => category.id === id),
  }), [books, categories, borrowHistory])

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}

export function useLibrary() {
  const context = useContext(LibraryContext)
  if (!context) {
    throw new Error('useLibrary must be used within LibraryProvider')
  }
  return context
}
