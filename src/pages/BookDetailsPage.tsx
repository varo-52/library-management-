import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import BookForm from '../components/BookForm'
import { useLibrary } from '../context/LibraryContext'

export default function BookDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getBookById, getCategoryById, deleteBook } = useLibrary()
  const [editing, setEditing] = useState(false)

  const book = id ? getBookById(id) : undefined

  if (!book) {
    return (
      <div className="page">
        <div className="empty-state">
          <span>❓</span>
          <p>Book not found.</p>
          <Link to="/" className="btn btn-primary">
            Back to Books
          </Link>
        </div>
      </div>
    )
  }

  const category = getCategoryById(book.categoryId)

  const handleDelete = () => {
    deleteBook(book.id)
    navigate('/')
  }

  return (
    <div className="page">
      <Link to="/" className="back-link">
        ← Back to Books
      </Link>

      <header className="page-header">
        <div>
          <span className={`status-badge status-${book.status.toLowerCase()}`}>{book.status}</span>
          <h2>{book.title}</h2>
          <p className="author-large">by {book.author}</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={() => setEditing(!editing)}>
            {editing ? 'Cancel Edit' : 'Edit Book'}
          </button>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </header>

      {editing ? (
        <div className="panel">
          <h3>Edit Book</h3>
          <BookForm book={book} onSuccess={() => setEditing(false)} onCancel={() => setEditing(false)} />
        </div>
      ) : (
        <div className="details-grid">
          <section className="panel">
            <h3>Book Information</h3>
            <dl className="details-list">
              <div>
                <dt>Title</dt>
                <dd>{book.title}</dd>
              </div>
              <div>
                <dt>Author</dt>
                <dd>{book.author}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <span className={`status-badge status-${book.status.toLowerCase()}`}>
                    {book.status}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{category?.name ?? 'Uncategorized'}</dd>
              </div>
              {book.isbn && (
                <div>
                  <dt>ISBN</dt>
                  <dd>{book.isbn}</dd>
                </div>
              )}
              {book.publishedYear && (
                <div>
                  <dt>Published</dt>
                  <dd>{book.publishedYear}</dd>
                </div>
              )}
            </dl>
          </section>

          {book.description && (
            <section className="panel">
              <h3>Description</h3>
              <p className="description">{book.description}</p>
            </section>
          )}

          {book.status === 'Available' && (
            <section className="panel highlight-panel">
              <h3>Ready to Borrow</h3>
              <p>This book is available. Issue it from the borrow page.</p>
              <Link to="/borrow" className="btn btn-primary">
                Go to Borrow Page
              </Link>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
