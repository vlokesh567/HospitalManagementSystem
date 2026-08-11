import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import {
  HomeIcon, UsersIcon, CalendarDaysIcon, UserGroupIcon,
  BuildingOffice2Icon, RectangleStackIcon, BeakerIcon, CurrencyRupeeIcon,
  ShieldCheckIcon, ClockIcon, TruckIcon,
  ArchiveBoxIcon, ChartBarIcon, BellIcon, DocumentTextIcon,
  ClipboardDocumentListIcon, HeartIcon, PhotoIcon, BriefcaseIcon,
  IdentificationIcon, Cog6ToothIcon, ChevronLeftIcon, ChevronRightIcon,
  XMarkIcon, MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { toggleCollapse, closeSidebar } from '@/store/slices/uiSlice';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  group: string;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: HomeIcon, group: 'Main' },
  { label: 'Hospitals', path: '/hospitals', icon: BuildingOffice2Icon, group: 'Admin' },
  { label: 'Appointments', path: '/appointments', icon: CalendarDaysIcon, group: 'Clinical' },
  { label: 'Patients', path: '/patients', icon: UsersIcon, group: 'Clinical' },
  { label: 'Doctors', path: '/doctors', icon: UserGroupIcon, group: 'Clinical' },
  { label: 'Nurses', path: '/nurses', icon: HeartIcon, group: 'Clinical' },
  { label: 'Departments', path: '/departments', icon: BriefcaseIcon, group: 'Clinical' },
  { label: 'OPD', path: '/opd', icon: ClipboardDocumentListIcon, group: 'Clinical' },
  { label: 'IPD / Admissions', path: '/ipd', icon: RectangleStackIcon, group: 'Clinical' },
  { label: 'Bed Management', path: '/beds', icon: RectangleStackIcon, group: 'Facility' },
  { label: 'Pharmacy', path: '/pharmacy', icon: BriefcaseIcon, group: 'Facility' },
  { label: 'Laboratory', path: '/laboratory', icon: BeakerIcon, group: 'Facility' },
  { label: 'Radiology', path: '/radiology', icon: PhotoIcon, group: 'Facility' },
  { label: 'Operation Theatre', path: '/ot', icon: ClockIcon, group: 'Facility' },
  { label: 'Ambulance', path: '/ambulance', icon: TruckIcon, group: 'Facility' },
  { label: 'Billing', path: '/billing', icon: CurrencyRupeeIcon, group: 'Finance' },
  { label: 'Insurance', path: '/insurance', icon: ShieldCheckIcon, group: 'Finance' },
  { label: 'Inventory', path: '/inventory', icon: ArchiveBoxIcon, group: 'Operations' },
  { label: 'Human Resources', path: '/hr', icon: UserGroupIcon, group: 'Operations' },
  { label: 'Reports & Analytics', path: '/reports', icon: ChartBarIcon, group: 'Analytics' },
  { label: 'Documents', path: '/documents', icon: DocumentTextIcon, group: 'Admin' },
  { label: 'Notifications', path: '/notifications', icon: BellIcon, group: 'Admin' },
  { label: 'Audit Logs', path: '/audit-logs', icon: IdentificationIcon, group: 'Admin' },
  { label: 'Patient Portal', path: '/patient-portal', icon: UsersIcon, group: 'Portal' },
  { label: 'Settings', path: '/settings', icon: Cog6ToothIcon, group: 'System' },
];

const groups = ['Main', 'Admin', 'Clinical', 'Facility', 'Finance', 'Operations', 'Analytics', 'Portal', 'System'];

