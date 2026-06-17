import { Link } from 'react-router-dom'

const TIERS = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'Perfect for solo practitioners.',
    features: [
      '200 documents/month',
      'Single user',
      'Email support',
      '14-day free trial',
      'Encrypted storage',
      'CSV & JSON export',
    ],
    cta: 'Start free trial',
    href: '/signup',
    featured: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/month',
    description: 'For growing accounting teams.',
    features: [
      '1,000 documents/month',
      'Up to 5 users',
      'Priority email support',
      'Batch processing',
      'QuickBooks & Xero integration',
      'Export to accounting software',
    ],
    cta: 'Start free trial',
    href: '/signup',
    featured: true,
  },
  {
    name: 'Business',
    price: '$399',
    period: '/month',
    description: 'For high-volume AP/AR departments.',
    features: [
      'Unlimited documents',
      'Unlimited users',
      'Priority support (chat & email)',
      'Full API access',
      'Custom integrations',
      'SLA guarantee',
    ],
    cta: 'Contact sales',
    href: '/signup',
    featured: false,
  },
]

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Simple, transparent pricing
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Start with a 14-day free trial. No credit card required. Upgrade when you need more capacity.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`card relative flex flex-col p-8 ${
              tier.featured
                ? 'border-brand-500 ring-2 ring-brand-500'
                : ''
            }`}
          >
            {tier.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
                Most popular
              </span>
            )}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900">{tier.name}</h2>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.price}</span>
                <span className="text-sm text-gray-500">{tier.period}</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">{tier.description}</p>
            </div>

            <ul className="mb-8 flex-1 space-y-3">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={tier.href}
              className={`text-center ${
                tier.featured ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {tier.cta}
            </Link>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mx-auto mt-16 max-w-2xl">
        <h2 className="text-center text-xl font-semibold text-gray-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-6">
          {[
            { q: 'Can I change plans later?', a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately.' },
            { q: 'What file formats are supported?', a: 'We support PDF, PNG, JPG, and TIFF. Maximum file size is 50MB per document.' },
            { q: 'How accurate is the extraction?', a: 'Our engine achieves over 97% accuracy on standard invoice layouts. Results can be reviewed and edited.' },
            { q: 'Is my data secure?', a: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We are SOC 2 compliant.' },
          ].map((faq) => (
            <div key={faq.q}>
              <h3 className="text-sm font-semibold text-gray-900">{faq.q}</h3>
              <p className="mt-1 text-sm text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}