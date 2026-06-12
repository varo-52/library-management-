import { useState, type FormEvent } from 'react'
import type { Book, BookFormData, BookStatus } from '../types'
import { useLibrary } from '../context/LibraryContext'

const statusOptions: BookStatus[] = ['Available', 'Borrowed', 'Reserved']

interface BookFormProps {
  book?: Book
  onSuccess?: () => void
  onCancel?: () => void
}

const emptyForm: BookFormData = {
  title: '',
  author: '',
  status: 'Available',
  categoryId: '',
}

export default function BookForm({ book, onSuccess, onCancel }: BookFormProps) {
  const { categories, addBook, updateBook } = useLibrary()
  const [form, setForm] = useState<BookFormData>(
    book
      ? {
          title: book.title,
          author: book.author,
          status: book.status,
          categoryId: book.categoryId,
          isbn: book.isbn,
          publishedYear: book.publishedYear,
          description: book.description,
        }
      : { ...emptyForm, categoryId: categories[0]?.id ?? '' },
  )

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!form.title.trim() || !form.author.trim() || !form.categoryId) return

    if (book) {
      updateBook(book.id, form)
    } else {
      addBook(form)
    }

    onSuccess?.()
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Title
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Database Systems"
            required
          />
        </label>

        <label>
          Author
          <input
            type="text"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            placeholder="Elmasri"
            required
          />
        </label>

        <label>
          Status
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as BookStatus })}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label>
          Category
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            required
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          ISBN
          <input
            type="text"
            value={form.isbn ?? ''}
            onChange={(e) => setForm({ ...form, isbn: e.target.value })}
            placeholder="978-0133970777"
          />
        </label>

        <label>
          Published Year
          <input
            type="number"
            value={form.publishedYear ?? ''}
            onChange={(e) =>
              setForm({
                ...form,
                publishedYear: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            placeholder="2015"
          />
        </label>
      </div>

      <label className="full-width">
        Description
        <textarea
          value={form.description ?? ''}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Brief description of the book..."
          rows={3}
        />
      </label>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {book ? 'Update Book' : 'Add Book'}
        </button>
      </div>
    </form>
  )
}
