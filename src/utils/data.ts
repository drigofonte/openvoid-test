import { Contact } from '../types'

export const initialContacts: Contact[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@acme.io', role: 'Product Manager', department: 'Product', location: 'New York', status: 'Active', joined: '2021-03-15' },
  { id: '2', name: 'Bob Martinez', email: 'bob@acme.io', role: 'Software Engineer', department: 'Engineering', location: 'San Francisco', status: 'Active', joined: '2020-07-01' },
  { id: '3', name: 'Carol Chen', email: 'carol@acme.io', role: 'UX Designer', department: 'Design', location: 'Austin', status: 'Active', joined: '2022-01-10' },
  { id: '4', name: 'David Kim', email: 'david@acme.io', role: 'Data Analyst', department: 'Analytics', location: 'Chicago', status: 'On Leave', joined: '2019-11-20' },
  { id: '5', name: 'Eva Patel', email: 'eva@acme.io', role: 'DevOps Engineer', department: 'Engineering', location: 'Remote', status: 'Active', joined: '2021-08-05' },
  { id: '6', name: 'Frank Liu', email: 'frank@acme.io', role: 'Marketing Lead', department: 'Marketing', location: 'Los Angeles', status: 'Active', joined: '2020-04-22' },
  { id: '7', name: 'Grace Okonkwo', email: 'grace@acme.io', role: 'HR Specialist', department: 'HR', location: 'Atlanta', status: 'Inactive', joined: '2018-06-30' },
  { id: '8', name: 'Henry Walker', email: 'henry@acme.io', role: 'Backend Engineer', department: 'Engineering', location: 'Seattle', status: 'Active', joined: '2023-02-14' },
  { id: '9', name: 'Isla Fernandez', email: 'isla@acme.io', role: 'Sales Director', department: 'Sales', location: 'Miami', status: 'Active', joined: '2017-09-01' },
  { id: '10', name: 'James Thompson', email: 'james@acme.io', role: 'Frontend Engineer', department: 'Engineering', location: 'Boston', status: 'Active', joined: '2022-11-07' },
  { id: '11', name: 'Karen Singh', email: 'karen@acme.io', role: 'Scrum Master', department: 'Product', location: 'Denver', status: 'On Leave', joined: '2021-05-18' },
  { id: '12', name: 'Leo Nakamura', email: 'leo@acme.io', role: 'Security Engineer', department: 'Engineering', location: 'San Francisco', status: 'Active', joined: '2020-12-03' },
  { id: '13', name: 'Mia Roberts', email: 'mia@acme.io', role: 'Content Strategist', department: 'Marketing', location: 'New York', status: 'Active', joined: '2023-06-25' },
  { id: '14', name: 'Noah Davis', email: 'noah@acme.io', role: 'Finance Manager', department: 'Finance', location: 'Chicago', status: 'Inactive', joined: '2016-03-08' },
  { id: '15', name: 'Olivia Brown', email: 'olivia@acme.io', role: 'QA Engineer', department: 'Engineering', location: 'Austin', status: 'Active', joined: '2022-09-12' },
  { id: '16', name: 'Paul Garcia', email: 'paul@acme.io', role: 'Solutions Architect', department: 'Engineering', location: 'Houston', status: 'Active', joined: '2019-07-15' },
  { id: '17', name: 'Quinn Reyes', email: 'quinn@acme.io', role: 'Brand Designer', department: 'Design', location: 'Remote', status: 'Active', joined: '2024-01-03' },
  { id: '18', name: 'Rachel Adams', email: 'rachel@acme.io', role: 'Customer Success', department: 'Sales', location: 'Phoenix', status: 'Active', joined: '2021-10-29' },
  { id: '19', name: 'Sam Wilson', email: 'sam@acme.io', role: 'ML Engineer', department: 'Analytics', location: 'Seattle', status: 'On Leave', joined: '2020-02-17' },
  { id: '20', name: 'Tina Lopez', email: 'tina@acme.io', role: 'Legal Counsel', department: 'Legal', location: 'Washington D.C.', status: 'Active', joined: '2018-11-05' },
]

export function exportToCSV(data: Contact[]): void {
  const headers = ['Name', 'Email', 'Role', 'Department', 'Location', 'Status', 'Joined']
  const keys: (keyof Contact)[] = ['name', 'email', 'role', 'department', 'location', 'status', 'joined']
  const rows = data.map(row => keys.map(k => `"${row[k]}"`).join(','))
  const csv = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'contacts.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10)
}
