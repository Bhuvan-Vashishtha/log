import { useState, useContext } from 'react';
import {
  Menu,
  Home,
  BarChart3,
  Settings,
  LogOut,
  Search,
  AlertCircle,
  AlertTriangle,
  FileText,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  X,
  Activity,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import LogTable from './components/LogTable';
import LogFilters from './components/LogFilters';
import LogAnalytics from './components/LogAnalytics';
import { ThemeContext } from './context/ThemeContext';

// Sidebar Component - Dark/Light Theme
function Sidebar({ isOpen, onClose, activeTab, onTabChange }) {
  const { isDark } = useContext(ThemeContext);
  const mainMenuItems = [
    { icon: Home, label: 'Overview', tabId: 'overview' },
    { icon: FileText, label: 'Logs', tabId: 'logs' },
    { icon: BarChart3, label: 'Analytics', tabId: 'analytics' },
    { icon: AlertCircle, label: 'Alerts', tabId: 'alerts', badge: 3 },
  ];

  const settingsItems = [
    { icon: Settings, label: 'Settings', tabId: 'settings' },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-20"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed left-0 top-0 h-screen w-64 ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'} shadow-lg transform transition-transform duration-300 z-30 md:relative md:transform-none md:translate-x-0 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className={`p-4 border-b ${isDark ? 'border-gray-800' : 'border-gray-300'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 flex items-center justify-center flex-shrink-0 rounded-full overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-gray-200'}`}>
                <img src="/logo.svg" alt="LogStream" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-xl font-bold">LogStream</h1>
            </div>
            <button
              onClick={onClose}
              className={`md:hidden ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Menu */}
        <div className="flex-1 overflow-y-auto">
          {/* Main Menu */}
          <nav className="px-3 py-4">
            {mainMenuItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = item.tabId && activeTab === item.tabId;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (item.tabId) {
                      onTabChange(item.tabId);
                      onClose();
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg mb-1 transition-colors ${
                    isActive
                      ? isDark ? 'bg-gray-800 text-white' : 'bg-blue-100 text-blue-900'
                      : isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>


          {/* Settings Section */}
          <div className={`px-3 py-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-300'}`}>
            <h3 className={`text-xs uppercase font-semibold px-3 mb-3 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
              Settings
            </h3>
            {settingsItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (item.tabId) {
                      onTabChange(item.tabId);
                      onClose();
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 transition-colors ${isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'}`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Logout Button */}
        <div className={`p-3 border-t ${isDark ? 'border-gray-800' : 'border-gray-300'}`}>
          <button className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isDark ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'}`}>
            <LogOut size={18} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}

// Navbar Component - Dark Theme
function Navbar({ onMenuClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-300'} border-b sticky top-0 z-10`}>
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={onMenuClick}
          className={`md:hidden ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
        >
          <Menu size={20} />
        </button>

        <div className="flex-1 mx-4 max-w-md">
          <div className="relative">
            <Search
              size={16}
              className={`absolute left-3 top-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}
            />
            <input
              type="text"
              placeholder="Search logs, services, errors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent border ${
                isDark 
                  ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                  : 'bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-400'
              }`}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Time Range */}
          <button className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
            isDark ? 'text-gray-300 bg-gray-800 hover:bg-gray-700' : 'text-gray-700 bg-gray-200 hover:bg-gray-300'
          }`}>
            Last 12 hours
            <ChevronDown size={16} />
          </button>

          {/* Notification Bell */}
          <button className={`relative p-2 rounded-lg transition-colors ${
            isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
          }`}>
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
            }`}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Profile */}
          <button className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors font-medium ${
            isDark ? 'text-gray-300 bg-gray-800 hover:bg-gray-700' : 'text-white bg-blue-600 hover:bg-blue-700'
          }`}>
            JD
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Metric Card Component
function MetricCard({ icon: Icon, title, value, trend, trendUp = true, isDark }) {
  return (
    <div className={`rounded-lg p-6 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{title}</p>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</p>
        </div>
        <Icon size={24} className={isDark ? 'text-gray-600' : 'text-gray-400'} />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 mt-4 text-sm font-medium ${
          trendUp ? 'text-red-400' : 'text-green-400'
        }`}>
          {trendUp ? (
            <TrendingUp size={16} />
          ) : (
            <TrendingDown size={16} />
          )}
          {trend}
        </div>
      )}
    </div>
  );
}

