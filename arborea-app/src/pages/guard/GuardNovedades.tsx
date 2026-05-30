import React, { useState } from 'react';
import { 
  IonPage, IonContent, IonButton, IonIcon, IonTextarea, IonToast, IonFab, IonFabButton 
} from '@ionic/react';
import { clipboardOutline, qrCodeOutline } from 'ionicons/icons';
import { startQRScan } from '../../utils/qrScanner';
import AppHeader from '../../components/AppHeader';

interface GuardNovedadesProps {
  onLogout: () => void;
}

const GuardNovedades: React.FC<GuardNovedadesProps> = ({ onLogout }) => {
  const [logEntry, setLogEntry] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const user = JSON.parse(localStorage.getItem('guard_user') || '{}');

  const saveLog = async () => {
    // In a real app, this would be an API call
    setToastMsg('Novedad guardada exitosamente');
    setShowToast(true);
    setLogEntry('');
  };

  const startScan = async () => {
    try {
      const result = await startQRScan();
      if (result) {
        setToastMsg(`QR Escaneado: ${result}`);
        setShowToast(true);
      }
    } catch (err: any) {
      setToastMsg(`Error: ${err.message}`);
      setShowToast(true);
    }
  };

  return (
    <IonPage>
      <AppHeader onLogout={onLogout} />
      <IonContent style={{ '--background': 'var(--arborea-bg)' }}>
        <div className="ion-padding fade-in">
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ margin: 0, fontWeight: 700, color: 'var(--arborea-tertiary)' }}>Hola, {user.nombre || 'Conserje'}</h2>
            <p style={{ color: 'var(--arborea-text-muted)', margin: 0 }}>Registra las novedades del turno actual.</p>
          </div>

          <div className="arborea-card" style={{ background: 'var(--arborea-sidebar-bg)', borderColor: 'var(--arborea-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <IonIcon icon={clipboardOutline} style={{ fontSize: '20px', color: 'var(--arborea-secondary)' }} />
              <span style={{ fontWeight: 700, color: 'var(--arborea-tertiary)' }}>Descripción de la Novedad</span>
            </div>
            <IonTextarea 
              placeholder="Escriba aquí los detalles del suceso..."
              value={logEntry}
              onIonChange={e => setLogEntry(e.detail.value!)}
              rows={8}
              style={{ 
                background: 'var(--arborea-bg)', 
                borderRadius: '12px', 
                padding: '12px',
                '--padding-start': '12px',
                color: 'var(--arborea-tertiary)',
                fontWeight: 500
              }}
            />
            <IonButton 
              expand="block" 
              className="arborea-btn" 
              style={{ marginTop: '20px' }}
              disabled={!logEntry}
              onClick={saveLog}
            >
              Guardar Novedad
            </IonButton>
          </div>
        </div>

        <IonFab vertical="bottom" horizontal="end" slot="fixed" style={{ marginBottom: '20px' }}>
          <IonFabButton onClick={startScan} style={{ '--background': 'var(--arborea-secondary)' }}>
            <IonIcon icon={qrCodeOutline} style={{ fontSize: '28px', color: 'var(--arborea-white)' }} />
          </IonFabButton>
        </IonFab>

        <IonToast isOpen={showToast} onDidDismiss={() => setShowToast(false)} message={toastMsg} duration={3000} />
      </IonContent>
    </IonPage>
  );
};

export default GuardNovedades;
