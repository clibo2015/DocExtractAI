import { Link } from 'react-router-dom'
import { useState } from 'react'

const MOCK_DOCUMENTS = [
  { id: '1', filename: 'invoice_2024_001.pdf', status: 'completed', date: '2024-12-15', total: 1245.00 },
  { id: '2', filename: 'receipt_q4_stationery.pdf', status: 'completed', date: '2024-12-14', total: 342.50 },
  { id: '3', filename: 'po_acme_corp.pdf', status: 'processing', date: '2024-12-13', total: null },
  { id: '4', filename: 'vendor_invoice_oct.pdf', status: 'completed', date: '2024-12-10', total: 5290.00 },
]

export default function DashboardPage() {
  const [documents] = useState(MOCK_DOCUMENTS)

  const usagePercent = 68
  const documentsUsed = 136
  const documentsLimit = 200

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">Manage your documents and view extraction results.</p>
        </div>
        <Link to="/upload" className="btn-primary">
          <svg className="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload documents
        </Link>
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="card p-6">
          <p className="text-sm font-medium text-gray-600">Documents processed</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{documentsUsed}</p>
          <div className="mt-3">
            <div className="h-2 rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full bg-brand-600 transition-all"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-gray-500">{usagePercent}% of {documentsLimit} monthly limit</p>
          </div>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-gray-600">Extraction accuracy</p>
          <p className="mt-2 text-3xl font-bold text-green-600">98.2%</p>
          <p className="mt-1 text-xs text-gray-500">Across all documents</p>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-gray-600">Subscription</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">Starter</p>
          <p className="mt-1 text-xs text-gray-500">
            <Link to="/pricing" className="text-brand-600 hover:text-brand-500">Upgrade</Link> for more capacity
          </p>
        </div>
      </div>

      {/* Document List */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Recent documents</h2>
        <div className="card mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">File</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Date</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Total</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {documents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                      <p className="mb-2 font-medium">No documents yet</p>
                      <p className="text-gray-400">Upload your first document to get started.</p>
                    </td>
                  </tr>
                ) : (
                  documents.map((doc) => (
                    <tr key={doc.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                        {doc.filename}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            doc.status === 'completed'
                              ? 'bg-green-50 text-green-700'
                              : doc.status === 'processing'
                                ? 'bg-yellow-50 text-yellow-700'
                                : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {doc.status === 'processing' && (
                            <svg className="mr-1 h-3 w-3 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                          )}
                          {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{doc.date}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-900">
                        {doc.total ? `$${doc.total.toFixed(2)}` : '—'}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                        <Link
                          to={`/results/${doc.id}`}
                          className="font-medium text-brand-600 hover:text-brand-500"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}