// Service Status Card
function ServiceStatus({ name, status, uptime, isDark }) {
  const statusColors = {
    Healthy: 'text-green-400',
    Warning: 'text-yellow-400',
    Error: 'text-red-400',
  };

  const statusDotColors = {
    Healthy: 'bg-green-500',
    Warning: 'bg-yellow-500',
    Error: 'bg-red-500',
  };

  return (
    <div className={`flex items-center justify-between py-3 border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${statusDotColors[status]}`}></div>
        <div>
          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{name}</p>
          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{`Uptime: ${uptime}`}</p>
        </div>
      </div>
      <p className={`text-sm font-semibold ${statusColors[status]}`}>{status}</p>
    </div>
  );
}

// Sample log data
const sampleLogs = [
  {
    id: 1,
    timestamp: '2026-03-19 10:23:45',
    service: 'API Server',
    severity: 'error',
    message: 'Database connection failed - unable to connect to primary instance',
  },
  {
    id: 2,
    timestamp: '2026-03-19 10:22:30',
    service: 'System Monitor',
    severity: 'warning',
    message: 'High memory usage detected - 85% capacity',
  },
  {
    id: 3,
    timestamp: '2026-03-19 10:21:15',
    service: 'Auth Service',
    severity: 'info',
    message: 'User login successful - session created',
  },
  {
    id: 4,
    timestamp: '2026-03-19 10:20:00',
    service: 'API Server',
    severity: 'error',
    message: 'Request timeout - processing took longer than expected',
  },
  {
    id: 5,
    timestamp: '2026-03-19 10:19:45',
    service: 'Cache Manager',
    severity: 'info',
    message: 'Cache cleared successfully - freed 512MB of memory',
  },
  {
    id: 6,
    timestamp: '2026-03-19 10:18:30',
    service: 'System Monitor',
    severity: 'warning',
    message: 'Disk space running low - 90% capacity on /data partition',
  },
  {
    id: 7,
    timestamp: '2026-03-19 10:17:15',
    service: 'Backup Service',
    severity: 'info',
    message: 'Backup completed successfully - 125GB backed up',
  },
  {
    id: 8,
    timestamp: '2026-03-19 10:16:00',
    service: 'Payment Gateway',
    severity: 'error',
    message: 'Payment processing failed - connection to payment provider unavailable',
  },
  {
    id: 9,
    timestamp: '2026-03-19 10:15:30',
    service: 'Email Service',
    severity: 'warning',
    message: 'Email queue backup - 5000 emails pending delivery',
  },
  {
    id: 10,
    timestamp: '2026-03-19 10:14:45',
    service: 'Database',
    severity: 'info',
    message: 'Maintenance window started - replication lag: 2.5s',
  },
  {
    id: 11,
    timestamp: '2026-03-19 10:14:00',
    service: 'Load Balancer',
    severity: 'error',
    message: 'Backend server became unavailable - health check failed',
  },
  {
    id: 12,
    timestamp: '2026-03-19 10:13:15',
    service: 'Storage Service',
    severity: 'warning',
    message: 'Slow read performance detected - average latency 450ms',
  },
  {
    id: 13,
    timestamp: '2026-03-19 10:12:30',
    service: 'Search Engine',
    severity: 'info',
    message: 'Index rebuild completed - 2.3M documents indexed',
  },
  {
    id: 14,
    timestamp: '2026-03-19 10:11:45',
    service: 'API Server',
    severity: 'error',
    message: 'OutOfMemoryError - heap size exceeded limit',
  },
  {
    id: 15,
    timestamp: '2026-03-19 10:10:00',
    service: 'Notification Service',
    severity: 'info',
    message: 'Push notification delivered - 50000 devices notified',
  },
];

