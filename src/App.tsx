import React, { useState, useEffect } from 'react';
import { 
  Compass, LogIn, LogOut, RefreshCw, AlertTriangle, HelpCircle, 
  Sparkles, Shield, Bookmark, Heart, Award, Sun, Moon,
  Flame, Waves, Hammer, Tent, TreePine, Map, Notebook, Camera
} from 'lucide-react';
import { Scout, Patrol, Badge, AttendanceEvent, AdminLog, ELibraryFile, PhotoAlbum, SystemAlert, LogoConfig } from './types';

export const ScoutBrandingIcons: Record<string, React.ComponentType<any>> = {
  Compass, Shield, Award, Sparkles, Heart, Bookmark, Flame, Waves, Hammer, Tent, TreePine, Map, Notebook, Camera
};

import GuestPortal from './components/GuestPortal';
import LoginRegisterPortal from './components/LoginRegisterPortal';
import ScoutDashboard from './components/ScoutDashboard';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  // Theme state: 'dark' | 'light'
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  // App core state arrays
  const [scouts, setScouts] = useState<Scout[]>([]);
  const [patrols, setPatrols] = useState<Patrol[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [events, setEvents] = useState<AttendanceEvent[]>([]);
  const [logs, setLogs] = useState<AdminLog[]>([]);
  const [libraryFiles, setLibraryFiles] = useState<ELibraryFile[]>([]);
  const [albums, setAlbums] = useState<PhotoAlbum[]>([]);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [syncStatus, setSyncStatus] = useState<any>({});
  const [logoConfig, setLogoConfig] = useState<LogoConfig>({
    type: 'badge',
    text: '51',
    bgColor: '#3c080e',
    textColor: '#f59e0b',
    iconName: 'Compass',
    imageUrl: ''
  });

  // Active User session values
  const [user, setUser] = useState<any>(null); // User attributes from server
  const [scoutProfile, setScoutProfile] = useState<Scout | null>(null); // Linked scout profile details (if Scout role)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dashboardViewMode, setDashboardViewMode] = useState<'admin' | 'scout'>('admin');

  // Layout view selectors: 'guest' (public) | 'login' | 'dashboard' (authenticated logs)
  const [viewMode, setViewMode] = useState<'guest' | 'login' | 'dashboard'>('guest');

  // UI Toast message states
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [isPolling, setIsPolling] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // Central polling and files fetch
  const fetchAllData = async () => {
    setIsPolling(true);
    try {
      const scoutsRes = await fetch('/api/scouts');
      const scoutsData = await scoutsRes.json();
      setScouts(scoutsData || []);

      const patrolsRes = await fetch('/api/patrols');
      const patrolsData = await patrolsRes.json();
      setPatrols(patrolsData || []);

      const badgesRes = await fetch('/api/badges');
      const badgesData = await badgesRes.json();
      setBadges(badgesData || []);

      const eventsRes = await fetch('/api/events');
      const eventsData = await eventsRes.json();
      setEvents(eventsData || []);

      const logsRes = await fetch('/api/logs');
      const logsData = await logsRes.json();
      setLogs(logsData || []);

      const libRes = await fetch('/api/library');
      const libData = await libRes.json();
      setLibraryFiles(libData || []);

      const albRes = await fetch('/api/albums');
      const albData = await albRes.json();
      setAlbums(albData || []);

      const alertsRes = await fetch('/api/alerts');
      const alertsData = await alertsRes.json();
      setAlerts(alertsData || []);

      const syncRes = await fetch('/api/sync/status');
      const syncData = await syncRes.json();
      setSyncStatus(syncData || {});

      const logoRes = await fetch('/api/logo');
      const logoData = await logoRes.json();
      if (logoRes.ok && logoData && logoData.type) {
        setLogoConfig(logoData);
      }

      // Keep scoutProfile state fresh with the database copy if signed-in
      if (user && user.role === 'scout' && user.linkedScoutId) {
        const freshProfile = scoutsData.find((s: Scout) => s.id === user.linkedScoutId);
        if (freshProfile) {
          setScoutProfile(freshProfile);
        }
      }
      setIsOffline(false);
    } catch (err) {
      setIsOffline(true);
      console.warn('Real-time database sync is temporarily reconnecting... (The dev server might be booting up or restarting)');
    } finally {
      setTimeout(() => setIsPolling(false), 500);
    }
  };

  useEffect(() => {
    fetchAllData();
    // Real-time updates synchronization loop
    const loop = setInterval(fetchAllData, 7000);
    return () => clearInterval(loop);
  }, [user]);

  // Handle successful logins
  const handleLoginSuccess = (signedUser: any, linkedScout: any) => {
    setUser(signedUser);
    setScoutProfile(linkedScout);
    setIsLoggedIn(true);
    setViewMode('dashboard');
    
    // Auto-detect leadership status on session start
    const isLeader = signedUser.role === 'admin' || (linkedScout && (
      linkedScout.role?.toLowerCase().includes('leader') ||
      linkedScout.role?.toLowerCase().includes('scouter') ||
      linkedScout.role?.toLowerCase().includes('gsl') ||
      linkedScout.role?.toLowerCase().includes('commissioner')
    ));
    setDashboardViewMode(isLeader ? 'admin' : 'scout');
  };

  // --- REUSABLE AUDITING OPERATORS ---
  const getAuditHeaders = () => {
    return {
      'Content-Type': 'application/json',
      'x-admin-name': user ? user.name : 'Scout Guest',
      'x-admin-email': user ? user.email : 'colombo.scout51@gmail.com',
      'x-admin-role': user ? (user.role === 'admin' ? 'Leader' : 'Scout') : 'Guest'
    };
  };

  // Register Scout action
  const handleAddScout = async (scForm: Scout): Promise<boolean> => {
    try {
      const res = await fetch('/api/scouts', {
        method: 'POST',
        headers: getAuditHeaders(),
        body: JSON.stringify(scForm)
      });
      if (res.ok) {
        showNotification(`Profile for ${scForm.firstName} registered to database successfully.`, 'success');
        fetchAllData();
        return true;
      } else {
        const err = await res.json();
        showNotification(err.error || 'Identity conflict on ID card.', 'error');
        return false;
      }
    } catch (err) {
      showNotification('Network fault submitting scout data.', 'error');
      return false;
    }
  };

  // Modify Scout action
  const handleUpdateScout = async (scForm: Scout): Promise<boolean> => {
    try {
      const res = await fetch(`/api/scouts/${scForm.id}`, {
        method: 'PUT',
        headers: getAuditHeaders(),
        body: JSON.stringify(scForm)
      });
      if (res.ok) {
        showNotification(`Scout card ${scForm.firstName} updated correctly.`, 'success');
        fetchAllData();
        return true;
      } else {
        showNotification('Failed to modify scout profile details.', 'error');
        return false;
      }
    } catch (err) {
      showNotification('Network error.', 'error');
      return false;
    }
  };

  // Delete Scout profile
  const handleDeleteScout = async (sId: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/scouts/${sId}`, {
        method: 'DELETE',
        headers: getAuditHeaders()
      });
      if (res.ok) {
        showNotification(`Purged profile member: ${sId} from databases.`, 'info');
        fetchAllData();
        return true;
      } else {
        showNotification('Delete request rejected by server.', 'error');
        return false;
      }
    } catch (err) {
      showNotification('Network error.', 'error');
      return false;
    }
  };

  // Create Custom Patrol
  const handleAddPatrol = async (name: string, color: string, desc: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/patrols', {
        method: 'POST',
        headers: getAuditHeaders(),
        body: JSON.stringify({ name, color, description: desc })
      });
      if (res.ok) {
        showNotification(`Patrol unit "${name}" established successfully.`, 'success');
        fetchAllData();
        return true;
      } else {
        const err = await res.json();
        showNotification(err.error || 'Failed to create patrol.', 'error');
        return false;
      }
    } catch (err) {
      return false;
    }
  };

  const handleDeletePatrol = async (pId: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/patrols/${pId}`, {
        method: 'DELETE',
        headers: getAuditHeaders()
      });
      if (res.ok) {
        showNotification('Disbanded Patrol division successfully.', 'info');
        fetchAllData();
        return true;
      }
    } catch (err) {}
    return false;
  };

  // Attendances Scheduler events
  const handleAddEvent = async (title: string, date: string, type: string, location: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: getAuditHeaders(),
        body: JSON.stringify({ title, date, type, location })
      });
      if (res.ok) {
        showNotification(`Activity scheduled: "${title}".`, 'success');
        fetchAllData();
        return true;
      }
    } catch (err) {}
    return false;
  };

  const handleUpdateEventAttendance = async (event: AttendanceEvent): Promise<boolean> => {
    try {
      const res = await fetch(`/api/events/${event.id}`, {
        method: 'PUT',
        headers: getAuditHeaders(),
        body: JSON.stringify(event)
      });
      if (res.ok) {
        showNotification('Roll check updated.', 'success');
        fetchAllData();
        return true;
      }
    } catch (err) {}
    return false;
  };

  const handleDeleteEvent = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/events/${id}`, {
        method: 'DELETE',
        headers: getAuditHeaders()
      });
      if (res.ok) {
        showNotification('Activity canceled and removed from tracking calendar.', 'info');
        fetchAllData();
        return true;
      }
    } catch (err) {}
    return false;
  };

  // E-library manager
  const handleAddLibraryFile = async (title: string, fileName: string, desc: string, uploader: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/library', {
        method: 'POST',
        headers: getAuditHeaders(),
        body: JSON.stringify({ title, fileName, description: desc, uploadedBy: uploader })
      });
      if (res.ok) {
        showNotification(`Manual asset uploaded: "${title}"`, 'success');
        fetchAllData();
        return true;
      }
    } catch (e) {}
    return false;
  };

  const handleDeleteLibraryFile = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/library/${id}`, {
        method: 'DELETE',
        headers: getAuditHeaders()
      });
      if (res.ok) {
        showNotification('File removed from E-Library folders.', 'info');
        fetchAllData();
        return true;
      }
    } catch (e) {}
    return false;
  };

  // Toggle storage Alerts
  const handleToggleDriveFull = async (): Promise<boolean> => {
    try {
      const res = await fetch('/api/sync/toggle-full', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        showNotification(
          data.driveStorageFull 
            ? 'ALERT DISPATCHED: Google Drive associated with colombo.scout51@gmail.com is FULL!' 
            : 'ALERT CLEARED: Storage status reset back to normal.',
          data.driveStorageFull ? 'info' : 'success'
        );
        fetchAllData();
        return true;
      }
    } catch (e) {}
    return false;
  };

  // Changing credentials
  const handleChangeUserCredentials = async (newUsername: string, newPassword: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/users/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user.username, newUsername, newPassword })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        return true;
      } else {
        const err = await res.json();
        showNotification(err.error || 'Could not update login password.', 'error');
        return false;
      }
    } catch (err) {
      return false;
    }
  };

  // Disconnect log session
  const handleLogout = () => {
    setUser(null);
    setScoutProfile(null);
    setIsLoggedIn(false);
    setViewMode('guest');
    setDashboardViewMode('admin');
    showNotification('Portal session disconnected safely.', 'info');
  };

  const isUserLeader = isLoggedIn && user && (
    user.role === 'admin' ||
    (scoutProfile && (
      scoutProfile.role?.toLowerCase().includes('leader') ||
      scoutProfile.role?.toLowerCase().includes('scouter') ||
      scoutProfile.role?.toLowerCase().includes('gsl') ||
      scoutProfile.role?.toLowerCase().includes('commissioner')
    ))
  );

  return (
    <div className="bg-[#07090e] text-slate-350 min-h-screen flex flex-col font-sans relative antialiased selection:bg-amber-500/20 selection:text-amber-300">
      
      {/* Dynamic Maroon, Gold status bar background pattern */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-yellow-500 via-amber-500 to-amber-700"></div>

      {/* Offline/Reconnecting Alert Banner */}
      {isOffline && (
        <div className="bg-amber-600/15 border-b border-amber-500/10 text-amber-300 py-1.5 px-4 text-center text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-1.5 font-mono select-none animate-pulse sticky top-[2px] z-50">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
          <span>Sync Reconnecting... Autoretry in progress.</span>
        </div>
      )}

      {/* Real-time Toast Notifications */}
      {notification && (
        <div id="toast-hud-element" className="fixed top-6 right-6 z-50 flex items-center space-x-3 bg-[#0d1117] border-2 border-amber-500/40 text-slate-100 py-3.5 px-5 rounded-xl shadow-[0_12px_45px_rgba(245,158,11,0.15)] max-w-sm animate-fade-in select-none">
          <span className={`w-2.5 h-2.5 rounded-full ${notification.type === 'success' ? 'bg-emerald-500 animate-pulse' : notification.type === 'error' ? 'bg-rose-500' : 'bg-amber-500'}`}></span>
          <p className="text-xs font-bold font-sans tracking-wide leading-tight">{notification.message}</p>
        </div>
      )}

      {/* Main Troop Branding Header banner */}
      <header className="bg-black/35 backdrop-blur-md border-b border-slate-900 sticky top-0 z-40 select-none">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setViewMode('guest')}>
            {logoConfig.type === 'badge' && (
              <div 
                className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 p-0.5 shadow-md flex-shrink-0 transition-all duration-300"
                style={{ filter: "drop-shadow(0 0 4px rgba(245, 158, 11, 0.25))" }}
              >
                <div 
                  className="w-full h-full rounded-full flex items-center justify-center border border-amber-400/40 font-display font-black text-[13.5px] transition-all duration-300"
                  style={{ backgroundColor: logoConfig.bgColor, color: logoConfig.textColor }}
                >
                  {logoConfig.text || '51'}
                </div>
              </div>
            )}

            {logoConfig.type === 'icon' && (
              <div 
                className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 p-0.5 shadow-md flex-shrink-0 transition-all duration-300 flex items-center justify-center"
              >
                <div 
                  className="w-full h-full rounded-full flex items-center justify-center border border-amber-400/40 transition-all duration-300"
                  style={{ backgroundColor: logoConfig.bgColor, color: logoConfig.textColor }}
                >
                  {React.createElement(ScoutBrandingIcons[logoConfig.iconName] || Compass, { className: "w-5 h-5", strokeWidth: 2.2 })}
                </div>
              </div>
            )}

            {logoConfig.type === 'image' && (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 p-0.5 shadow-md flex-shrink-0 overflow-hidden">
                <div className="w-full h-full rounded-full overflow-hidden border border-amber-400/30 bg-slate-900 flex items-center justify-center">
                  <img 
                    src={logoConfig.imageUrl || "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=100&q=80"} 
                    alt="Troop Brand" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            )}

            <div className="leading-tight">
              <span className="text-[10px] font-mono tracking-widest text-amber-500 font-bold uppercase leading-none block">Colombo District</span>
              <h1 className="text-sm md:text-base font-display font-black text-white leading-normal uppercase">
                {logoConfig.text && /^\d+$/.test(logoConfig.text) 
                  ? `${logoConfig.text}st Colombo Scout Troop` 
                  : (logoConfig.text ? `${logoConfig.text} Scout Troop` : '51st Colombo Scout Troop')}
              </h1>
              <span className="text-[9px] text-slate-500 dark:text-yellow-400 font-bold font-mono italic block leading-none">Ananda Sastralaya, Kotte</span>
            </div>
          </div>

          {/* Navigation action bypass */}
          <div className="flex items-center gap-3.5">
            {/* Theme Toggle Button */}
            <button
              id="theme-toggler"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1 px-2.5 rounded bg-slate-900 border border-slate-800 hover:text-amber-400 text-slate-400 transition cursor-pointer flex items-center justify-center gap-1 text-xs font-bold uppercase tracking-wider"
              title={theme === 'dark' ? "Switch to Light Theme" : "Switch to Dark Theme"}
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 mr-1" /> : <Moon className="w-3.5 h-3.5 mr-1" />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <button
              onClick={() => setViewMode('guest')}
              className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition ${viewMode === 'guest' ? 'bg-[#3c080e] text-amber-400 border border-amber-500/25' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Public Plaza
            </button>
            
            {isLoggedIn ? (
              <button
                onClick={() => setViewMode('dashboard')}
                className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition ${viewMode === 'dashboard' ? 'bg-[#3c080e] text-amber-400 border border-amber-500/25' : 'text-slate-400 hover:text-slate-200'}`}
              >
                My Dashboard
              </button>
            ) : (
              <button
                onClick={() => setViewMode('login')}
                className={`px-4.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-black font-black uppercase tracking-wider text-xs rounded transition flex items-center gap-1.5 cursor-pointer shadow-md`}
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
            )}

            {isLoggedIn && isUserLeader && viewMode === 'dashboard' && (
              <div className="flex bg-[#0b0e14] border border-slate-800 rounded-lg p-0.5 select-none text-[9.5px] font-display">
                <button
                  onClick={() => setDashboardViewMode('admin')}
                  className={`px-2 py-1 font-bold uppercase rounded transition-all duration-200 cursor-pointer ${dashboardViewMode === 'admin' ? 'bg-[#3c080e] text-[#ffd60a] font-black' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Admin Cabin
                </button>
                <button
                  onClick={() => setDashboardViewMode('scout')}
                  className={`px-2 py-1 font-bold uppercase rounded transition-all duration-200 cursor-pointer ${dashboardViewMode === 'scout' ? 'bg-[#3c080e] text-[#ffd60a] font-black' : 'text-slate-400 hover:text-slate-200'}`}
                  title="View personal profile"
                >
                  Scout Card
                </button>
              </div>
            )}

            {isLoggedIn && (
              <button 
                onClick={handleLogout}
                className="p-1 px-1.5 text-slate-500 hover:text-rose-400 cursor-pointer"
                title="Log Out Session"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Core application body container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 relative">
        
        {/* VIEW 1: GUEST MODE */}
        {viewMode === 'guest' && (
          <GuestPortal 
            scouts={scouts}
            patrols={patrols}
            albums={albums}
            onRegisterClick={() => setViewMode('login')}
            showNotification={showNotification}
          />
        )}

        {/* VIEW 2: LOGIN / REGISTER MATCH CONTEXT */}
        {viewMode === 'login' && (
          <LoginRegisterPortal 
            onLoginSuccess={handleLoginSuccess}
            showNotification={showNotification}
          />
        )}

        {/* VIEW 3: AUTHENTICATED WORKSPACES DASHBOARDS */}
        {viewMode === 'dashboard' && isLoggedIn && user && (
          <div>
            {isUserLeader && dashboardViewMode === 'admin' ? (
              // ADMIN CONTROL INTERFACES
              <AdminDashboard 
                user={user}
                scoutProfile={scoutProfile}
                dashboardViewMode={dashboardViewMode}
                setDashboardViewMode={setDashboardViewMode}
                scouts={scouts}
                patrols={patrols}
                badges={badges}
                events={events}
                logs={logs}
                libraryFiles={libraryFiles}
                alerts={alerts}
                syncStatus={syncStatus}
                logoConfig={logoConfig}
                onRefreshData={fetchAllData}
                onAddScout={handleAddScout}
                onUpdateScout={handleUpdateScout}
                onDeleteScout={handleDeleteScout}
                onAddPatrol={handleAddPatrol}
                onDeletePatrol={handleDeletePatrol}
                onAddEvent={handleAddEvent}
                onUpdateEventAttendance={handleUpdateEventAttendance}
                onDeleteEvent={handleDeleteEvent}
                onAddLibraryFile={handleAddLibraryFile}
                onDeleteLibraryFile={handleDeleteLibraryFile}
                onToggleDriveFull={handleToggleDriveFull}
                showNotification={showNotification}
                onLogout={handleLogout}
                onChangeUserCredentials={handleChangeUserCredentials}
              />
            ) : (
              // SCOUT PERSONAL INTERFACES
              <ScoutDashboard 
                scout={scoutProfile || {
                  id: user.nic || '51-LEADER',
                  firstName: user.name?.split(' ')[0] || user.username || 'Leader',
                  lastName: user.name?.split(' ').slice(1).join(' ') || 'User',
                  patrol: 'Staff',
                  rank: 'Group Scout Leader',
                  badges: [],
                  dob: '1990-01-01',
                  joinedDate: '2010-01-01',
                  phone: user.phone || '',
                  status: 'Active',
                  role: 'Scout Leader',
                  email: user.email || ''
                }}
                user={user}
                badges={badges}
                libraryFiles={libraryFiles}
                albums={albums}
                events={events}
                scouts={scouts}
                onUpdateScoutProfile={setScoutProfile}
                onChangeUserCredentials={handleChangeUserCredentials}
                onLogout={handleLogout}
                showNotification={showNotification}
                isUserLeader={isUserLeader}
                dashboardViewMode={dashboardViewMode}
                setDashboardViewMode={setDashboardViewMode}
              />
            )}
          </div>
        )}

      </main>

      {/* Footer Branding */}
      <footer className="border-t border-slate-900 bg-black/45 py-8 mt-12 select-none">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-xs text-slate-500">
          <div>
            <p className="font-bold text-slate-400">© 51st Colombo Scout Troop • Ananda Sastralaya, Kotte</p>
            <p className="text-[10px] text-slate-600 mt-1">Established 1957. Preserving schoolground heritage since 1890.</p>
          </div>
          <div className="text-[10px] text-slate-600 font-mono space-y-1">
            <p>Affiliation: Colombo District Scout Association (CDSA)</p>
            <p>Official Drive Backup: colombo.scout51@gmail.com</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
