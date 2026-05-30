import React, { useState } from 'react';
import { 
  IonPage, IonContent, IonButton, IonIcon, IonFab, IonFabButton, IonToast 
} from '@ionic/react';
import { playOutline, qrCodeOutline, mapOutline } from 'ionicons/icons';
import { Geolocation } from '@capacitor/geolocation';
import { startQRScan } from '../../utils/qrScanner';
import AppHeader from '../../components/AppHeader';

interface GuardRondasProps {
  onLogout: () => void;
}

const GuardRondas: React.FC<GuardRondasProps> = ({ onLogout }) => {
  const [isPatrolling, setIsPatrolling] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [watchId, setWatchId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const togglePatrol = async () => {
    if (!isPatrolling) {
      try {
        const permission = await Geolocation.requestPermissions();
        if (permission.location !== 'granted') return;

        const id = await Geolocation.watchPosition({
          enableHighAccuracy: true,
          timeout: 10000
        }, (position) => {
          if (position) {
            setCurrentLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
          }
        });
        
        setWatchId(id);
        setIsPatrolling(true);
        setToastMsg('Ronda iniciada. GPS activo.');
        setShowToast(true);
      } catch (err) {
        console.error(err);
      }
    } else {
      if (watchId) {
        await Geolocation.clearWatch({ id: watchId });
      }
      setIsPatrolling(false);
      setWatchId(null);
      setToastMsg('Ronda finalizada.');
      setShowToast(true);
    }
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
            <h3 style={{ margin: 0, fontWeight: 700, color: 'var(--arborea-tertiary)' }}>Seguridad y Rondas</h3>
            <p style={{ color: 'var(--arborea-text-muted)', margin: 0 }}>Control de patrullaje con GPS.</p>
          </div>

          {!isPatrolling ? (
            <div 
              className="arborea-card" 
              style={{ 
                background: 'var(--arborea-primary)', 
                color: 'var(--arborea-primary-tint)', 
                textAlign: 'center',
                padding: '30px 20px'
              }}
              onClick={togglePatrol}
            >
              <div style={{ background: 'rgba(255,255,255,0.15)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <IonIcon icon={playOutline} style={{ fontSize: '30px', color: 'var(--arborea-primary-tint)' }} />
              </div>
              <h2 style={{ margin: 0, fontWeight: 800, color: 'var(--arborea-white)' }}>Iniciar Nueva Ronda</h2>
              <p style={{ opacity: 0.9, fontSize: '14px' }}>Se activará el rastreo GPS en tiempo real.</p>
            </div>
          ) : (
            <div className="arborea-card" style={{ background: 'var(--card-red)', borderColor: 'var(--card-red-accent)', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <div className="pulse-red" style={{ width: '12px', height: '12px', background: 'var(--card-red-accent)', borderRadius: '50%' }}></div>
                <span style={{ fontWeight: 800, color: 'var(--card-red-accent)', letterSpacing: '1px' }}>RONDA EN CURSO</span>
              </div>
              
              {currentLocation && (
                <div style={{ marginBottom: '20px', background: 'var(--arborea-bg)', padding: '10px', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', color: 'var(--arborea-tertiary)' }}>
                    <IonIcon icon={mapOutline} style={{ fontSize: '16px' }} />
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>GPS Activo: {currentLocation.lat.toFixed(5)}, {currentLocation.lng.toFixed(5)}</span>
                  </div>
                </div>
              )}

              <IonButton expand="block" color="danger" className="arborea-btn" onClick={togglePatrol}>
                Finalizar Ronda
              </IonButton>
            </div>
          )}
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

export default GuardRondas;