// Main App Component
function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [appliedFilters, setAppliedFilters] = useState({
    severity: null,
    serviceName: null,
    startDate: null,
    endDate: null,
  });
  const [settings, setSettings] = useState({
    emailAlerts: true,
    pushNotifications: true,
    smsAlerts: false,
    dataRetention: '30 Days',
  });
  const [savedMessage, setSavedMessage] = useState(false);

  const { isDark, toggleTheme } = useContext(ThemeContext);

  const filteredLogs = sampleLogs.filter((log) => {
    if (appliedFilters.severity && log.severity !== appliedFilters.severity)
      return false;
    if (
      appliedFilters.serviceName &&
      !log.service.toLowerCase().includes(appliedFilters.serviceName.toLowerCase())
    )
      return false;
    return true;
  });

  const handleApplyFilters = (filters) => {
    setAppliedFilters(filters);
  };

  const handleClearFilters = () => {
    setAppliedFilters({
      severity: null,
      serviceName: null,
      startDate: null,
      endDate: null,
    });
  };

  const services = [
    { name: 'api-gateway', status: 'Healthy', uptime: '99.99%' },
    { name: 'auth-service', status: 'Healthy', uptime: '99.95%' },
    { name: 'user-service', status: 'Warning', uptime: '99.12%' },
    { name: 'payment-service', status: 'Healthy', uptime: '99.99%' },
    { name: 'notification-service', status: 'Error', uptime: '95.50%' },
  ];

  const alerts = [
    { id: 1, severity: 'error', service: 'Payment Service', message: 'Payment processing failed - connection timeout', timestamp: '2026-03-19 10:25:30', resolved: false },
    { id: 2, severity: 'warning', service: 'API Gateway', message: 'High latency detected - response time 2.5s', timestamp: '2026-03-19 10:24:15', resolved: false },
    { id: 3, severity: 'error', service: 'Database', message: 'Replication lag exceeded threshold - 5.2s', timestamp: '2026-03-19 10:22:00', resolved: true },
    { id: 4, severity: 'warning', service: 'Storage Service', message: 'Disk space running low - 92% capacity', timestamp: '2026-03-19 10:20:45', resolved: false },
    { id: 5, severity: 'error', service: 'Load Balancer', message: 'Backend server health check failed', timestamp: '2026-03-19 10:18:30', resolved: false },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'logs', label: 'Logs', icon: FileText },
    { id: 'alerts', label: 'Alerts', icon: AlertCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`flex h-screen ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Main Content Area */}
        <div className={`flex-1 overflow-y-auto ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
          <div className="p-6 max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className={`text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {tabs.find(t => t.id === activeTab)?.label}
              </h1>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                {activeTab === 'overview' && 'Monitor your distributed system logs in real-time'}
                {activeTab === 'analytics' && 'View detailed analytics and charts'}
                {activeTab === 'logs' && 'Explore all system logs'}
                {activeTab === 'alerts' && 'View and manage active alerts'}
                {activeTab === 'settings' && 'Configure application settings'}
              </p>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <>
                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <MetricCard
                    icon={FileText}
                    title="Total Logs"
                    value="289,432"
                    trend="↓15%"
                    trendUp={true}
                    isDark={isDark}
                  />
                  <MetricCard
                    icon={AlertCircle}
                    title="Errors"
                    value="1,247"
                    trend="↑12%"
                    trendUp={false}
                    isDark={isDark}
                  />
                  <MetricCard
                    icon={AlertTriangle}
                    title="Warnings"
                    value="3,891"
                    trend="↑8%"
                    trendUp={false}
                    isDark={isDark}
                  />
                  <MetricCard
                    icon={Activity}
                    title="Success Rate"
                    value="99.6%"
                    trend={null}
                    isDark={isDark}
                  />
                </div>

                {/* Services Status */}
                <div className={`rounded-lg p-6 border mb-8 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
                  <h2 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Services Status</h2>
                  <div className="space-y-2">
                    {services.map((service, idx) => (
                      <ServiceStatus
                        key={idx}
                        name={service.name}
                        status={service.status}
                        uptime={service.uptime}
                        isDark={isDark}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className={`rounded-lg p-6 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
                <h2 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Log Activity Analytics</h2>
                <div className={`rounded-lg p-6 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                  <LogAnalytics />
                </div>
              </div>
            )}

            {/* Logs Tab */}
            {activeTab === 'logs' && (
              <div className="mb-8">
                <LogFilters
                  onApplyFilters={handleApplyFilters}
                  onClear={handleClearFilters}
                />
                <LogTable logs={filteredLogs} />
              </div>
            )}

            {/* Alerts Tab */}
            {activeTab === 'alerts' && (
              <div className="mb-8">
                <div className={`rounded-lg border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
                  <div className="p-6">
                    <h2 className={`text-lg font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      Active Alerts ({alerts.filter(a => !a.resolved).length})
                    </h2>
                    <div className="space-y-3">
                      {alerts.map((alert) => {
                        const severityColors = {
                          error: 'border-l-4 border-red-500',
                          warning: 'border-l-4 border-yellow-500',
                        };
                        const severityBgColors = {
                          error: isDark ? 'bg-red-900/20' : 'bg-red-50',
                          warning: isDark ? 'bg-yellow-900/20' : 'bg-yellow-50',
                        };
                        const severityTextColors = {
                          error: 'text-red-400',
                          warning: 'text-yellow-400',
                        };
                        return (
                          <div
                            key={alert.id}
                            className={`p-4 rounded-lg ${severityColors[alert.severity]} ${severityBgColors[alert.severity]} ${alert.resolved ? 'opacity-50' : ''}`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <AlertTriangle className={severityTextColors[alert.severity]} size={16} />
                                  <span className={`text-sm font-semibold uppercase tracking-wide ${
                                    alert.severity === 'error' 
                                      ? isDark ? 'text-red-400' : 'text-red-600'
                                      : isDark ? 'text-yellow-400' : 'text-yellow-600'
                                  }`}>
                                    {alert.severity}
                                  </span>
                                  {alert.resolved && (
                                    <span className={`text-xs font-medium px-2 py-1 rounded ${isDark ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700'}`}>
                                      RESOLVED
                                    </span>
                                  )}
                                </div>
                                <p className={`font-medium mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{alert.message}</p>
                                <div className="flex items-center gap-4 text-xs">
                                  <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Service: {alert.service}</span>
                                  <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{alert.timestamp}</span>
                                </div>
                              </div>
                              {!alert.resolved && (
                                <button className="ml-4 px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                                  Resolve
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className={`max-w-2xl`}>
                <div className={`rounded-lg p-6 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
                  <h2 className={`text-lg font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Settings</h2>
                  
                  {/* Theme Settings */}
                  <div className={`mb-6 pb-6 border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
                    <h3 className={`text-sm font-semibold mb-3 uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Appearance</h3>
                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Dark Mode</span>
                      <button 
                        onClick={toggleTheme}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          isDark ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          isDark ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  </div>

                  {/* Notification Settings */}
                  <div className={`mb-6 pb-6 border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
                    <h3 className={`text-sm font-semibold mb-3 uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Notifications</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Email Alerts</span>
                        <input 
                          type="checkbox" 
                          checked={settings.emailAlerts}
                          onChange={(e) => setSettings({...settings, emailAlerts: e.target.checked})}
                          className="w-4 h-4 rounded cursor-pointer" 
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Push Notifications</span>
                        <input 
                          type="checkbox" 
                          checked={settings.pushNotifications}
                          onChange={(e) => setSettings({...settings, pushNotifications: e.target.checked})}
                          className="w-4 h-4 rounded cursor-pointer" 
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>SMS Alerts</span>
                        <input 
                          type="checkbox" 
                          checked={settings.smsAlerts}
                          onChange={(e) => setSettings({...settings, smsAlerts: e.target.checked})}
                          className="w-4 h-4 rounded cursor-pointer" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Log Retention */}
                  <div className={`mb-6 pb-6 border-b ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
                    <h3 className={`text-sm font-semibold mb-3 uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Data Retention</h3>
                    <div className="flex items-center gap-3">
                      <select 
                        value={settings.dataRetention}
                        onChange={(e) => setSettings({...settings, dataRetention: e.target.value})}
                        className={`px-3 py-2 rounded-lg text-sm border cursor-pointer ${
                          isDark 
                            ? 'bg-gray-700 border-gray-600 text-white' 
                            : 'bg-white border-gray-300 text-gray-900'
                        }`}
                      >
                        <option>7 Days</option>
                        <option>30 Days</option>
                        <option>90 Days</option>
                        <option>1 Year</option>
                      </select>
                    </div>
                  </div>

                  {/* Save Button */}
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => {
                        setSavedMessage(true);
                        setTimeout(() => setSavedMessage(false), 2000);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Save Changes
                    </button>
                    {savedMessage && (
                      <span className={`text-sm font-medium ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                        ✓ Settings saved successfully
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
