import React from 'react';
import { 
  IonPage, IonContent, IonHeader, IonToolbar, IonTitle, 
  IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonToggle, IonIcon, IonItemDivider
} from '@ionic/react';
import { 
  moonOutline, notificationsOutline, lockClosedOutline, phonePortraitOutline,
  chevronBack
} from 'ionicons/icons';
import { useTheme } from '../utils/ThemeContext';

const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': 'var(--arborea-bg)' }}>
          <IonButtons slot="start">
            <IonBackButton 
              defaultHref="/guard/novedades" 
              icon={chevronBack}
              style={{ color: 'var(--arborea-tertiary)' }} 
            />
          </IonButtons>
          <IonTitle className="arborea-title">Ajustes</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <div className="arborea-card" style={{ background: 'var(--arborea-sidebar-bg)', borderColor: 'var(--arborea-border)', padding: 0 }}>
          <IonList lines="full" style={{ background: 'var(--arborea-sidebar-bg)' }}>
            <IonItemDivider style={{ '--background': 'var(--arborea-bg)', color: 'var(--arborea-text-muted)' }}>
              <IonLabel>Preferencia</IonLabel>
            </IonItemDivider>
            <IonItem style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={moonOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>Modo Oscuro</IonLabel>
              <IonToggle 
                slot="end" 
                checked={theme === 'dark'} 
                onIonChange={toggleTheme}
              />
            </IonItem>
            <IonItem style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={notificationsOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>Notificaciones Push</IonLabel>
              <IonToggle slot="end" checked />
            </IonItem>

            <IonItemDivider style={{ '--background': 'var(--arborea-bg)', color: 'var(--arborea-text-muted)', marginTop: '20px' }}>
              <IonLabel>Seguridad</IonLabel>
            </IonItemDivider>
            <IonItem button style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={lockClosedOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>Cambiar Contraseña</IonLabel>
            </IonItem>
            <IonItem button style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={phonePortraitOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>Dispositivo Vinculado</IonLabel>
            </IonItem>
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Settings;
