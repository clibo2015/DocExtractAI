import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import type { ExtractedData } from '../lib/types'

const MOCK_DATA: ExtractedData = {
  vendor_name: 'Acme Office Supplies Inc.',
  invoice_number: 'INV-2024-4582',
  date: '2024-12-10',
  due_date: '2024-12-31',
  total_amount: 1245.00,
  tax_amount: 99.60,
  currency: 'USD',
  line_items: [
    { description: 'Premium Copy Paper (10 cases)', quantity: 10, unit_price: 45.00, total: 450.00 },
    { description: 'Executive Desk Chair', quantity: 2, unit_price: 295.00, total: 590.00 },
    { description: 'Monitor Stand (Adjustable)', quantity: 3, unit_price: 55.00, total: 165.00 },
  ],
}

export default function ResultsPage() {
  const { id } = useParams()
  const [data, setData] = useState<ExtractedData>(MOCK_DATA)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editData, setEditData] = useState<ExtractedData>({ ...MOCK_DATA })

  const startEditing = () => {
    setEditData({ ...data })
    setEditing(true)
  }

  const saveChanges = async () => {
    setSaving(true)
    try {
      // TODO: connect to backend
      await new Promise((r) => setTimeout(r, 500))
      setData({ ...editData })
      setEditing(false)
    } catch (err) {
      console.error('Save failed:', err)
    } finally {
      setSaving(false)
    }
  }

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link to="/dashboard" className="mb-2 inline-flex items-center text-sm text-gray-500 hover:text-gray-700">
            <svg className="mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to dashboard
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Document results</h1>
          <p className="mt-1 text-sm text-gray-500">Document #{id}</p>
        </div>
        <div className="flex items-center gap-3">
          {editing ? (
            <>
              <button type="button" onClick={() => setEditing(false)} className="btn-secondary">Cancel</button>
              <button type="button" onClick={saveChanges} disabled={saving} className="btn-primary">
                {saving ? 'Saving...' : 'Save changes'}
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={startEditing} className="btn-secondary">Edit</button>
              <button type="button" className="btn-primary">Export</button>
            </>
          )}
        </div>
      </div>

      {/* Extraction results */}
      <div className="card mt-6 p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Extracted fields</h2>
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Vendor name</dt>
            <dd className="mt-1 text-sm font-medium text-gray-900">{data.vendor_name ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Invoice number</dt>
            <dd className="mt-1 text-sm font-medium text-gray-900">{data.invoice_number ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Date</dt>
            <dd className="mt-1 text-sm font-medium text-gray-900">{data.date ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Due date</dt>
            <dd className="mt-1 text-sm font-medium text-gray-900">{data.due_date ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Total amount</dt>
            <dd className="mt-1 text-sm font-medium text-gray-900">
              {data.total_amount ? formatCurrency(data.total_amount) : '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Tax amount</dt>
            <dd className="mt-1 text-sm font-medium text-gray-900">
              {data.tax_amount ? formatCurrency(data.tax_amount) : '—'}
            </dd>
          </div>
        </dl>
      </div>

      {/* Line items */}
      <div className="card mt-6 p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Line items</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                <th className="pb-3 pr-4">Description</th>
                <th className="pb-3 pr-4 text-right">Qty</th>
                <th className="pb-3 pr-4 text-right">Unit price</th>
                <th className="pb-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.line_items?.map((item, i) => (
                <tr key={i}>
                  <td className="py-3 pr-4 text-sm text-gray-900">{item.description}</td>
                  <td className="py-3 pr-4 text-right text-sm text-gray-900">{item.quantity}</td>
                  <td className="py-3 pr-4 text-right text-sm text-gray-900">{formatCurrency(item.unit_price)}</td>
                  <td className="py-3 text-right text-sm font-medium text-gray-900">{formatCurrency(item.total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              {data.total_amount && (
                <tr>
                  <td colSpan={3} className="pt-3 text-right text-sm font-semibold text-gray-900">Total</td>
                  <td className="pt-3 text-right text-sm font-semibold text-gray-900">{formatCurrency(data.total_amount)}</td>
                </tr>
              )}
            </tfoot>
          </table>
        </div>
      </div>

      {/* Export options */}
      <div className="card mt-6 p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Export</h2>
        <div className="flex flex-wrap gap-3">
          <button className="btn-secondary">Download CSV</button>
          <button className="btn-secondary">Copy JSON</button>
          <button className="btn-secondary">QuickBooks</button>
          <button className="btn-secondary">Xero</button>
        </div>
      </div>
    </div>
  )
}