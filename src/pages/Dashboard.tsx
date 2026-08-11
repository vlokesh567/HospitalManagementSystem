import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CalendarDaysIcon, UserGroupIcon, CurrencyRupeeIcon, RectangleStackIcon, ArrowUpIcon, ArrowDownIcon, ClockIcon, UserCircleIcon, ChartBarIcon, HeartIcon } from '@heroicons/react/24/outline';

const revenueData = [
  { month: 'Jan', revenue: 4200000, expenses: 2800000 },
  { month: 'Feb', revenue: 4500000, expenses: 3000000 },
  { month: 'Mar', revenue: 4800000, expenses: 2900000 },
  { month: 'Apr', revenue: 5100000, expenses: 3200000 },
  { month: 'May', revenue: 5400000, expenses: 3100000 },
  { month: 'Jun', revenue: 4500000, expenses: 2800000 },
];

const patientTraffic = [
  { day: 'Mon', opd: 120, ipd: 45, emergency: 22 },
  { day: 'Tue', opd: 135, ipd: 48, emergency: 18 },
  { day: 'Wed', opd: 110, ipd: 42, emergency: 25 },
  { day: 'Thu', opd: 142, ipd: 50, emergency: 20 },
  { day: 'Fri', opd: 128, ipd: 46, emergency: 28 },
  { day: 'Sat', opd: 98, ipd: 38, emergency: 15 },
  { day: 'Sun', opd: 65, ipd: 35, emergency: 30 },
];

const departmentPie = [
  { name: 'Cardiology', value: 28, color: '#1a73e8' },
  { name: 'Orthopedics', value: 18, color: '#34a853' },
  { name: 'Neurology', value: 14, color: '#f9ab00' },
  { name: 'Pediatrics', value: 16, color: '#ea4335' },
  { name: 'General', value: 24, color: '#9c27b0' },
];

const recentAppointments = [
  { id: '1', patient: 'Rahul Verma', doctor: 'Dr. Priya Sharma', time: '09:00', status: 'confirmed', dept: 'Cardiology', avatar: 'RV' },
  { id: '2', patient: 'Aisha Khan', doctor: 'Dr. Kavita Nair', time: '10:00', status: 'in_progress', dept: 'General Medicine', avatar: 'AK' },
  { id: '3', patient: 'Suresh Menon', doctor: 'Dr. Priya Sharma', time: '11:00', status: 'completed', dept: 'Cardiology', avatar: 'SM' },
  { id: '4', patient: 'Priyanka Joshi', doctor: 'Dr. Arjun Mehta', time: '14:00', status: 'scheduled', dept: 'Dermatology', avatar: 'PJ' },
  { id: '5', patient: 'Ravi Shankar', doctor: 'Dr. Meera Singh', time: '15:00', status: 'scheduled', dept: 'Pediatrics', avatar: 'RS' },
];

const topDoctors = [
  { name: 'Dr. Kavita Nair', specialty: 'General Medicine', patients: 520, revenue: '₹11.0L', rating: 4.8, avatar: 'KN' },
  { name: 'Dr. Meera Singh', specialty: 'Pediatrics', patients: 410, revenue: '₹5.4L', rating: 4.6, avatar: 'MS' },
  { name: 'Dr. Anjali Desai', specialty: 'Gynecology', patients: 340, revenue: '₹4.7L', rating: 4.9, avatar: 'AD' },
  { name: 'Dr. Priya Sharma', specialty: 'Cardiology', patients: 320, revenue: '₹9.8L', rating: 4.8, avatar: 'PS' },
];

