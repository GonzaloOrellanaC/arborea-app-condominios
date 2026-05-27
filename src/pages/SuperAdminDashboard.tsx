import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonLoading, IonGrid, IonRow, IonCol
} from '@ionic/react';
import { 
  Users, Building2, Wifi, Ticket, AlertTriangle, ChevronRight, Clock
} from 'lucide-react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

const SuperAdminDashboard: React.FC = () => {
  const history = useHistory();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    clientes: 0,
    condominios: 0,
    usuarios: 0,
    dispositivos: 0,
    tickets: 0,
    alertas: 0
  });

  const fetchStats = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('arborea_token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const statsRes = await axios.get('/api/v1/admin/super/stats', config);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Clientes Enrolados', value: stats.clientes, icon: <Users size={22} />, color: 'var(--card-green)', accent: 'var(--card-green-accent)', btnText: 'Ver Detalles', path: '/super/clientes' },
    { label: 'Condominios Gestionados', value: stats.condominios, icon: <Building2 size={22} />, color: 'var(--card-brown)', accent: 'var(--card-brown-accent)', btnText: 'Ver Listado', path: '/admin/condominios' },
    { label: 'Usuarios Activos', value: stats.usuarios, icon: <Users size={22} />, color: 'var(--card-blue)', accent: 'var(--card-blue-accent)', btnText: 'Ver Todos', path: '/admin/usuarios' },
    { label: 'Equipos IOT Conectados', value: stats.dispositivos, icon: <Wifi size={22} />, color: 'var(--card-sand)', accent: 'var(--card-sand-accent)', btnText: 'Ver Sensores', path: '/admin/iot' },
    { label: 'Tickets de Soporte Abiertos', value: stats.tickets, icon: <Ticket size={22} />, color: 'var(--card-yellow)', accent: 'var(--card-yellow-accent)', btnText: 'Ver Tickets', path: '/admin/tickets' },
    { label: 'Alertas Críticas', value: stats.alertas, icon: <AlertTriangle size={22} />, color: 'var(--card-red)', accent: 'var(--card-red-accent)', btnText: 'Atender Ahora', path: '/admin/alertas' },
  ];

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={loading} message="Actualizando panel..." />
        
        <div style={{ marginTop: '12px' }}>
          <IonGrid className="ion-no-padding">
            <IonRow>
              {statCards.map((card, i) => (
                <IonCol key={i} size="12" sizeSm="6" sizeMd="4" sizeCl="3" style={{ padding: '8px' }}>
                  <div className="stat-card" style={{ background: card.color }}>
                    <div className="stat-card-icon" style={{ background: 'white', color: card.accent }}>
                      {card.icon}
                    </div>
                    <div className="stat-card-label">{card.label}</div>
                    <div className="stat-card-value font-bold">{card.value}</div>
                    <div className="stat-card-btn" onClick={() => history.push(card.path)}>
                      {card.btnText}
                    </div>
                  </div>
                </IonCol>
              ))}
            </IonRow>

            <IonRow style={{ marginTop: '24px' }}>
              {/* Alertas y Soporte Table */}
              <IonCol size="12" sizeLg="7" style={{ padding: '8px' }}>
                <div style={{ background: 'white', borderRadius: '24px', padding: '24px', border: '1px solid var(--arborea-border)', height: '100%' }}>
                  <h3 className="font-bold" style={{ fontSize: '1.1rem', marginBottom: '20px' }}>Alertas Críticas y Soporte Abierto</h3>
                  
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ background: 'var(--arborea-bg)', color: 'var(--arborea-tertiary)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                          <th style={{ padding: '12px', textAlign: 'left', borderRadius: '12px 0 0 12px' }}>Tipo</th>
                          <th style={{ padding: '12px', textAlign: 'left' }}>Prioridad</th>
                          <th style={{ padding: '12px', textAlign: 'left' }}>Descripción</th>
                          <th style={{ padding: '12px', textAlign: 'left', borderRadius: '0 12px 12px 0' }}>Time Open</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                          <td colSpan={4} style={{ padding: '24px', textAlign: 'center', color: '#8C8379', fontSize: '0.9rem' }}>
                            No hay alertas pendientes en este momento.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </IonCol>

              {/* Recents Activity */}
              <IonCol size="12" sizeLg="5" style={{ padding: '8px' }}>
                <div style={{ background: 'white', borderRadius: '24px', padding: '24px', border: '1px solid var(--arborea-border)', height: '100%' }}>
                  <h3 className="font-bold" style={{ fontSize: '1.1rem', marginBottom: '24px' }}>Actividad Reciente</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {[
                      { text: 'Administrador Alejandra Gómez se conectó', time: 'hace 5 min' },
                      { text: 'Inscripción de Condominio Las Brisas confirmada', time: 'hace 2 h' },
                      { text: 'Inscripción de Condominio Las Brisas confirmada', time: 'hace 2 h' },
                    ].map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                        <div style={{ 
                          width: '12px', 
                          height: '12px', 
                          background: idx === 0 ? '#8BA888' : '#D9E4D8', 
                          borderRadius: '50%', 
                          marginTop: '4px',
                          zIndex: 1
                        }} />
                        {idx < 2 && (
                          <div style={{ 
                            position: 'absolute', 
                            left: '5.5px', 
                            top: '20px', 
                            bottom: '-20px', 
                            width: '1.5px', 
                            background: '#D9E4D8' 
                          }} />
                        )}
                        <div>
                           <span style={{ fontSize: '0.9rem', color: '#1a1a1a' }}>{item.text}</span>
                           <span style={{ fontSize: '0.8rem', color: '#8C8379', marginLeft: '8px' }}>{item.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </IonCol>
            </IonRow>
          </IonGrid>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default SuperAdminDashboard;
