import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Boxes, Warehouse, Building2, Truck,
  ShoppingCart, ShoppingBag, Users, Clock, MapPin, BarChart3,
  Settings, Menu, X, Bell, Search, ChevronDown, LogOut,
  ChevronLeft, ChevronRight, Sparkles, CheckCircle2, AlertTriangle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ROLE_NAV, ROLES, RECENT_ACTIVITY } from '@/data/mockData';
import { getRolePermissions, sanitizeActivityMessage } from '@/lib/permissions';
import { cn } from '@/lib/utils';
import companyLogo from '@/assets/Logo.webp';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  group: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/', group: 'Overview' },
  { id: 'inventory', label: 'Inventory', icon: Boxes, path: '/inventory', group: 'Supply Chain' },
  { id: 'products', label: 'Products', icon: Package, path: '/products', group: 'Supply Chain' },
  { id: 'warehouses', label: 'Warehouses', icon: Warehouse, path: '/warehouses', group: 'Supply Chain' },
  { id: 'branches', label: 'Branches', icon: Building2, path: '/branches', group: 'Supply Chain' },
  { id: 'distribution', label: 'Distribution', icon: Truck, path: '/distribution', group: 'Operations' },
  { id: 'purchase', label: 'Purchase', icon: ShoppingCart, path: '/purchase', group: 'Operations' },
  { id: 'sales', label: 'Sales', icon: ShoppingBag, path: '/sales', group: 'Operations' },
  { id: 'employees', label: 'Employees', icon: Users, path: '/employees', group: 'People & Field' },
  { id: 'attendance', label: 'Attendance', icon: Clock, path: '/attendance', group: 'People & Field' },
  { id: 'gps', label: 'GPS Tracking', icon: MapPin, path: '/gps', group: 'People & Field' },
  { id: 'reports', label: 'Reports', icon: BarChart3, path: '/reports', group: 'System' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings', group: 'System' },
];

