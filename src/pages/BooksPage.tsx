import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import BookForm from '../components/BookForm'
import { useLibrary } from '../context/LibraryContext'
import type { BookStatus } from '../types'

function statusClass(status: BookStatus) {
  return `status-badge status-${status.toLowerCase()}`
}

export default function BooksPage() {
  const { books, categories, getCategoryById, deleteBook } = useLibrary()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase()
    return books.filter((book) => {
      const matchesSearch =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
      const matchesCategory = categoryFilter === 'all' || book.categoryId === categoryFilter
      return matchesSearch && matchesCategory
    })
  }, [books, search, categoryFilter])

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2>Books</h2>
          <p>Browse, search, and manage the library collection.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowForm(true)}>
          + Add Book
        </button>
      </header>

      <div className="toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="search"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Book</h3>
            <BookForm onSuccess={() => setShowForm(false)} onCancel={() => setShowForm(false)} />
          </div>
        </div>
      )}

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-value">{books.length}</span>
          <span className="stat-label">Total Books</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{books.filter((b) => b.status === 'Available').length}</span>
          <span className="stat-label">Available</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{filteredBooks.length}</span>
          <span className="stat-label">Showing</span>
        </div>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="empty-state">
          <span>📭</span>
          <p>No books found matching your criteria.</p>
        </div>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <article key={book.id} className="book-card">
              <div className="book-card-header">
                <span className={statusClass(book.status)}>{book.status}</span>
                <span className="category-tag">{getCategoryById(book.categoryId)?.name}</span>
              </div>
              <h3>{book.title}</h3>
              <p className="author">by {book.author}</p>
              {book.publishedYear && <p className="meta">Published {book.publishedYear}</p>}
              <div className="book-card-actions">
                <Link to={`/books/${book.id}`} className="btn btn-outline btn-sm">
                  View Details
                </Link>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteBook(book.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