export default function Sidebar() {
  const { sidebarCollapsed, sidebarOpen } = useSelector((s: RootState) => s.ui);
  const dispatch = useDispatch();
  const collapsed = sidebarCollapsed;

  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchRef.current?.focus();
    }
    if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
      e.preventDefault();
      searchRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return navItems;
    const q = searchQuery.toLowerCase();
    return navItems.filter((item) =>
      item.label.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredGroups = useMemo(() => {
    if (!searchQuery.trim()) return groups;
    const seen = new Set<string>();
    return filteredItems.map((item) => item.group).filter((g) => {
      if (seen.has(g)) return false;
      seen.add(g);
      return true;
    });
  }, [filteredItems, searchQuery]);

  const highlightMatch = useCallback((text: string) => {
    if (!searchQuery.trim()) return text;
    const q = searchQuery.toLowerCase();
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="bg-blue-100 text-blue-700 rounded-sm px-0.5">{text.slice(idx, idx + q.length)}</mark>
        {text.slice(idx + q.length)}
      </>
    );
  }, [searchQuery]);

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm" onClick={() => dispatch(closeSidebar())} />
      )}

      <aside className={`
        fixed top-0 left-0 z-50 h-full bg-white flex flex-col
        border-r border-gray-100
        transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static
        ${collapsed ? 'lg:w-[76px]' : 'lg:w-[280px]'}
        w-[280px]
      `}>
        {/* Header */}
        <div className={`flex items-center h-[72px] px-5 border-b border-gray-100 ${collapsed ? 'lg:justify-center lg:px-2' : 'justify-between'}`}>
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span className="text-white font-bold text-sm">H+</span>
              </div>
              <div>
                <div className="text-base font-bold text-gray-900 tracking-tight">HMS Pro</div>
                <div className="text-xs text-gray-500 leading-tight mt-0.5">Healthcare Platform</div>
              </div>
            </div>
          )}
          <div className="flex items-center gap-1">
            <button onClick={() => dispatch(toggleCollapse())}
              className="hidden lg:flex p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
              {collapsed ? <ChevronRightIcon className="w-4 h-4" /> : <ChevronLeftIcon className="w-4 h-4" />}
            </button>
            <button onClick={() => dispatch(closeSidebar())}
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-400">
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search */}
        {!collapsed && (
          <div className="px-4 pt-5 pb-2">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search modules..."
                className="w-full pl-10 pr-8 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl
                  text-gray-900 placeholder:text-gray-400
                  focus:outline-none focus:border-blue-400
                  focus:bg-white
                  focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]
                  transition-all duration-150"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-gray-200 text-gray-400 transition-colors"
                >
                  <XMarkIcon className="w-3.5 h-3.5" />
                </button>
              )}
              {!searchQuery && (
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 bg-white border border-gray-200 rounded-md px-1.5 py-0.5 font-mono pointer-events-none">
                  ⌘K
                </kbd>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {filteredGroups.map((group, gi) => {
            const items = filteredItems.filter((n) => n.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className={`${gi > 0 ? 'mt-6' : ''}`}>
                {!collapsed && (
                  <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    {group}
                  </div>
                )}
                <div className="space-y-1">
                  {items.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setSearchQuery('')}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl transition-all duration-200
                        ${collapsed ? 'lg:justify-center lg:px-2 lg:py-3 px-3 py-2.5' : 'px-3 py-2.5'}
                        ${isActive
                          ? 'bg-blue-50 text-blue-600 shadow-sm'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`
                      }
                      title={collapsed ? item.label : undefined}
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {!collapsed && <span className="text-sm font-medium truncate">{highlightMatch(item.label)}</span>}
                    </NavLink>
                  ))}
                </div>
              </div>
            );
          })}
          {!collapsed && searchQuery && filteredItems.length === 0 && (
            <div className="py-12 text-center">
              <MagnifyingGlassIcon className="w-10 h-10 mx-auto text-gray-300 mb-3" />
              <p className="text-sm text-gray-500 font-medium">No modules found</p>
              <p className="text-xs text-gray-400 mt-1">for "{searchQuery}"</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                Clear search
              </button>
            </div>
          )}
        </nav>

        {/* Footer User Card */}
        <div className={`border-t border-gray-100 p-4 ${collapsed ? 'flex justify-center' : ''}`}>
          {!collapsed ? (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-white font-semibold text-xs">RK</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-gray-900 truncate">Dr. Rajesh Kumar</div>
                <div className="text-xs text-gray-500 truncate mt-0.5">Hospital Admin</div>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-sm">
              <span className="text-white font-semibold text-xs">RK</span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
