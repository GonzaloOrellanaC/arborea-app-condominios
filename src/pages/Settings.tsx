import React from 'react';
import { IonPage, IonContent, IonGrid, IonRow, IonCol, IonList, IonItem, IonLabel, IonToggle, IonListHeader, IonIcon, IonNote } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { ArrowLeft, Bell, Moon, Volume2, Shield, Eye, Smartphone, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            <IonCol size="12" sizeMd="8" offsetMd="2" sizeLg="6" offsetLg="3">
              <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => history.goBack()}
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
                  <ArrowLeft size={20} />
                </button>
                <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: 'var(--arborea-primary)' }}>
                  Configuraciones
                </h1>
              </div>

              <div className="card" style={{ padding: '24px' }}>
                <IonList style={{ background: 'transparent' }}>
                  {/* General Group */}
                  <div style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', paddingLeft: '8px' }}>
                      <Globe size={18} color="var(--arborea-secondary)" />
                      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--arborea-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        General
                      </span>
                    </div>
                    
                    <IonItem style={{ '--background': 'transparent', marginBottom: '8px' }} lines="none" className="settings-item">
                      <div slot="start" style={{ background: '#f0f0f0', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                        <Moon size={18} color="#5D4037" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <IonLabel style={{ fontWeight: 500 }}>Modo Oscuro (Beta)</IonLabel>
                        <IonNote style={{ fontSize: '12px' }}>Ajusta la interfaz para entornos de poca luz</IonNote>
                      </div>
                      <IonToggle slot="end" checked={false} color="success" />
                    </IonItem>

                    <IonItem style={{ '--background': 'transparent' }} lines="none" className="settings-item">
                      <div slot="start" style={{ background: '#f0f0f0', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                        <Smartphone size={18} color="#5D4037" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <IonLabel style={{ fontWeight: 500 }}>Sincronización Móvil</IonLabel>
                        <IonNote style={{ fontSize: '12px' }}>Mantener datos actualizados en la App</IonNote>
                      </div>
                      <IonToggle slot="end" checked={true} color="success" />
                    </IonItem>
                  </div>

                  {/* Notifications Group */}
                  <div style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', paddingLeft: '8px' }}>
                      <Bell size={18} color="var(--arborea-secondary)" />
                      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--arborea-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Notificaciones
                      </span>
                    </div>

                    <IonItem style={{ '--background': 'transparent', marginBottom: '8px' }} lines="none" className="settings-item">
                      <div slot="start" style={{ background: '#f0f0f0', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                        <Globe size={18} color="#5D4037" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <IonLabel style={{ fontWeight: 500 }}>Notificaciones por Email</IonLabel>
                        <IonNote style={{ fontSize: '12px' }}>Alertas de sistema y reportes diarios</IonNote>
                      </div>
                      <IonToggle slot="end" checked={true} color="success" />
                    </IonItem>

                    <IonItem style={{ '--background': 'transparent' }} lines="none" className="settings-item">
                      <div slot="start" style={{ background: '#f0f0f0', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                        <Volume2 size={18} color="#5D4037" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <IonLabel style={{ fontWeight: 500 }}>Alertas Críticas Sonoras</IonLabel>
                        <IonNote style={{ fontSize: '12px' }}>Sonidos para eventos de alta prioridad</IonNote>
                      </div>
                      <IonToggle slot="end" checked={true} color="success" />
                    </IonItem>
                  </div>

                  {/* Privacy & Security */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', paddingLeft: '8px' }}>
                      <Shield size={18} color="var(--arborea-secondary)" />
                      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--arborea-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Privacidad y Seguridad
                      </span>
                    </div>

                    <IonItem style={{ '--background': 'transparent', marginBottom: '8px' }} lines="none" className="settings-item">
                      <div slot="start" style={{ background: '#f0f0f0', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                        <Eye size={18} color="#5D4037" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <IonLabel style={{ fontWeight: 500 }}>Perfil Público</IonLabel>
                        <IonNote style={{ fontSize: '12px' }}>Visible para otros administradores</IonNote>
                      </div>
                      <IonToggle slot="end" checked={false} color="success" />
                    </IonItem>

                    <IonItem style={{ '--background': 'transparent' }} lines="none" className="settings-item">
                      <div slot="start" style={{ background: '#f0f0f0', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                        <Shield size={18} color="#5D4037" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <IonLabel style={{ fontWeight: 500 }}>Autenticación de 2 Factores</IonLabel>
                        <IonNote style={{ fontSize: '12px' }}>Mayor seguridad en el inicio de sesión</IonNote>
                      </div>
                      <IonToggle slot="end" checked={false} color="success" />
                    </IonItem>
                  </div>
                </IonList>

                <div style={{ marginTop: '32px', padding: '20px', background: '#f9f9f9', borderRadius: '16px', border: '1px dashed #ddd' }}>
                  <p style={{ margin: 0, fontSize: '13px', color: '#8C8379', textAlign: 'center', lineHeight: '1.5' }}>
                    Estas configuraciones se guardan localmente en su navegador para esta sesión. Algunas opciones pueden requerir permisos adicionales del administrador.
                  </p>
                </div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>

      <style>{`
        .settings-item {
          transition: all 0.2s ease;
          border-radius: 16px;
          margin-bottom: 4px;
        }
        .settings-item:hover {
          background: #f7f7f7 !important;
        }
        ion-toggle {
          --handle-border-radius: 8px;
          --track-background: #ddd;
        }
      `}</style>
    </IonPage>
  );
};

export default Settings;
