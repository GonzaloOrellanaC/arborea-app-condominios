import React from 'react';
import { 
  IonPage, IonContent, IonHeader, IonToolbar, IonTitle, 
  IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonNote, IonBadge
} from '@ionic/react';
import { chevronBack } from 'ionicons/icons';

const Notifications: React.FC = () => {
  const alerts = [
    { title: 'Nueva Alarma', desc: 'Botón de pánico presionado en Unidad A-12', time: 'hace 5 min', urgent: true },
    { title: 'Entrega Pendiente', desc: 'Pedido de Rappi en conserjería para Unidad B-04', time: 'hace 15 min', urgent: false },
    { title: 'Visitante Registrado', desc: 'Juan Pérez ingresó a la unidad C-08', time: 'hace 1 hora', urgent: false },
  ];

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
          <IonTitle className="arborea-title">Notificaciones</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <div className="arborea-card" style={{ background: 'var(--arborea-sidebar-bg)', borderColor: 'var(--arborea-border)', padding: 0 }}>
          <IonList lines="full" style={{ background: 'var(--arborea-sidebar-bg)' }}>
            {alerts.map((alert, i) => (
              <IonItem key={i} button style={{ '--background': 'var(--arborea-sidebar-bg)', '--color': 'var(--arborea-tertiary)' }}>
                <IonLabel>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontWeight: 700, margin: 0 }}>{alert.title}</h2>
                    {alert.urgent && <IonBadge color="danger">URGENTE</IonBadge>}
                  </div>
                  <p style={{ color: 'var(--arborea-text-muted)', margin: '4px 0' }}>{alert.desc}</p>
                  <IonNote slot="end" style={{ fontSize: '12px', color: 'var(--arborea-text-muted)' }}>{alert.time}</IonNote>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Notifications;
