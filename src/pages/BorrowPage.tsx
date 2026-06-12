import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext'

export default function BorrowPage() {
  const { books, borrowBook } = useLibrary()
  const [bookId, setBookId] = useState('')
  const [borrowerName, setBorrowerName] = useState('')
  const [message, setMessage] = useState('')

  const availableBooks = books.filter((book) => book.status === 'Available')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!bookId || !borrowerName.trim()) return

    const book = books.find((item) => item.id === bookId)
    if (!book || book.status !== 'Available') {
      setMessage('This book is not available for borrowing.')
      return
    }

    borrowBook(bookId, borrowerName.trim())
    setMessage(`"${book.title}" has been borrowed by ${borrowerName.trim()}.`)
    setBookId('')
    setBorrowerName('')
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2>Borrow Book</h2>
          <p>Issue an available book to a borrower.</p>
        </div>
      </header>

      <div className="two-column">
        <section className="panel">
          <h3>Borrow Form</h3>
          <form className="borrow-form" onSubmit={handleSubmit}>
            <label>
              Select Book
              <select value={bookId} onChange={(e) => setBookId(e.target.value)} required>
                <option value="">Choose a book...</option>
                {availableBooks.map((book) => (
                  <option key={book.id} value={book.id}>
                    {book.title} — {book.author}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Borrower Name
              <input
                type="text"
                value={borrowerName}
                onChange={(e) => setBorrowerName(e.target.value)}
                placeholder="Enter borrower name"
                required
              />
            </label>

            <button type="submit" className="btn btn-primary" disabled={availableBooks.length === 0}>
              Confirm Borrow
            </button>
          </form>

          {message && <p className="success-message">{message}</p>}
        </section>

        <section className="panel">
          <h3>Available Books ({availableBooks.length})</h3>
          {availableBooks.length === 0 ? (
            <p className="muted">No books are currently available.</p>
          ) : (
            <ul className="simple-list">
              {availableBooks.map((book) => (
                <li key={book.id}>
                  <div>
                    <strong>{book.title}</strong>
                    <span>{book.author}</span>
                  </div>
                  <Link to={`/books/${book.id}`} className="link">
                    Details →
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
