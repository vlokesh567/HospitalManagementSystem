import { BellIcon, MagnifyingGlassIcon, Bars3Icon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useTheme } from '@/contexts/ThemeContext';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '@/store/slices/uiSlice';
import { notifications } from '@/data/dummy';
import { useState, useRef, useEffect } from 'react';

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const dispatch = useDispatch();
  const [showNotif, setShowNotif] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-[72px] bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-4 lg:px-6">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button onClick={() => dispatch(toggleSidebar())}
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
          <Bars3Icon className="w-5 h-5" />
        </button>

        <div className={`relative hidden sm:flex items-center transition-all duration-200 ${searchFocused ? 'w-80' : 'w-64'}`}>
          <MagnifyingGlassIcon className="absolute left-3 w-4 h-4 text-gray-400" />
          <input
            name="global-search"
            id="global-search"
            type="text"
            placeholder="Search patients, doctors, invoices..."
            className={`w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border rounded-xl
              text-gray-900 placeholder:text-gray-400
              transition-all duration-200 focus:outline-none
              ${searchFocused
                ? 'border-blue-400 bg-white shadow-sm focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]'
                : 'border-gray-200 hover:border-gray-300'
              }`}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button onClick={toggle}
          className="p-2.5 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
        </button>

        <div className="relative" ref={notifRef}>
          <button onClick={() => setShowNotif(!showNotif)}
            className="relative p-2.5 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
            <BellIcon className="w-5 h-5" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white">
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                  <span className="text-xs font-medium text-blue-600 cursor-pointer hover:text-blue-700 transition-colors">Mark all read</span>
                </div>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.slice(0, 5).map((n) => (
                  <div key={n.id} className={`px-5 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors ${!n.read ? 'bg-blue-50/50' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        n.type === 'error' ? 'bg-rose-500' :
                        n.type === 'warning' ? 'bg-amber-500' :
                        n.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">{n.title}</div>
                        <div className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">{n.message}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 text-center border-t border-gray-100 bg-gray-50">
                <a href="/notifications" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                  View all notifications →
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="w-px h-6 bg-gray-200 mx-2" />

        <div className="flex items-center gap-3 pl-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-sm">
            <span className="text-white font-semibold text-xs">RK</span>
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-semibold text-gray-900 leading-tight">Dr. Rajesh</div>
            <div className="text-xs text-gray-500 leading-tight mt-0.5">Admin</div>
          </div>
        </div>
      </div>
    </header>
  );
}
