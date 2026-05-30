import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonFab, IonFabButton, IonToast,
  IonItemDivider, IonModal, IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonDatetime
} from '@ionic/react';
import { timeOutline, calendarOutline, clipboardOutline, qrCodeOutline, filterOutline, closeOutline } from 'ionicons/icons';
import { startQRScan } from '../../utils/qrScanner';
import AppHeader from '../../components/AppHeader';

interface GuardHistorialProps {
  onLogout: () => void;
}

const GuardHistorial: React.FC<GuardHistorialProps> = ({ onLogout }) => {
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [highlightedDates, setHighlightedDates] = useState<any[]>([]);

  const startScan = async () => {
    try {
      const result = await startQRScan();
      if (result) {
        setToastMsg(`QR Escaneado: ${result}`);
        setShowToast(true);
        // Here you could filter results by that QR ID if applicable
      }
    } catch (err: any) {
      setToastMsg(`Error: ${err.message}`);
      setShowToast(true);
    }
  };

  useEffect(() => {
    // Mock data con fechas y horas reales
    setRecentLogs([
      { id: 1, type: 'QR', detail: 'Ingreso Visita: Juan Pérez', date: '2026-05-28', time: '14:20' },
      { id: 2, type: 'Patrol', detail: 'Ronda Perimetral completada', date: '2026-05-28', time: '13:45' },
      { id: 3, type: 'Novedad', detail: 'Paquete recibido Torre B', date: '2026-05-27', time: '18:10' },
      { id: 4, type: 'QR', detail: 'Ingreso Delivery: PedidosYa', date: '2026-05-27', time: '17:30' },
      { id: 5, type: 'Patrol', detail: 'Control de acceso vehicular', date: '2026-05-26', time: '09:15' }
    ]);
  }, []);

  // Lógica para resaltar el rango en el calendario
  const handleDateChange = (e: any) => {
    const dates = e.detail.value as string[];
    if (!dates || dates.length === 0) {
      setSelectedDates([]);
      setHighlightedDates([]);
      return;
    }

    if (dates.length > 2) {
      // Si selecciona una tercera, reseteamos al nuevo inicio
      const newStart = dates[dates.length - 1];
      setSelectedDates([newStart]);
      setHighlightedDates([{ date: newStart, textColor: 'white', backgroundColor: 'var(--arborea-primary)' }]);
      return;
    }

    setSelectedDates(dates);

    if (dates.length === 2) {
      const start = new Date(dates[0] < dates[1] ? dates[0] : dates[1]);
      const end = new Date(dates[0] < dates[1] ? dates[1] : dates[0]);
      
      const range = [];
      const current = new Date(start);

      while (current <= end) {
        const dateStr = current.toISOString().split('T')[0];
        const isEdge = dateStr === start.toISOString().split('T')[0] || dateStr === end.toISOString().split('T')[0];
        
        range.push({
          date: dateStr,
          textColor: isEdge ? 'white' : 'var(--arborea-tertiary)',
          backgroundColor: isEdge ? 'var(--arborea-primary)' : 'var(--arborea-active)'
        });
        current.setDate(current.getDate() + 1);
      }
      setHighlightedDates(range);

      // Simular filtrado con server
      setTimeout(() => {
        setShowFilter(false);
        setToastMsg(`Filtrando desde el ${start.toLocaleDateString()} al ${end.toLocaleDateString()}`);
        setShowToast(true);
      }, 600);
    } else {
      setHighlightedDates([{ date: dates[0], textColor: 'white', backgroundColor: 'var(--arborea-primary)' }]);
    }
  };

  const groupedLogs = recentLogs.reduce((acc: any, log) => {
    const date = log.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(log);
    return acc;
  }, {});

  const formatDate = (dateStr: string) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-ES', options);
  };

  return (
    <IonPage>
      <AppHeader onLogout={onLogout} />
      <IonContent style={{ '--background': 'var(--arborea-bg)' }}>
        <div className="ion-padding fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, fontWeight: 700, color: 'var(--arborea-tertiary)' }}>Historial de Eventos</h3>
            <IonBadge style={{ 
              '--background': 'var(--arborea-primary)', 
              '--color': 'var(--arborea-white)',
              padding: '6px 12px',
              borderRadius: '10px'
            }}>{recentLogs.length}</IonBadge>
          </div>
          
          <IonList lines="none" style={{ background: 'transparent' }}>
            {Object.keys(groupedLogs).map(date => (
              <React.Fragment key={date}>
                <IonItemDivider sticky style={{ 
                  '--background': 'var(--arborea-bg)', 
                  '--color': 'var(--arborea-text-muted)',
                  fontWeight: 700,
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  paddingTop: '10px',
                  paddingBottom: '10px',
                  letterSpacing: '1px',
                  border: 'none'
                }}>
                  <IonLabel>{formatDate(date)}</IonLabel>
                </IonItemDivider>

                {groupedLogs[date].map((log: any) => (
                  <IonItem key={log.id} style={{ 
                    '--background': 'var(--arborea-sidebar-bg)', 
                    marginBottom: '10px', 
                    borderRadius: '16px', 
                    border: '1px solid var(--arborea-border)'
                  }}>
                    <div slot="start" style={{ 
                      background: log.type === 'QR' ? 'var(--card-blue)' : (log.type === 'Patrol' ? 'var(--card-green)' : 'var(--card-sand)'),
                      padding: '8px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IonIcon 
                        icon={log.type === 'QR' ? qrCodeOutline : (log.type === 'Patrol' ? timeOutline : clipboardOutline)} 
                        style={{ fontSize: '18px', color: log.type === 'QR' ? 'var(--card-blue-accent)' : 'var(--arborea-secondary)' }} 
                      />
                    </div>
                    <IonLabel>
                      <h3 style={{ fontWeight: 700, fontSize: '14px', color: 'var(--arborea-tertiary)' }}>{log.detail}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                        <IonIcon icon={timeOutline} style={{ fontSize: '12px', color: 'var(--arborea-text-muted)' }} />
                        <p style={{ fontSize: '12px', color: 'var(--arborea-text-muted)' }}>{log.time} • {log.type}</p>
                      </div>
                    </IonLabel>
                  </IonItem>
                ))}
              </React.Fragment>
            ))}
          </IonList>
        </div>

        <IonFab vertical="bottom" horizontal="end" slot="fixed" style={{ marginBottom: '20px' }}>
          <IonFabButton onClick={() => setShowFilter(true)} style={{ '--background': 'var(--arborea-secondary)' }}>
            <IonIcon icon={calendarOutline} style={{ fontSize: '28px', color: 'var(--arborea-white)' }} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showFilter} onDidDismiss={() => setShowFilter(false)} initialBreakpoint={0.7} breakpoints={[0, 0.7, 0.9]}>
          <IonHeader className="ion-no-border">
            <IonToolbar style={{ '--background': 'var(--arborea-bg)' }}>
              <IonTitle className="arborea-title">Filtrar por Fecha</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowFilter(false)}>
                  <IonIcon src={closeOutline} color="dark" />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
            <div style={{ textAlign: 'center' }}>
              <IonDatetime 
                presentation="date" 
                multiple={true}
                value={selectedDates}
                highlightedDates={highlightedDates}
                onIonChange={handleDateChange}
                style={{ 
                  borderRadius: '24px', 
                  '--background': 'var(--arborea-sidebar-bg)',
                  '--color': 'var(--arborea-tertiary)',
                  '--background-rgb': '245, 241, 233',
                  margin: '0 auto',
                  border: '1px solid var(--arborea-border)',
                  boxShadow: 'none'
                }}
              />
              <p style={{ color: 'var(--arborea-text-muted)', fontSize: '13px', marginTop: '16px' }}>
                Selecciona una fecha de inicio y una de fin
              </p>
            </div>
          </IonContent>
        </IonModal>

        <IonToast isOpen={showToast} onDidDismiss={() => setShowToast(false)} message={toastMsg} duration={3000} />
      </IonContent>
    </IonPage>
  );
};

export default GuardHistorial;
