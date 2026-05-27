import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, 
  IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent,
  IonButton, IonIcon, IonList, IonItem, IonLabel, IonToggle, IonModal,
  IonLoading, IonBadge, useIonRouter
} from '@ionic/react';
import { 
  QrCode, CreditCard, CalendarCheck, Send, Bell, Home, Settings, LogOut, Ticket as TicketIcon,
  ChevronRight, ArrowUpRight, Megaphone, Clock
} from 'lucide-react';
import ArboreaLogo from '../../components/ArboreaLogo';
import axios from 'axios';

const ResidentDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const router = useIonRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('arborea_token');
        const userData = JSON.parse(localStorage.getItem('arborea_user') || '{}');
        setUser(userData);
        
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get('/api/v1/resident/dashboard', config);
        setData(res.data);
      } catch (err) {
        console.error('Error fetching resident dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <IonLoading isOpen={true} message="Cargando panel..." />;

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonGrid fixed className="ion-no-padding">
          {/* Greeting Row */}
          <IonRow style={{ marginBottom: '24px' }}>
            <IonCol size="12">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: 'var(--arborea-primary)' }}>
                    Hola, {user?.nombre?.split(' ')[0]}
                  </h1>
                  <p style={{ margin: '4px 0 0', color: '#8C8379', fontSize: '15px' }}>
                    Unidad {data?.unidad?.numero} • {data?.unidad?.bloque_torre || 'Principal'}
                  </p>
                </div>
                <IonBadge color="primary" style={{ padding: '6px 12px', borderRadius: '10px', fontWeight: 700 }}>
                  {data?.unidad?.propietario_actual === user?.id ? 'PROPIETARIO' : 'ARRENDATARIO'}
                </IonBadge>
              </div>
            </IonCol>
          </IonRow>

          <IonRow>
            {/* Balance Card (Main Highlight) */}
            <IonCol size="12" sizeLg="8">
              <div className="arborea-card-highlight" style={{ padding: '32px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'relative', zIndex: 2 }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.9 }}>
                      <CreditCard size={18} />
                      <span style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Saldo Gastos Comunes</span>
                   </div>
                   <h1 style={{ margin: '16px 0', fontSize: '48px', fontWeight: 900 }}>
                      {data?.saldo || '$ 0'}
                   </h1>
                   <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                      <IonButton 
                        onClick={() => router.push('/resident/pagos')}
                        style={{ '--background': 'white', '--color': 'var(--arborea-primary-shade)', flex: 1 }} 
                        className="arborea-btn"
                      >
                         Pagar Ahora
                      </IonButton>
                      <IonButton 
                        fill="outline"
                        style={{ '--color': 'white', '--border-color': 'rgba(255,255,255,0.3)', flex: 1 }}
                        className="arborea-btn"
                        onClick={() => router.push('/resident/pagos')}
                      >
                         Ver Detalle
                      </IonButton>
                   </div>
                </div>
                <div style={{ position: 'absolute', right: '-40px', bottom: '-40px', opacity: 0.15, transform: 'rotate(-15deg)' }}>
                   <ArboreaLogo size={240} />
                </div>
              </div>

              {/* Quick Actions Grid */}
              <IonRow style={{ margin: '0 -8px' }}>
                <IonCol size="6" sizeMd="3" style={{ padding: '0 8px' }}>
                  <div className="card" 
                    onClick={() => router.push('/resident/invitados')}
                    style={{ padding: '24px', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s' }}
                  >
                    <div style={{ background: '#f0f4f0', width: '56px', height: '56px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <QrCode size={28} color="var(--arborea-primary)" />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '15px' }}>Invitados</span>
                  </div>
                </IonCol>
                <IonCol size="6" sizeMd="3" style={{ padding: '0 8px' }}>
                  <div className="card" 
                    onClick={() => router.push('/resident/reservas')}
                    style={{ padding: '24px', textAlign: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ background: '#fdf5f2', width: '56px', height: '56px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <CalendarCheck size={28} color="#D87A5C" />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '15px' }}>Reservas</span>
                  </div>
                </IonCol>
                <IonCol size="6" sizeMd="3" style={{ padding: '0 8px' }}>
                  <div className="card" 
                    onClick={() => router.push('/resident/noticias')}
                    style={{ padding: '24px', textAlign: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ background: '#f0f7ff', width: '56px', height: '56px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <Megaphone size={28} color="#3182ce" />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '15px' }}>Noticias</span>
                  </div>
                </IonCol>
                <IonCol size="6" sizeMd="3" style={{ padding: '0 8px' }}>
                  <div className="card" 
                    onClick={() => router.push('/admin/tickets')} // Reuse common tickets
                    style={{ padding: '24px', textAlign: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ background: '#f7f0ff', width: '56px', height: '56px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <TicketIcon size={28} color="#805ad5" />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '15px' }}>Soporte</span>
                  </div>
                </IonCol>
              </IonRow>
            </IonCol>

            {/* Sidebar / Secondary Stats */}
            <IonCol size="12" sizeLg="4">
              <div className="card" style={{ padding: '24px', height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800 }}>Últimas Noticias</h3>
                  <button 
                    onClick={() => router.push('/resident/noticias')}
                    style={{ background: 'none', border: 'none', color: 'var(--arborea-primary)', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
                  >
                    Ver Todo
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[1, 2, 3].map(i => (
                    <div key={i} style={{ display: 'flex', gap: '12px', paddingBottom: '16px', borderBottom: i < 3 ? '1px solid #f0f0f0' : 'none' }}>
                      <div style={{ width: '50px', height: '50px', background: '#f5f5f5', borderRadius: '12px', flexShrink: 0 }}></div>
                      <div>
                        <h4 style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 700, color: 'var(--arborea-primary)' }}>Mantenimiento Anual</h4>
                        <p style={{ margin: 0, fontSize: '12px', color: '#5D4037', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          Recordamos a los residentes que el día jueves se realizará el mantenimiento...
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '32px', background: '#f9f9f9', borderRadius: '16px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <Clock size={18} color="var(--arborea-primary)" />
                    <span style={{ fontWeight: 700, fontSize: '14px' }}>Próxima Visita</span>
                  </div>
                  <div style={{ fontSize: '14px', color: '#5D4037' }}>
                    <p style={{ margin: '0 0 4px', fontWeight: 600 }}>Familia Gonzalez</p>
                    <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>Hoy, 14:30 - Acceso Peaton</p>
                  </div>
                </div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default ResidentDashboard;
