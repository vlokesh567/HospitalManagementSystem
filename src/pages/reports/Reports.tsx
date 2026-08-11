import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ArrowDownTrayIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';

const revenueData = [
  { month: 'Jan', revenue: 4200000, expenses: 2800000, profit: 1400000 },
  { month: 'Feb', revenue: 4500000, expenses: 3000000, profit: 1500000 },
  { month: 'Mar', revenue: 4800000, expenses: 2900000, profit: 1900000 },
  { month: 'Apr', revenue: 5100000, expenses: 3200000, profit: 1900000 },
  { month: 'May', revenue: 5400000, expenses: 3100000, profit: 2300000 },
  { month: 'Jun', revenue: 4500000, expenses: 2800000, profit: 1700000 },
];

const patientGrowth = [
  { month: 'Jan', newPatients: 320, totalVisits: 1200 },
  { month: 'Feb', newPatients: 380, totalVisits: 1350 },
  { month: 'Mar', newPatients: 410, totalVisits: 1420 },
  { month: 'Apr', newPatients: 450, totalVisits: 1580 },
  { month: 'May', newPatients: 520, totalVisits: 1700 },
  { month: 'Jun', newPatients: 480, totalVisits: 1620 },
];

const departmentRevenue = [
  { name: 'Cardiology', value: 980000, color: '#3b82f6' },
  { name: 'General Medicine', value: 1100000, color: '#22c55e' },
  { name: 'Orthopedics', value: 750000, color: '#f59e0b' },
  { name: 'Pediatrics', value: 540000, color: '#ef4444' },
  { name: 'Gynecology', value: 470000, color: '#8b5cf6' },
  { name: 'Others', value: 1660000, color: '#94a3b8' },
];

const admissionData = [
  { month: 'Jan', admissions: 180, discharges: 165 },
  { month: 'Feb', admissions: 195, discharges: 180 },
  { month: 'Mar', admissions: 210, discharges: 195 },
  { month: 'Apr', admissions: 225, discharges: 210 },
  { month: 'May', admissions: 240, discharges: 225 },
  { month: 'Jun', admissions: 220, discharges: 215 },
];

const metrics = [
  { label: 'Avg Length of Stay', value: '3.2 days', change: '-0.3', up: false },
  { label: 'Bed Occupancy Rate', value: '78%', change: '+5%', up: true },
  { label: 'Patient Satisfaction', value: '4.6/5', change: '+0.2', up: true },
  { label: 'Revenue per Patient', value: '₹3,614', change: '+₹280', up: true },
  { label: 'Doctor Utilization', value: '82%', change: '+3%', up: true },
  { label: 'Claim Approval Rate', value: '92%', change: '+1%', up: true },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Reports & Analytics</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Revenue, patients, doctors, pharmacy, laboratory, and growth metrics</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]">
            <CalendarDaysIcon className="w-4 h-4" /> This Month
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors">
            <ArrowDownTrayIcon className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4">
            <div className="text-xl font-bold text-[var(--text-primary)]">{m.value}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{m.label}</div>
            <div className={`text-xs font-medium mt-1 ${m.up ? 'text-success-600' : 'text-danger-600'}`}>{m.change}</div>
          </div>
        ))}
      </div>

      {/* Revenue & Profit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
              <Tooltip formatter={(v) => [`₹${(Number(v) / 100000).toFixed(1)}L`, '']} />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="url(#revG)" strokeWidth={2} />
              <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              <Line type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Revenue by Department</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={departmentRevenue} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                {departmentRevenue.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v) => [`₹${(Number(v) / 100000).toFixed(1)}L`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {departmentRevenue.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-[10px] text-[var(--text-secondary)]">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                {d.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Patient Growth & Admissions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Patient Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={patientGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="newPatients" name="New Patients" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="totalVisits" name="Total Visits" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Admissions vs Discharges</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={admissionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="admissions" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="discharges" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
