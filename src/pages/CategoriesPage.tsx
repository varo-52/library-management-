import { useState, type FormEvent } from 'react'
import { useLibrary } from '../context/LibraryContext'

export default function CategoriesPage() {
  const { categories, books, addCategory } = useLibrary()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    addCategory(name.trim(), description.trim() || undefined)
    setName('')
    setDescription('')
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2>Categories</h2>
          <p>Organize books into categories for easier browsing.</p>
        </div>
      </header>

      <div className="two-column">
        <section className="panel">
          <h3>Add Category</h3>
          <form className="inline-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Computer Science"
                required
              />
            </label>
            <label>
              Description
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional description"
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Add Category
            </button>
          </form>
        </section>

        <section className="panel">
          <h3>All Categories ({categories.length})</h3>
          <div className="category-list">
            {categories.map((category) => {
              const count = books.filter((book) => book.categoryId === category.id).length
              return (
                <div key={category.id} className="category-item">
                  <div>
                    <strong>{category.name}</strong>
                    {category.description && <p>{category.description}</p>}
                  </div>
                  <span className="count-badge">{count} books</span>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
