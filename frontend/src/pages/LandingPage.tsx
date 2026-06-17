import { Link } from 'react-router-dom'

const FEATURES = [
  {
    title: 'Layout-Agnostic Extraction',
    description: 'Upload any invoice, receipt, or PO — our AI handles it. No template training or configuration needed.',
    icon: (
      <svg className="h-8 w-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Structured Data Output',
    description: 'Get vendor, date, total, line items, and more — ready to post to your accounting software.',
    icon: (
      <svg className="h-8 w-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
  },
  {
    title: 'Review & Edit',
    description: 'Review extracted data in a clean interface. Edit any field before exporting to QuickBooks, Xero, or your API.',
    icon: (
      <svg className="h-8 w-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: 'Secure & Compliant',
    description: 'Your financial data is encrypted at rest and in transit. SOC 2 compliant infrastructure.',
    icon: (
      <svg className="h-8 w-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Batch Processing',
    description: 'Upload multiple documents at once. Our engine processes them in parallel and returns results in seconds.',
    icon: (
      <svg className="h-8 w-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'API Access',
    description: 'Business plan includes full API access. Integrate document extraction directly into your workflow.',
    icon: (
      <svg className="h-8 w-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
]

export default function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-brand-900 to-gray-900 px-4 pb-24 pt-16 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-200">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              No template training required
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Turn every document into{' '}
              <span className="bg-gradient-to-r from-brand-300 to-blue-300 bg-clip-text text-transparent">
                structured data
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              DocExtract AI ingests invoices, purchase orders, and receipts in any layout and outputs
              ready-to-post data. No per-template training. No manual data entry.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary bg-white px-8 py-3 text-base text-brand-900 hover:bg-gray-100">
                Start free trial
              </Link>
              <Link to="/pricing" className="rounded-lg border border-gray-600 px-8 py-3 text-base font-semibold text-white hover:bg-white/10">
                View pricing
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-400">No credit card required · 14-day free trial</p>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-b border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-6 text-sm font-medium uppercase tracking-wider text-gray-500">Trusted by accounting professionals</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            <span className="text-lg font-semibold text-gray-400">Smith & Associates CPAs</span>
            <span className="text-lg font-semibold text-gray-400">Pinnacle Accounting</span>
            <span className="text-lg font-semibold text-gray-400">Meridian Bookkeeping</span>
            <span className="text-lg font-semibold text-gray-400">Summit Financial</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8" id="features">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Extract data from any document layout
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Our vision-based AI reads documents the way you do — understanding structure and context, not just text.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="card p-6 transition-shadow hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-sm leading-6 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Three simple steps to eliminate manual data entry.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              { step: '1', title: 'Upload', description: 'Drag and drop your invoices, receipts, or purchase orders. PDF, PNG, JPG — all supported.' },
              { step: '2', title: 'Extract', description: 'Our AI analyzes the document layout and extracts every field — vendor, date, line items, totals.' },
              { step: '3', title: 'Export', description: 'Review and edit results, then export to QuickBooks, Xero, or your accounting software.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-600 to-brand-800 px-8 py-16 text-center shadow-xl sm:px-16">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to save hours of data entry?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
              Join hundreds of accounting professionals who trust DocExtract AI. Start your free trial today.
            </p>
            <div className="mt-8">
              <Link to="/signup" className="inline-flex items-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-brand-700 shadow-sm hover:bg-brand-50">
                Start your free trial
              </Link>
            </div>
            <p className="mt-3 text-sm text-brand-200">No credit card required</p>
          </div>
        </div>
      </section>
    </div>
  )
}