const NAV_GROUPS = ['Overview', 'Supply Chain', 'Operations', 'People & Field', 'System'];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const { role, logout, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allowedNav = role ? ROLE_NAV[role] : [];
  const visibleItems = NAV_ITEMS.filter(item => allowedNav.includes(item.id));
  const currentNav = NAV_ITEMS.find(item => item.path === location.pathname);
  const currentPage = currentNav?.label || 'Dashboard';

  const quickMatches = quickSearch.trim()
    ? visibleItems.filter(item =>
      item.label.toLowerCase().includes(quickSearch.toLowerCase()) ||
      item.group.toLowerCase().includes(quickSearch.toLowerCase())
    )
    : [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderNavLinks = (expanded: boolean, onNavigate?: () => void) => (
    <div className="space-y-4">
      {NAV_GROUPS.map(group => {
        const items = visibleItems.filter(i => i.group === group);
        if (items.length === 0) return null;
        return (
          <div key={group}>
            {expanded ? (
              <p className="px-4 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-navy-400/90">
                {group}
              </p>
            ) : (
              <div className="mx-3 my-2 border-t border-navy-800/80" />
            )}
            <div className="space-y-0.5">
              {items.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={onNavigate}
                    title={!expanded ? item.label : undefined}
                    className={cn(
                      'group relative flex items-center gap-3 mx-2 rounded-xl text-sm font-medium transition-all duration-150',
                      expanded ? 'px-3 py-2.5' : 'justify-center px-2 py-2.5',
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-950/30'
                        : 'text-navy-200 hover:bg-navy-800/80 hover:text-white'
                    )}
                  >
                    <Icon
                      className={cn(
                        'w-[18px] h-[18px] shrink-0 transition-transform duration-150',
                        !isActive && 'group-hover:scale-105 text-navy-300 group-hover:text-white'
                      )}
                    />
                    {expanded && <span className="truncate">{item.label}</span>}
                    {expanded && isActive && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white/90" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50/90 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          'hidden md:flex flex-col bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white border-r border-navy-800/80 transition-all duration-300 shrink-0',
          sidebarOpen ? 'w-64' : 'w-[74px]'
        )}
      >
        {/* Brand Header */}
        <div
          className={cn(
            'border-b border-navy-800/80 transition-all',
            sidebarOpen ? 'px-4 py-5' : 'px-2 py-4'
          )}
        >
          <Link
            to="/"
            className={cn(
              'flex transition-all',
              sidebarOpen ? 'flex-col items-center text-center gap-2' : 'items-center justify-center'
            )}
          >
            <img
              src={companyLogo}
              alt="Shreya Agro Foods Ltd."
              className={cn(
                'object-contain transition-all',
                sidebarOpen ? 'h-16 w-auto' : 'h-10 w-10'
              )}
            />
            {sidebarOpen && (
              <div className="min-w-0">
                <h1 className="font-bold text-sm tracking-tight text-white leading-snug">
                  Shreya Agro Foods Ltd.
                </h1>
                <p className="text-[11px] text-navy-300 mt-0.5 leading-tight">
                  Authentic Taste. Trusted Quality.
                </p>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {renderNavLinks(sidebarOpen)}
        </nav>

        {/* Role & Collapse Footer */}
        <div className="p-3 border-t border-navy-800/80 space-y-2">

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center justify-center gap-2 w-full py-2 text-xs font-medium text-navy-300 hover:text-white rounded-lg hover:bg-navy-800/80 transition-colors"
            title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {sidebarOpen ? (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span>Collapse</span>
              </>
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white flex flex-col shadow-2xl">
            <div className="flex items-start justify-between px-4 py-5 border-b border-navy-800">
              <div className="flex flex-col items-start gap-2">
                <img
                  src={companyLogo}
                  alt="Shreya Agro Foods Ltd."
                  className="h-14 w-auto object-contain"
                />
                <div>
                  <h1 className="font-bold text-sm text-white">Shreya Agro Foods Ltd.</h1>
                  <p className="text-[11px] text-navy-300">Authentic Taste. Trusted Quality.</p>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-navy-300 hover:bg-navy-800 hover:text-white"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
              {renderNavLinks(true, () => setMobileOpen(false))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between px-4 md:px-6 shrink-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-600"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={companyLogo}
                alt="Shreya Agro Foods Ltd."
                className="h-9 w-auto object-contain sm:hidden"
              />
              <div className="min-w-0">
                <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                  <span>Shreya Agro Foods Ltd.</span>
                  <span>/</span>
                  <span className="text-orange-600">{currentNav?.group || 'Overview'}</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-navy-900 truncate leading-tight">
                  {currentPage}
                </h2>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Jump Search */}
            <div ref={searchRef} className="relative hidden sm:block">
              <div className="flex items-center bg-slate-100/90 border border-slate-200/70 rounded-xl px-3 py-1.5 focus-within:bg-white focus-within:border-navy-400 focus-within:ring-2 focus-within:ring-navy-500/10 transition-all">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={quickSearch}
                  onFocus={() => setSearchFocused(true)}
                  onChange={e => {
                    setQuickSearch(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Jump to module..."
                  className="bg-transparent border-none outline-none text-sm ml-2 w-40 lg:w-52 text-slate-700 placeholder:text-slate-400"
                />
                {quickSearch && (
                  <button
                    onClick={() => setQuickSearch('')}
                    className="text-slate-400 hover:text-slate-600"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {searchFocused && quickSearch.trim() && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50">
                  {quickMatches.length > 0 ? (
                    quickMatches.map(item => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            navigate(item.path);
                            setQuickSearch('');
                            setSearchFocused(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-left hover:bg-slate-50 text-slate-700"
                        >
                          <Icon className="w-4 h-4 text-navy-600" />
                          <span className="font-medium">{item.label}</span>
                          <span className="ml-auto text-[11px] text-slate-400">{item.group}</span>
                        </button>
                      );
                    })
                  ) : (
                    <p className="px-3 py-2 text-xs text-slate-400">No matching modules</p>
                  )}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full ring-2 ring-white" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                    <span className="text-sm font-semibold text-navy-900">Recent Alerts</span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">
                      {RECENT_ACTIVITY.length} updates
                    </span>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {RECENT_ACTIVITY.slice(0, 4).map(act => {
                      const canViewRevenue = getRolePermissions(role).viewRevenue;
                      return (
                        <div key={act.id} className="px-4 py-3 hover:bg-slate-50/80 flex items-start gap-2.5">
                          {act.type === 'stock' ? (
                            <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-slate-800 leading-snug">
                              {sanitizeActivityMessage(act.message, canViewRevenue)}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5">{act.user} • {act.time}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Profile & Role Switcher */}
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1.5 hover:bg-slate-100 rounded-xl border border-transparent hover:border-slate-200/80 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-800 to-navy-950 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                  {role?.charAt(0) || 'U'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-navy-900 leading-tight">{role}</p>
                  <p className="text-[11px] text-slate-500 leading-tight">Demo Account</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 overflow-hidden">
                  <div className="px-3.5 py-2 border-b border-slate-100 bg-slate-50/70">
                    <p className="text-xs font-semibold text-navy-900">Switch Demo Role</p>
                    <p className="text-[11px] text-slate-500">Preview role-based access</p>
                  </div>
                  <div className="py-1">
                    {ROLES.map(r => (
                      <button
                        key={r}
                        onClick={() => {
                          switchRole(r);
                          setProfileOpen(false);
                        }}
                        className={cn(
                          'w-full text-left px-3.5 py-2 text-sm flex items-center justify-between hover:bg-slate-50 transition-colors',
                          role === r ? 'bg-orange-50/80 text-orange-700 font-semibold' : 'text-slate-700'
                        )}
                      >
                        <span>{r}</span>
                        {role === r && <span className="h-2 w-2 rounded-full bg-orange-500" />}
                      </button>
                    ))}
                  </div>
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3.5 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-[1440px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
