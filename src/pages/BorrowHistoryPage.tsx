import { useLibrary } from '../context/LibraryContext'

export default function BorrowHistoryPage() {
  const { borrowHistory, returnBook } = useLibrary()

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2>Borrow History</h2>
          <p>Track all book borrowings and returns.</p>
        </div>
      </header>

      {borrowHistory.length === 0 ? (
        <div className="empty-state">
          <span>📋</span>
          <p>No borrow records yet.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Borrower</th>
                <th>Borrow Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {borrowHistory.map((record) => (
                <tr key={record.id}>
                  <td>{record.bookTitle}</td>
                  <td>{record.borrowerName}</td>
                  <td>{record.borrowDate}</td>
                  <td>{record.returnDate ?? '—'}</td>
                  <td>
                    <span
                      className={`status-badge status-${record.status === 'Active' ? 'borrowed' : 'available'}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td>
                    {record.status === 'Active' && (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => returnBook(record.id)}
                      >
                        Mark Returned
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
