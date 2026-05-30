import React from 'react';
import { 
  IonPage, IonContent, IonHeader, IonToolbar, IonTitle, 
  IonButtons, IonBackButton, IonAvatar, IonList, IonItem, IonLabel, IonIcon
} from '@ionic/react';
import { 
  personOutline, mailOutline, phonePortraitOutline, shieldOutline,
  chevronBack
} from 'ionicons/icons';

const Profile: React.FC = () => {
  const user = JSON.parse(localStorage.getItem('guard_user') || '{}');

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
          <IonTitle className="arborea-title">Mi Perfil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '30px' }}>
          <IonAvatar style={{ width: '100px', height: '100px', marginBottom: '16px' }}>
            <img alt="Avatar" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
          </IonAvatar>
          <h2 style={{ fontWeight: 800, color: 'var(--arborea-tertiary)', margin: 0 }}>{user.nombre}</h2>
          <p style={{ color: 'var(--arborea-text-muted)', margin: '4px 0' }}>{user.rol?.toUpperCase()}</p>
        </div>

        <div className="arborea-card" style={{ background: 'var(--arborea-sidebar-bg)', borderColor: 'var(--arborea-border)' }}>
          <IonList lines="full" style={{ background: 'var(--arborea-sidebar-bg)' }}>
            <IonItem style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={personOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>
                <p style={{ fontSize: '12px', color: 'var(--arborea-text-muted)' }}>Nombre</p>
                <h3 style={{ fontWeight: 600 }}>{user.nombre}</h3>
              </IonLabel>
            </IonItem>
            <IonItem style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={mailOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>
                <p style={{ fontSize: '12px', color: 'var(--arborea-text-muted)' }}>Email</p>
                <h3 style={{ fontWeight: 600 }}>{user.email}</h3>
              </IonLabel>
            </IonItem>
            <IonItem style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={phonePortraitOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>
                <p style={{ fontSize: '12px', color: 'var(--arborea-text-muted)' }}>Teléfono</p>
                <h3 style={{ fontWeight: 600 }}>{user.perfil?.telefono || '+569 XXXX XXXX'}</h3>
              </IonLabel>
            </IonItem>
            <IonItem style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
              <IonIcon slot="start" icon={shieldOutline} style={{ color: 'var(--arborea-secondary)' }} />
              <IonLabel>
                <p style={{ fontSize: '12px', color: 'var(--arborea-text-muted)' }}>Permisos</p>
                <h3 style={{ fontWeight: 600 }}>Conserjería y Seguridad</h3>
              </IonLabel>
            </IonItem>
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
