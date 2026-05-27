import React, { useState } from 'react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, 
  IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote,
  IonBadge, useIonRouter, IonModal, IonDatetime
} from '@ionic/react';
import { 
  Calendar, ArrowLeft, Plus, Clock, Users, Building2, 
  Info, CheckCircle2, ChevronRight, MapPin
} from 'lucide-react';

const ResidentBookings: React.FC = () => {
  const router = useIonRouter();
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState<any>(null);

  const spaces = [
    { id: 1, name: 'Quincho Principal', capacity: '20 personas', price: '$ 15.000', image: 'https://images.unsplash.com/photo-1544033527-b192daee1f5b?q=80&w=400&auto=format&fit=crop', available: true },
    { id: 2, name: 'Sala de Cine', capacity: '12 personas', price: 'Gratis', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=400&auto=format&fit=crop', available: true },
    { id: 3, name: 'Gimnasio', capacity: '8 personas', price: 'Gratis', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop', available: true },
    { id: 4, name: 'Piscina / Lounge', capacity: '15 personas', price: '$ 5.000', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=400&auto=format&fit=crop', available: false },
  ];

  const myBookings = [
    { id: 1, space: 'Quincho Principal', date: 'Sábado 30 de Mayo', time: '18:00 - 23:00', status: 'Confirmado' },
    { id: 2, space: 'Gimnasio', date: 'Viernes 29 de Mayo', time: '08:00 - 09:30', status: 'Confirmado' },
  ];

  const handleBookingClick = (space: any) => {
    setSelectedSpace(space);
    setShowBookingModal(true);
  };

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonGrid fixed className="ion-no-padding">
          <IonRow style={{ marginBottom: '24px' }}>
            <IonCol size="12">
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button 
                    onClick={() => router.back()}
                    style={{ background: 'white', border: '1px solid #eee', borderRadius: '12px', padding: '8px', display: 'flex', cursor: 'pointer' }}
                  >
                    <ArrowLeft size={20} color="var(--arborea-primary)" />
                  </button>
                  <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: 'var(--arborea-primary)' }}>Reserva de Espacios</h1>
               </div>
            </IonCol>
          </IonRow>

          <IonRow>
            {/* My Bookings Summary (Desktop Sidebar) */}
            <IonCol size="12" sizeLg="4" className="ion-hide-lg-down">
               <div className="card" style={{ padding: '24px', marginBottom: '24px', position: 'sticky', top: '24px' }}>
                  <h2 style={{ margin: '0 0 20px', fontSize: '18px', fontWeight: 700 }}>Mis Reservas</h2>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     {myBookings.map(booking => (
                       <div key={booking.id} style={{ background: '#fdfaf7', padding: '16px', borderRadius: '16px', border: '1px solid #f0e6d8' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                             <span style={{ fontWeight: 700, fontSize: '14px' }}>{booking.space}</span>
                             <IonBadge color="success" style={{ fontSize: '10px' }}>{booking.status}</IonBadge>
                          </div>
                          <div style={{ fontSize: '12px', color: '#5D4037', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                             <Calendar size={14} /> {booking.date}
                          </div>
                          <div style={{ fontSize: '12px', color: '#5D4037', display: 'flex', alignItems: 'center', gap: '6px' }}>
                             <Clock size={14} /> {booking.time}
                          </div>
                       </div>
                     ))}
                  </div>

                  <IonButton fill="clear" expand="block" style={{ marginTop: '16px', fontWeight: 700 }} className="arborea-btn">
                     Ver historial completo
                  </IonButton>
               </div>

               <div className="card" style={{ padding: '24px', background: 'var(--arborea-primary-shade)', color: 'white' }}>
                  <Info size={32} style={{ marginBottom: '16px' }} />
                  <h3 style={{ margin: '0 0 8px', fontWeight: 700 }}>Reglamento de uso</h3>
                  <p style={{ margin: 0, fontSize: '13px', opacity: 0.8 }}>
                     El aforo máximo de los espacios debe respetarse en todo momento. En caso de daños, se cargará el costo a su próxima cartola de gastos comunes.
                  </p>
               </div>
            </IonCol>

            {/* Space Grid */}
            <IonCol size="12" sizeLg="8">
               <div style={{ marginBottom: '24px' }}>
                  <h2 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 700 }}>Espacios Disponibles</h2>
                  
                  <IonGrid className="ion-no-padding">
                     <IonRow style={{ margin: '0 -8px' }}>
                        {spaces.map(space => (
                          <IonCol size="12" sizeMd="6" key={space.id} style={{ padding: '8px' }}>
                            <div className="card" style={{ padding: 0, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                               <div style={{ position: 'relative', height: '160px' }}>
                                  <img src={space.image} alt={space.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                  <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                                     <IonBadge color={space.available ? 'success' : 'medium'} style={{ padding: '6px 10px', borderRadius: '8px' }}>
                                        {space.available ? 'DISPONIBLE' : 'OCUPADO'}
                                     </IonBadge>
                                  </div>
                               </div>
                               <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                  <h3 style={{ margin: '0 0 12px', fontSize: '18px', fontWeight: 800 }}>{space.name}</h3>
                                  
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', flex: 1 }}>
                                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#5D4037' }}>
                                        <Users size={16} color="#8C8379" /> Aforo: {space.capacity}
                                     </div>
                                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#5D4037' }}>
                                        <MapPin size={16} color="#8C8379" /> Torre B - Nivel 1
                                     </div>
                                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700, color: 'var(--arborea-primary)' }}>
                                        Costo por bloque: {space.price}
                                     </div>
                                  </div>

                                  <IonButton 
                                    expand="block" 
                                    className="arborea-btn" 
                                    disabled={!space.available}
                                    onClick={() => handleBookingClick(space)}
                                  >
                                     Reservar ahora
                                  </IonButton>
                               </div>
                            </div>
                          </IonCol>
                        ))}
                     </IonRow>
                  </IonGrid>
               </div>

               {/* Mobile only bookings summary */}
               <div className="ion-hide-lg-up" style={{ marginTop: '24px' }}>
                  <h2 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 700 }}>Mis Reservas</h2>
                  {myBookings.map(booking => (
                     <div key={booking.id} className="card" style={{ padding: '16px', marginBottom: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                           <div>
                              <h4 style={{ margin: '0 0 4px', fontWeight: 700 }}>{booking.space}</h4>
                              <p style={{ margin: 0, fontSize: '12px', color: '#8C8379' }}>{booking.date} • {booking.time}</p>
                           </div>
                           <IonBadge color="success">{booking.status}</IonBadge>
                        </div>
                     </div>
                  ))}
               </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Modal: Reserva */}
        <IonModal isOpen={showBookingModal} onDidDismiss={() => setShowBookingModal(false)} className="arborea-modal">
           <div className="ion-padding">
              <h2 style={{ fontWeight: 800, marginBottom: '24px' }}>Reservar {selectedSpace?.name}</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 <div>
                    <IonLabel className="font-bold" style={{ display: 'block', marginBottom: '12px' }}>Seleccionar Fecha</IonLabel>
                    <IonDatetime presentation="date" mode="ios" />
                 </div>

                 <div>
                    <IonLabel className="font-bold" style={{ display: 'block', marginBottom: '12px' }}>Horario de inicio</IonLabel>
                    <IonDatetime presentation="time" mode="ios" />
                 </div>

                 <div style={{ background: '#fdfaf7', padding: '16px', borderRadius: '16px', border: '1px solid #f0e6d8' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                       <span style={{ fontSize: '13px' }}>Costo de Reserva:</span>
                       <span style={{ fontWeight: 700 }}>{selectedSpace?.price}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '11px', color: '#8C8379' }}>
                       * El cargo se realizará automáticamente a su próxima cartola de gastos comunes.
                    </p>
                 </div>
              </div>

              <div style={{ marginTop: '32px', display: 'flex', gap: '12px' }}>
                 <IonButton expand="block" style={{ flex: 1 }} className="arborea-btn" onClick={() => setShowBookingModal(false)}>Confirmar Reserva</IonButton>
                 <IonButton expand="block" fill="clear" style={{ flex: 1 }} className="arborea-btn" onClick={() => setShowBookingModal(false)}>Cancelar</IonButton>
              </div>
           </div>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default ResidentBookings;
