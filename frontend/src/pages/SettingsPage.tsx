import { useState } from 'react'

export default function SettingsPage() {
  const [name, setName] = useState('Jane Smith')
  const [email, setEmail] = useState('jane@firm.com')
  const [saved, setSaved] = useState(false)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: connect to backend
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Account settings</h1>
      <p className="mt-1 text-sm text-gray-600">Manage your profile, subscription, and API access.</p>

      {/* Profile */}
      <form onSubmit={handleSave} className="card mt-8 p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Profile</h2>
        <div className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full name</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field mt-1" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field mt-1" />
          </div>
          <div className="flex items-center gap-3">
            <button type="submit" className="btn-primary">Save changes</button>
            {saved && <span className="text-sm text-green-600">Saved!</span>}
          </div>
        </div>
      </form>

      {/* Subscription */}
      <div className="card mt-6 p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Subscription</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900">Starter Plan</p>
            <p className="text-sm text-gray-500">200 documents/month · Single user</p>
          </div>
          <a href="/pricing" className="btn-secondary text-sm">Upgrade</a>
        </div>
        <div className="mt-4 rounded-lg bg-gray-50 px-4 py-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Documents used this month</span>
            <span className="font-medium text-gray-900">136 / 200</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-gray-200">
            <div className="h-2 w-[68%] rounded-full bg-brand-600" />
          </div>
        </div>
      </div>

      {/* API Access */}
      <div className="card mt-6 p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">API Access</h2>
        <p className="mb-4 text-sm text-gray-600">
          API access is available on the Business plan.{' '}
          <a href="/pricing" className="text-brand-600 hover:text-brand-500">Upgrade to Business</a>.
        </p>
        <div className="rounded-lg bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">API Key</p>
              <p className="mt-1 font-mono text-sm text-gray-400">••••••••••••••••</p>
            </div>
            <span className="rounded-full bg-gray-200 px-3 py-1 text-xs font-medium text-gray-600">Locked</span>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="card mt-6 border-red-200 p-6">
        <h2 className="mb-4 text-lg font-semibold text-red-600">Danger zone</h2>
        <p className="mb-4 text-sm text-gray-600">Once you delete your account, there is no going back.</p>
        <button className="rounded-lg border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50">
          Delete account
        </button>
      </div>
    </div>
  )
}