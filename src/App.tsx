import { useState, useMemo } from 'react'
import { Contact } from './types'
import { initialContacts, exportToCSV } from './utils/data'
import DataTable from './components/DataTable'
import Modal from './components/Modal'
import ContactForm from './components/ContactForm'

const DEPARTMENTS = ['All', 'Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Analytics', 'HR', 'Finance', 'Legal']
const STATUSES = ['All', 'Active', 'Inactive', 'On Leave']

export default function App() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts)
  const [search, setSearch] = useState('')
  const [deptFilter, setDeptFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [editTarget, setEditTarget] = useState<Contact | null>(null)

  const filtered = useMemo(() => {
    return contacts.filter(c => {
      const q = search.toLowerCase()
      const matchesSearch = !q || [c.name, c.email, c.role, c.department, c.location].some(v => v.toLowerCase().includes(q))
      const matchesDept = deptFilter === 'All' || c.department === deptFilter
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter
      return matchesSearch && matchesDept && matchesStatus
    })
  }, [contacts, search, deptFilter, statusFilter])

  const stats = useMemo(() => ({
    total: contacts.length,
    active: contacts.filter(c => c.status === 'Active').length,
    departments: new Set(contacts.map(c => c.department)).size,
  }), [contacts])

  const handleAdd = (contact: Contact) => {
    setContacts(prev => [contact, ...prev])
    setModal(null)
  }

  const handleEdit = (contact: Contact) => {
    setContacts(prev => prev.map(c => c.id === contact.id ? contact : c))
    setModal(null)
    setEditTarget(null)
  }

  const handleDelete = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id))
  }

  const openEdit = (contact: Contact) => {
    setEditTarget(contact)
    setModal('edit')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 6h18M3 14h18M3 18h18" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">TableApp</h1>
              <p className="text-xs text-gray-400 leading-none">Team Directory</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => exportToCSV(filtered)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export CSV
            </button>
            <button
              onClick={() => setModal('add')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Contact
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Contacts', value: stats.total, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0', color: 'text-indigo-600 bg-indigo-50' },
            { label: 'Active', value: stats.active, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Departments', value: stats.departments, icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', color: 'text-violet-600 bg-violet-50' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl ${stat.color} flex items-center justify-center shrink-0`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-48 relative">
            <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search name, email, role..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <select
            value={deptFilter}
            onChange={e => setDeptFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
          >
            {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
          >
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          {(search || deptFilter !== 'All' || statusFilter !== 'All') && (
            <button
              onClick={() => { setSearch(''); setDeptFilter('All'); setStatusFilter('All') }}
              className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
            >
              Clear filters
            </button>
          )}
          <span className="text-sm text-gray-400 ml-auto">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <DataTable data={filtered} onEdit={openEdit} onDelete={handleDelete} />
        </div>
      </main>

      {/* Modals */}
      {modal === 'add' && (
        <Modal title="Add Contact" onClose={() => setModal(null)}>
          <ContactForm onSave={handleAdd} onCancel={() => setModal(null)} />
        </Modal>
      )}
      {modal === 'edit' && editTarget && (
        <Modal title="Edit Contact" onClose={() => { setModal(null); setEditTarget(null) }}>
          <ContactForm initial={editTarget} onSave={handleEdit} onCancel={() => { setModal(null); setEditTarget(null) }} />
        </Modal>
      )}
    </div>
  )
}
