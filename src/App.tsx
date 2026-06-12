import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { LibraryProvider } from './context/LibraryContext'
import BookDetailsPage from './pages/BookDetailsPage'
import BooksPage from './pages/BooksPage'
import BorrowHistoryPage from './pages/BorrowHistoryPage'
import BorrowPage from './pages/BorrowPage'
import CategoriesPage from './pages/CategoriesPage'

export default function App() {
  return (
    <LibraryProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<BooksPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="borrow-history" element={<BorrowHistoryPage />} />
            <Route path="borrow" element={<BorrowPage />} />
            <Route path="books/:id" element={<BookDetailsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LibraryProvider>
  )
}
