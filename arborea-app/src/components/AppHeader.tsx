import React, { useId } from 'react';
import { 
  IonHeader, IonToolbar, IonButtons, IonButton, IonIcon, IonAvatar, 
  IonPopover, IonList, IonItem, IonLabel, useIonRouter 
} from '@ionic/react';
import { 
  personCircleOutline, 
  settingsOutline, 
  logOutOutline,
  notificationsOutline
} from 'ionicons/icons';
import ArboreaLogo from './ArboreaLogo';

interface AppHeaderProps {
  onLogout: () => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ onLogout }) => {
  const router = useIonRouter();
  const uuid = useId().replace(/:/g, '');
  const triggerId = `profile-button-${uuid}`;

  return (
    <IonHeader className="ion-no-border" style={{ position: 'static' }}>
      <IonToolbar style={{ '--background': 'var(--arborea-bg)'}}>
        <IonButtons slot="start">
          <ArboreaLogo size={32} />
        </IonButtons>

        <IonButtons slot="end">
          <IonButton onClick={() => router.push('/notifications')}>
            <IonIcon slot="icon-only" icon={notificationsOutline} style={{ color: 'var(--arborea-tertiary)' }} />
          </IonButton>
          
          <IonAvatar 
            id={triggerId} 
            style={{ width: '32px', height: '32px', cursor: 'pointer', marginLeft: '8px' }}
          >
            <img alt="User" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
          </IonAvatar>

          <IonPopover 
            trigger={triggerId} 
            triggerAction="click" 
            dismissOnSelect={true}
            style={{ '--background': 'var(--arborea-bg)' }}
          >
            <IonList lines="none" style={{ background: 'var(--arborea-bg)' }}>
              <IonItem button onClick={() => router.push('/profile')} style={{ '--background': 'var(--arborea-bg)', '--color': 'var(--arborea-tertiary)' }}>
                <IonIcon slot="start" icon={personCircleOutline} style={{ color: 'var(--arborea-secondary)' }} />
                <IonLabel style={{ fontWeight: 600 }}>Mi Perfil</IonLabel>
              </IonItem>
              <IonItem button onClick={() => router.push('/settings')} style={{ '--background': 'var(--arborea-bg)', '--color': 'var(--arborea-tertiary)' }}>
                <IonIcon slot="start" icon={settingsOutline} style={{ color: 'var(--arborea-secondary)' }} />
                <IonLabel style={{ fontWeight: 600 }}>Ajustes</IonLabel>
              </IonItem>
              <IonItem button onClick={onLogout} style={{ '--background': 'var(--arborea-bg)', '--color': 'var(--ion-color-danger)' }}>
                <IonIcon slot="start" icon={logOutOutline} style={{ color: 'var(--ion-color-danger)' }} />
                <IonLabel style={{ fontWeight: 600 }}>Cerrar Sesión</IonLabel>
              </IonItem>
            </IonList>
          </IonPopover>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
};

export default AppHeader;
