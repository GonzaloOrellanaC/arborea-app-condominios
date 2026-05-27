import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, 
  IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote,
  IonBadge, useIonRouter, IonModal, IonInput, IonDatetime, IonSelect, IonSelectOption,
  IonToggle
} from '@ionic/react';
import { 
  QrCode, ArrowLeft, Plus, History, UserPlus, Share2, 
  Trash2, Search, Clock, Calendar, CheckCircle2
} from 'lucide-react';
import axios from 'axios';
import ArboreaLogo from '../../components/ArboreaLogo';

const ResidentGuests: React.FC = () => {
  const router = useIonRouter();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState<any>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [inviteData, setInviteData] = useState({
    name: '',
    type: 'invitado',
    deliveryApp: '',
    withVehicle: false,
    validUntil: new Date().toISOString()
  });

  const fetchInvitations = async () => {
    try {
      const token = localStorage.getItem('arborea_token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get('/api/v1/resident/invitaciones', config);
      setNotifications(res.data);
    } catch (err) {
      console.error('Error fetching invitations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvitations();
  }, []);

  const handleCreateInvite = async () => {
    try {
      const token = localStorage.getItem('arborea_token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      const payload = {
        tipo: inviteData.type,
        nombre_invitado: inviteData.type === 'invitado' ? inviteData.name : `Delivery ${inviteData.deliveryApp}`,
        via_vehiculo: inviteData.withVehicle,
        fecha_expiracion: inviteData.validUntil,
        metadata: {
          app_delivery: inviteData.deliveryApp,
          ingreso_auto: inviteData.withVehicle
        }
      };

      await axios.post('/api/v1/resident/invitaciones', payload, config);
      setShowInviteModal(false);
      // Refresh logic would go here
      window.location.reload(); 
    } catch (err) {
      console.error('Error creating invitation:', err);
    }
  };

  const handleShowQR = (guest: any) => {
    setSelectedGuest(guest);
    setShowQRModal(true);
  };

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonGrid fixed className="ion-no-padding">
          <IonRow style={{ marginBottom: '24px' }}>
            <IonCol size="12">
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button 
                      onClick={() => router.back()}
                      style={{ background: 'white', border: '1px solid #eee', borderRadius: '12px', padding: '8px', display: 'flex', cursor: 'pointer' }}
                    >
                      <ArrowLeft size={20} color="var(--arborea-primary)" />
                    </button>
                    <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: 'var(--arborea-primary)' }}>Invitados</h1>
                  </div>
                  <IonButton className="arborea-btn" onClick={() => setShowInviteModal(true)}>
                    <Plus size={18} style={{ marginRight: '8px' }} /> Nueva Invitación
                  </IonButton>
               </div>
            </IonCol>
          </IonRow>

          <IonRow>
            {/* Active Invitations */}
            <IonCol size="12" sizeLg="8">
              <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h2 style={{ margin: '0 0 20px', fontSize: '18px', fontWeight: 700 }}>Invitaciones Activas</h2>
                
                <div className="grid-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                  {notifications.filter(p => !p.usado && new Date(p.vigencia_fin) > new Date()).map(p => (
                    <div key={p._id} className="arborea-card" style={{ padding: '20px', border: '1px solid #f0f0f0' }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                          <IonBadge color="success">ACTIVA</IonBadge>
                          <div style={{ display: 'flex', gap: '8px' }}>
                             <button style={{ background: 'none', border: 'none', color: '#8C8379', cursor: 'pointer' }}><Share2 size={16} /></button>
                             <button style={{ background: 'none', border: 'none', color: '#e53e3e', cursor: 'pointer' }}><Trash2 size={16} /></button>
                          </div>
                       </div>
                       <h3 style={{ margin: '0 0 4px', fontWeight: 700 }}>{p.invitado_nombre}</h3>
                       <p style={{ margin: '0 0 8px', fontSize: '12px', color: '#8C8379' }}>Válido hasta: {new Date(p.vigencia_fin).toLocaleString()}</p>
                       {p.via_vehiculo && <IonBadge color="secondary" style={{ fontSize: '10px', marginBottom: '16px' }}>INGRESO VEHICULAR</IonBadge>}
                       
                       <IonButton expand="block" fill="outline" className="arborea-btn" onClick={() => handleShowQR({ name: p.invitado_nombre, token: p.token_firmado })}>
                          <QrCode size={18} style={{ marginRight: '8px' }} /> Ver Código QR
                       </IonButton>
                    </div>
                  ))}
                </div>

                {notifications.filter(p => !p.usado && new Date(p.vigencia_fin) > new Date()).length === 0 && (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <UserPlus size={48} color="#ddd" style={{ marginBottom: '16px' }} />
                    <p style={{ color: '#8C8379' }}>No tienes invitaciones activas en este momento.</p>
                  </div>
                )}
              </div>

              {/* History */}
              <div className="card" style={{ padding: '0' }}>
                <div style={{ padding: '24px', borderBottom: '1px solid #eee' }}>
                   <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Historial de Accesos</h3>
                </div>
                <IonList lines="none" style={{ background: 'transparent' }}>
                   {notifications.map(item => (
                     <IonItem key={item._id} style={{ '--background': 'transparent', marginBottom: '0', borderBottom: '1px solid #f9f9f9' }}>
                        <div slot="start" style={{ background: '#f5f5f5', padding: '10px', borderRadius: '12px' }}>
                           <Clock size={20} color="#8C8379" />
                        </div>
                        <IonLabel>
                           <h3 style={{ fontWeight: 700 }}>{item.invitado_nombre}</h3>
                           <p style={{ fontSize: '12px' }}>{new Date(item.vigencia_fin).toLocaleDateString()} • {item.tipo}</p>
                        </IonLabel>
                        <div slot="end">
                           <IonBadge color={item.usado ? 'medium' : 'primary'} style={{ fontSize: '10px' }}>
                              {item.usado ? 'FINALIZADO' : 'PENDIENTE'}
                           </IonBadge>
                        </div>
                     </IonItem>
                   ))}
                </IonList>
              </div>
            </IonCol>

            {/* Side Tips / Info */}
            <IonCol size="12" sizeLg="4">
               <div className="card" style={{ padding: '24px', background: '#fdfaf7', border: '1px solid #f0e6d8' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                     <CheckCircle2 color="var(--arborea-primary)" size={20} />
                     <span style={{ fontWeight: 800, fontSize: '16px' }}>Consejos de Seguridad</span>
                  </div>
                  <ul style={{ padding: '0 0 0 20px', margin: 0, fontSize: '13px', color: '#5D4037', lineHeight: '1.8' }}>
                     <li>Nunca compartas tu QR personal de residente.</li>
                     <li>Las invitaciones de delivery expiran automáticamente en 20 minutos.</li>
                     <li>Puedes anular una invitación en cualquier momento.</li>
                     <li>Recuerda avisar a conserjería si esperas a más de 5 personas.</li>
                  </ul>
               </div>

                  <div style={{ marginTop: '20px', textAlign: 'center', opacity: 0.1 }}>
                     <ArboreaLogo size={60} />
                  </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Modal: Nueva Invitación */}
        <IonModal 
          isOpen={showInviteModal} 
          onDidDismiss={() => setShowInviteModal(false)} 
          className="arborea-modal"
          breakpoints={[0, 1]}
          initialBreakpoint={1}
        >
          <div className="modal-container">
            <div className="modal-header">
              <h2 style={{ margin: 0, fontWeight: 800 }}>Nueva Invitación</h2>
              <button 
                onClick={() => setShowInviteModal(false)}
                className="modal-close-btn"
              >
                <Plus size={24} style={{ transform: 'rotate(45deg)' }} />
              </button>
            </div>
            
            <div className="modal-content">
              <p style={{ color: '#8C8379', marginBottom: '24px', fontSize: '14px' }}>
                Complete los datos para generar un código de acceso temporal.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                 <div className="input-group">
                    <IonLabel className="font-bold">Tipo de Acceso</IonLabel>
                    <IonSelect 
                      value={inviteData.type}
                      onIonChange={e => setInviteData({...inviteData, type: e.detail.value!})}
                      placeholder="Seleccionar" 
                      interface="popover" 
                      style={{ width: '100%', '--background': '#f9f9f9', marginTop: '8px', borderRadius: '12px', border: '1px solid #eee', paddingLeft: '12px' }}
                    >
                       <IonSelectOption value="invitado">Invitado</IonSelectOption>
                       <IonSelectOption value="delivery">Delivery</IonSelectOption>
                    </IonSelect>
                 </div>

                 {inviteData.type === 'invitado' && (
                   <>
                    <div className="input-group">
                       <IonLabel className="font-bold">Nombre del Invitado</IonLabel>
                       <IonInput 
                         placeholder="Ej: Juan Perez" 
                         className="arborea-input" 
                         value={inviteData.name}
                         onIonChange={e => setInviteData({...inviteData, name: e.detail.value || ''})}
                         style={{ '--background': '#f9f9f9', marginTop: '8px' }} 
                       />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                       <IonToggle 
                         checked={inviteData.withVehicle}
                         onIonChange={e => setInviteData({...inviteData, withVehicle: e.detail.checked})}
                         style={{ '--handle-background': 'var(--arborea-primary)' }}
                       />
                       <IonLabel style={{ fontSize: '14px', fontWeight: 600 }}>El invitado ingresará en vehículo</IonLabel>
                    </div>
                   </>
                 )}

                 {inviteData.type === 'delivery' && (
                   <div className="input-group">
                      <IonLabel className="font-bold">Aplicación de Delivery</IonLabel>
                      <IonSelect 
                        placeholder="Seleccionar Aplicación" 
                        interface="popover"
                        value={inviteData.deliveryApp}
                        onIonChange={e => setInviteData({...inviteData, deliveryApp: e.detail.value!})}
                        style={{ width: '100%', '--background': '#f9f9f9', marginTop: '8px', borderRadius: '12px', border: '1px solid #eee', paddingLeft: '12px' }}
                      >
                         <IonSelectOption value="rappi">Rappi</IonSelectOption>
                         <IonSelectOption value="ubereats">UberEats</IonSelectOption>
                         <IonSelectOption value="pedidosya">PedidosYa</IonSelectOption>
                         <IonSelectOption value="otro">Otro / Particular</IonSelectOption>
                      </IonSelect>
                   </div>
                 )}
                 
                 <div className="input-group">
                    <IonLabel className="font-bold">Válido hasta</IonLabel>
                    <div style={{ marginTop: '8px', border: '1px solid #eee', borderRadius: '16px', overflow: 'hidden' }}>
                      <IonDatetime 
                        presentation="date-time" 
                        size="cover"
                        mode="ios"
                        value={inviteData.validUntil}
                        onIonChange={e => {
                          const val = Array.isArray(e.detail.value) ? e.detail.value[0] : e.detail.value;
                          setInviteData({...inviteData, validUntil: (val as string) || new Date().toISOString()});
                        }}
                      />
                    </div>
                 </div>
              </div>
            </div>

            <div className="modal-footer">
               <IonButton expand="block" className="arborea-btn" onClick={handleCreateInvite}>
                 Crear y Compartir Invitación
               </IonButton>
            </div>
          </div>
        </IonModal>

        {/* Modal: Ver QR */}
        <IonModal isOpen={showQRModal} onDidDismiss={() => setShowQRModal(false)} initialBreakpoint={0.65} breakpoints={[0, 0.65, 0.9]}>
           <div className="ion-padding" style={{ textAlign: 'center' }}>
              <div style={{ background: '#f5f5f5', width: '40px', height: '4px', borderRadius: '2px', margin: '0 auto 24px' }}></div>
              <h2 style={{ fontWeight: 800 }}>Pase de Acceso</h2>
              <p style={{ color: '#8C8379', fontSize: '14px' }}>Invitado: <strong>{selectedGuest?.name}</strong></p>
              
              <div style={{ display: 'flex', justifyContent: 'center', margin: '32px 0' }}>
                 <div style={{ background: 'white', padding: '24px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', border: '1px solid #eee' }}>
                    <div style={{ width: '180px', height: '180px', background: '#333', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                       <QrCode size={120} />
                    </div>
                 </div>
              </div>

              <p style={{ fontSize: '12px', color: '#8C8379', marginBottom: '24px' }}>
                 Escanee este código en el tótem de entrada.<br />Válido para 1 solo ingreso.
              </p>

              <div style={{ display: 'flex', gap: '12px' }}>
                 <IonButton expand="block" style={{ flex: 1 }} className="arborea-btn">
                    <Share2 size={18} style={{ marginRight: '8px' }} /> Compartir
                 </IonButton>
                 <IonButton expand="block" fill="outline" style={{ flex: 1 }} className="arborea-btn" onClick={() => setShowQRModal(false)}>
                    Cerrar
                 </IonButton>
              </div>
           </div>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default ResidentGuests;