const statCards = [
  { 
    label: "Today's Appointments", 
    value: '42', 
    change: '+12%', 
    up: true, 
    icon: CalendarDaysIcon, 
    gradient: 'from-blue-500 to-blue-600',
    bgLight: 'bg-blue-50',
    textLight: 'text-blue-600'
  },
  { 
    label: 'Total Patients', 
    value: '12,450', 
    change: '+8.5%', 
    up: true, 
    icon: UserGroupIcon, 
    gradient: 'from-emerald-500 to-emerald-600',
    bgLight: 'bg-emerald-50',
    textLight: 'text-emerald-600'
  },
  { 
    label: 'Monthly Revenue', 
    value: '₹45.0L', 
    change: '+15.2%', 
    up: true, 
    icon: CurrencyRupeeIcon, 
    gradient: 'from-amber-500 to-orange-500',
    bgLight: 'bg-amber-50',
    textLight: 'text-amber-600'
  },
  { 
    label: 'Bed Occupancy', 
    value: '78%', 
    change: '-3%', 
    up: false, 
    icon: RectangleStackIcon, 
    gradient: 'from-rose-500 to-pink-500',
    bgLight: 'bg-rose-50',
    textLight: 'text-rose-600'
  },
];

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    confirmed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    in_progress: 'bg-amber-100 text-amber-700 border-amber-200',
    completed: 'bg-gray-100 text-gray-600 border-gray-200',
    scheduled: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${styles[status] || styles.scheduled}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === 'confirmed' ? 'bg-emerald-500' :
        status === 'in_progress' ? 'bg-amber-500' :
        status === 'completed' ? 'bg-gray-400' : 'bg-blue-500'
      }`} />
      {status.replace('_', ' ')}
    </span>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, Dr. Rajesh Kumar. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
            <CalendarDaysIcon className="w-4 h-4 text-gray-400" />
            {new Date().toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Card key={card.label} className="p-5 group">
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                card.up 
                  ? 'bg-emerald-100 text-emerald-700' 
                  : 'bg-rose-100 text-rose-700'
              }`}>
                {card.up ? <ArrowUpIcon className="w-3 h-3" /> : <ArrowDownIcon className="w-3 h-3" />}
                {card.change}
              </span>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-bold text-gray-900 tracking-tight">{card.value}</div>
              <div className="text-sm text-gray-500 mt-1">{card.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
              <p className="text-sm text-gray-500 mt-0.5">Monthly revenue vs expenses</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-gray-600">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="text-gray-600">Expenses</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12, fill: '#94a3b8' }} 
                axisLine={false} 
                tickLine={false} 
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#94a3b8' }} 
                tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} 
                axisLine={false} 
                tickLine={false} 
              />
              <Tooltip
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: '1px solid #e2e8f0', 
                  fontSize: '13px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                }}
                formatter={(v) => [`₹${(Number(v) / 100000).toFixed(1)}L`, '']}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3b82f6" 
                fill="url(#revGrad)" 
                strokeWidth={2.5}
              />
              <Area 
                type="monotone" 
                dataKey="expenses" 
                stroke="#f43f5e" 
                fill="url(#expGrad)" 
                strokeWidth={2}
                strokeDasharray="6 4"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Patients by Department</h3>
            <p className="text-sm text-gray-500 mt-0.5">Distribution across departments</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie 
                data={departmentPie} 
                cx="50%" 
                cy="50%" 
                innerRadius={55} 
                outerRadius={80} 
                paddingAngle={4} 
                dataKey="value"
                strokeWidth={0}
              >
                {departmentPie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} className="hover:opacity-80 transition-opacity" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-4">
            {departmentPie.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="font-medium">{d.name}</span>
                <span className="text-gray-400">({d.value}%)</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Patient Traffic + Recent Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Patient Traffic This Week</h3>
              <p className="text-sm text-gray-500 mt-0.5">OPD, IPD, and emergency visits</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-gray-600">OPD</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-gray-600">IPD</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="text-gray-600">Emergency</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={patientTraffic} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis 
                dataKey="day" 
                tick={{ fontSize: 12, fill: '#94a3b8' }} 
                axisLine={false} 
                tickLine={false} 
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#94a3b8' }} 
                axisLine={false} 
                tickLine={false} 
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                }} 
              />
              <Bar dataKey="opd" name="OPD" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="ipd" name="IPD" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="emergency" name="Emergency" fill="#fbbf24" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Today's Appointments</h3>
              <p className="text-sm text-gray-500 mt-0.5">5 scheduled appointments</p>
            </div>
            <a href="/appointments" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
              View All →
            </a>
          </div>
          <div className="space-y-3">
            {recentAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <span className="text-white text-xs font-semibold">{apt.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                    {apt.patient}
                  </div>
                  <div className="text-xs text-gray-500 truncate mt-0.5">
                    {apt.doctor} · {apt.time}
                  </div>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Doctors + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Top Performing Doctors</h3>
              <p className="text-sm text-gray-500 mt-0.5">Based on patient visits and revenue</p>
            </div>
            <a href="/doctors" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
              View All →
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Doctor</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Patients</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Revenue</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
                </tr>
              </thead>
              <tbody>
                {topDoctors.map((doc) => (
                  <tr key={doc.name} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-sm">
                          <span className="text-white text-xs font-semibold">{doc.avatar}</span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{doc.name}</div>
                          <div className="text-xs text-gray-500">{doc.specialty}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-medium text-gray-700">{doc.patients}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-semibold text-gray-900">{doc.revenue}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-semibold text-gray-700">{doc.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-gray-900">Quick Stats</h3>
            <p className="text-sm text-gray-500 mt-0.5">Hospital overview at a glance</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center mb-3 shadow-sm">
                <UserCircleIcon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">85</div>
              <div className="text-sm text-gray-600 mt-1">Active Doctors</div>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center mb-3 shadow-sm">
                <UserGroupIcon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">12,450</div>
              <div className="text-sm text-gray-600 mt-1">Registered Patients</div>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center mb-3 shadow-sm">
                <RectangleStackIcon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">185/240</div>
              <div className="text-sm text-gray-600 mt-1">Beds Occupied</div>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-rose-500 flex items-center justify-center mb-3 shadow-sm">
                <CurrencyRupeeIcon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">₹45.0L</div>
              <div className="text-sm text-gray-600 mt-1">This Month Revenue</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
