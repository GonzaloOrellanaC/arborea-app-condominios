import React from 'react';
import { IonHeader, IonToolbar, IonTitle, IonButton, IonButtons, useIonRouter } from '@ionic/react';
import { LogOut, ChevronLeft, Bell } from 'lucide-react';
import ArboreaLogo from './ArboreaLogo';
import { useUnreadNotifications } from '../lib/useNotifications';

interface ArboreaHeaderProps {
  title: string;
  showBackButton?: boolean;
  onLogout?: () => void;
}

export default function ArboreaHeader({ title, showBackButton, onLogout }: ArboreaHeaderProps) {
  const router = useIonRouter();
  const { hasUnread } = useUnreadNotifications();

  const handleBack = () => {
    // If we have history to go back to, use it. 
    // router.canGoBack() is better in Ionic
    if (router.canGoBack()) {
      router.back();
    } else {
      const userStr = localStorage.getItem('arborea_user');
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          if (user.rol === 'super_admin') {
            router.push('/super/dashboard', 'root', 'replace');
            return;
          } else if (user.rol === 'admin_local') {
            router.push('/admin/dashboard', 'root', 'replace');
            return;
          } else if (user.rol === 'residente') {
            router.push('/resident/dashboard', 'root', 'replace');
            return;
          }
        } catch(e) {}
      }
      router.push('/', 'root', 'replace');
    }
  };

  return (
    <IonHeader className="ion-no-border">
      <IonToolbar style={{ '--background': 'var(--arborea-tertiary)', '--color': 'white' }}>
        <IonButtons slot="start">
          {showBackButton && (
            <IonButton onClick={handleBack}>
              <ChevronLeft size={24} />
            </IonButton>
          )}
          <div style={{ padding: '0 8px' }}>
            <ArboreaLogo size={28} />
          </div>
        </IonButtons>
        
        <IonTitle className="arborea-title">{title}</IonTitle>

        <IonButtons slot="end">
          <IonButton onClick={() => router.push('/notifications')}>
            <div style={{ position: 'relative' }}>
              <Bell size={20} />
              {hasUnread && (
                <div style={{ 
                  position: 'absolute', 
                  top: '-2px', 
                  right: '-2px', 
                  width: '6px', 
                  height: '6px', 
                  background: '#ff4961', 
                  borderRadius: '50%',
                  border: '1px solid white'
                }} />
              )}
            </div>
          </IonButton>
          {onLogout && (
            <IonButton color="danger" onClick={onLogout}>
              <LogOut size={20} />
            </IonButton>
          )}
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
}
