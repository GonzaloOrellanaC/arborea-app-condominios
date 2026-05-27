import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { IonPopover, IonList, IonItem, IonLabel, IonIcon, useIonRouter } from '@ionic/react';
import { personOutline, settingsOutline, logOutOutline } from 'ionicons/icons';
import ArboreaLogo from './ArboreaLogo';
import { useUnreadNotifications } from '../lib/useNotifications';
import { 
  LayoutDashboard, Users, Building2, Wifi, Ticket, AlertTriangle, 
  Search, Bell, LogOut, ChevronDown, ChevronLeft, CreditCard,
  QrCode, Calendar, Newspaper, Briefcase
} from 'lucide-react';

interface SidebarItem {
  id: string;
  label: string;
  icon: any;
  path: string;
  roles: string[];
}

interface DashboardShellProps {
  children: React.ReactNode;
  title?: string;
  showBackButton?: boolean;
}

export default function DashboardShell({ children, title, showBackButton }: DashboardShellProps) {
  const router = useIonRouter();
  const location = useLocation();
  const { hasUnread } = useUnreadNotifications();
  
  // Robust user parsing
  const userStr = localStorage.getItem('arborea_user');
  let user: any = {};
  try {
    user = userStr ? JSON.parse(userStr) : {};
  } catch (e) {
    console.error("Error parsing user data", e);
  }
  const role = user.rol;

  const isLoginPage = location.pathname === '/login';
  
  if (isLoginPage) {
    return <>{children}</>;
  }

  const dashboardPath = role === 'super_admin' ? '/super/dashboard' : (role === 'admin_local' ? '/admin/dashboard' : '/resident/dashboard');
  
  const DASHBOARD_ITEMS: SidebarItem[] = [
    { id: 'dashboard', label: 'Panel de Control', icon: LayoutDashboard, path: dashboardPath, roles: ['super_admin', 'admin_local', 'residente'] },
    { id: 'pagos', label: 'Gastos Comunes', icon: CreditCard, path: '/resident/pagos', roles: ['residente'] },
    { id: 'invitados', label: 'Invitados', icon: QrCode, path: '/resident/invitados', roles: ['residente'] },
    { id: 'reservas', label: 'Reservas', icon: Calendar, path: '/resident/reservas', roles: ['residente'] },
    { id: 'noticias', label: 'Noticias', icon: Newspaper, path: '/resident/noticias', roles: ['residente'] },
    { id: 'clientes', label: 'Clientes', icon: Briefcase, path: '/super/clientes', roles: ['super_admin'] },
    { id: 'condominios', label: 'Condominios', icon: Building2, path: '/admin/condominios', roles: ['super_admin', 'admin_local'] },
    { id: 'usuarios', label: 'Usuarios', icon: Users, path: '/admin/usuarios', roles: ['super_admin', 'admin_local'] },
    { id: 'iot', label: 'Equipos IOT', icon: Wifi, path: '/admin/iot', roles: ['super_admin', 'admin_local'] },
    { id: 'soporte', label: 'Soporte', icon: Ticket, path: '/admin/tickets', roles: ['super_admin', 'admin_local'] },
    { id: 'alertas', label: 'Alertas', icon: AlertTriangle, path: '/admin/alertas', roles: ['super_admin', 'admin_local'] },
  ];

  const filteredItems = DASHBOARD_ITEMS.filter(item => item.roles.includes(role));

  const handleLogout = () => {
    localStorage.removeItem('arborea_token');
    localStorage.removeItem('arborea_user');
    router.push('/login', 'root', 'replace');
    setTimeout(() => window.location.reload(), 100);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <ArboreaLogo size={32} />
          <span>Arborea</span>
        </div>

        <nav className="sidebar-menu">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => router.push(item.path)}
            >
              <item.icon size={20} />
              {item.label}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Area */}
      <main className="main-content">
        <header className="top-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            {showBackButton && (
              <button 
                onClick={() => router.back()}
                style={{ 
                  background: 'white', 
                  border: '1px solid #eee', 
                  borderRadius: '12px', 
                  padding: '8px', 
                  display: 'flex', 
                  cursor: 'pointer',
                  color: 'var(--arborea-secondary)'
                }}
              >
                <ChevronLeft size={20} />
              </button>
            )}
            <div className="search-bar" style={{ flex: 1, maxWidth: '400px' }}>
              <Search size={18} color="#8C8379" />
              <input type="text" placeholder="Buscar..." />
            </div>
          </div>

          <div className="user-actions">
            <div 
              className="icon-button" 
              style={{ cursor: 'pointer', position: 'relative' }}
              onClick={() => router.push('/notifications')}
            >
              <Bell size={20} color="#5D4037" />
              {hasUnread && (
                <div style={{ 
                  position: 'absolute', 
                  top: '8px', 
                  right: '8px', 
                  width: '8px', 
                  height: '8px', 
                  background: '#e53e3e', 
                  borderRadius: '50%',
                  border: '2px solid white'
                }} />
              )}
            </div>
            
            <div 
              id="user-profile-trigger"
              className="user-profile" 
              style={{ cursor: 'pointer' }}
            >
               <div className="avatar-placeholder">
                  {user.nombre?.charAt(0).toUpperCase() || 'U'}
               </div>
               <ChevronDown size={14} color="#8C8379" />
            </div>

            <IonPopover
              trigger="user-profile-trigger"
              triggerAction="click"
              dismissOnSelect={true}
            >
              <IonList>
                <IonItem button onClick={() => router.push('/profile')}>
                  <IonIcon slot="start" icon={personOutline} color="medium" />
                  <IonLabel>Perfil</IonLabel>
                </IonItem>
                <IonItem button onClick={() => router.push('/settings')}>
                  <IonIcon slot="start" icon={settingsOutline} color="medium" />
                  <IonLabel>Configuraciones</IonLabel>
                </IonItem>
                <IonItem button onClick={handleLogout} lines="none">
                  <IonIcon slot="start" icon={logOutOutline} color="danger" />
                  <IonLabel color="danger">Cerrar sesión</IonLabel>
                </IonItem>
              </IonList>
            </IonPopover>
          </div>
        </header>

        <div className="page-viewport">
          {children}
        </div>
      </main>
    </div>
  );
}
