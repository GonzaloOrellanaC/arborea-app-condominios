import React, { useState, useEffect } from 'react';
import { useIonRouter, IonPage, IonContent, IonGrid, IonRow, IonCol, IonList, IonItem, IonLabel, IonNote, IonBadge, IonRefresher, IonRefresherContent } from '@ionic/react';
import { ArrowLeft, Bell, AlertCircle, Info, CheckCircle2, MoreHorizontal } from 'lucide-react';
import axios from 'axios';
import socket from '../lib/socket';

const Notifications: React.FC = () => {
  const router = useIonRouter();
  const [notifications, setNotifications] = useState<any[]>([]);
  const user = JSON.parse(localStorage.getItem('arborea_user') || '{}');
  const [loading, setLoading] = useState(true);

  const mockNotifications = [
    {
      _id: '1',
      titulo: 'Nueva Alerta Crítica',
      mensaje: 'Se ha detectado una fuga de agua en el Condominio Los Alerces.',
      createdAt: new Date().toISOString(),
      tipo: 'critical',
      leido: false
    },
    {
      _id: '2',
      titulo: 'Mantenimiento Programado',
      mensaje: 'Mañana se realizará mantenimiento a las cámaras del Condominio Vista Hermosa.',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      tipo: 'info',
      leido: false
    }
  ];

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('arborea_token');
      const response = await axios.get('/api/v1/notifications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      let data = response.data;
      
      // If user is admin/super and has no real notifications, show mocks as fallback
      if (data.length === 0 && (user.rol === 'admin_local' || user.rol === 'super_admin')) {
        data = mockNotifications;
      }
      
      setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      if (user.rol === 'admin_local' || user.rol === 'super_admin') {
        setNotifications(mockNotifications);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();

    const handleNewNotification = (notif: any) => {
      setNotifications(prev => [notif, ...prev]);
    };

    socket.on('notification:new', handleNewNotification);
    return () => {
      socket.off('notification:new', handleNewNotification);
    };
  }, []);

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem('arborea_token');
      await axios.put('/api/v1/notifications/read-all', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(prev => prev.map(n => ({ ...n, leido: true })));
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      const token = localStorage.getItem('arborea_token');
      await axios.put(`/api/v1/notifications/${id}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, leido: true } : n));
    } catch (error) {
      console.error('Error marking as read:', error);
      // Fallback for mock data
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, leido: true } : n));
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical': return <AlertCircle size={20} color="#e53e3e" />;
      case 'success': return <CheckCircle2 size={20} color="#38a169" />;
      case 'info': return <Info size={20} color="#3182ce" />;
      default: return <Bell size={20} color="#8C8379" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'critical': return '#fff5f5';
      case 'success': return '#f0fff4';
      case 'info': return '#ebf8ff';
      default: return '#f9f9f9';
    }
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) return 'Ahora mismo';
    if (diff < 3600000) return `Hace ${Math.floor(diff / 60000)} min`;
    if (diff < 86400000) return `Hace ${Math.floor(diff / 3600000)} horas`;
    return date.toLocaleDateString();
  };

  const unreadCount = notifications.filter(n => !n.leido).length;

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonRefresher slot="fixed" onIonRefresh={(e) => { fetchNotifications().then(() => e.detail.complete()); }}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            <IonCol size="12" sizeMd="8" offsetMd="2" sizeLg="6" offsetLg="3">
              <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => router.back()}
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: 'var(--arborea-primary)' }}>
                    Notificaciones
                  </h1>
                  {unreadCount > 0 && (
                    <IonBadge color="danger" style={{ borderRadius: '8px', padding: '4px 8px' }}>
                      {unreadCount}
                    </IonBadge>
                  )}
                </div>
              </div>

              <div className="card" style={{ padding: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid #eee' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--arborea-secondary)' }}>
                    {notifications.length > 0 ? 'Recientes' : ''}
                  </span>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      style={{ background: 'none', border: 'none', color: 'var(--arborea-primary)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Marcar todo como leído
                    </button>
                  )}
                </div>

                <IonList style={{ background: 'transparent' }}>
                  {notifications.map((notif) => (
                    <IonItem 
                      key={notif._id} 
                      className={`notification-item ${!notif.leido ? 'unread' : ''}`}
                      lines="none"
                      onClick={() => markAsRead(notif._id)}
                      style={{ 
                        '--background': 'transparent',
                        marginBottom: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      <div slot="start" style={{ 
                        background: getBgColor(notif.tipo), 
                        padding: '10px', 
                        borderRadius: '12px', 
                        display: 'flex',
                        position: 'relative'
                      }}>
                        {getIcon(notif.tipo)}
                        {!notif.leido && (
                          <div style={{ 
                            position: 'absolute', 
                            top: '-2px', 
                            right: '-2px', 
                            width: '10px', 
                            height: '10px', 
                            background: '#e53e3e', 
                            borderRadius: '50%',
                            border: '2px solid white'
                          }} />
                        )}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', padding: '12px 0', gap: '4px' }}>
                        <IonLabel style={{ fontWeight: notif.leido ? 500 : 700, color: 'var(--arborea-primary)', fontSize: '15px' }}>
                          {notif.titulo}
                        </IonLabel>
                        <IonNote style={{ fontSize: '13px', color: '#5D4037', whiteSpace: 'normal', lineHeight: '1.4' }}>
                          {notif.mensaje}
                        </IonNote>
                        <span style={{ fontSize: '11px', color: '#8C8379', marginTop: '4px', fontWeight: 500 }}>
                          {formatTime(notif.createdAt)}
                        </span>
                      </div>
                      <button slot="end" style={{ background: 'transparent', border: 'none', color: '#ccc', cursor: 'pointer' }}>
                        <MoreHorizontal size={18} />
                      </button>
                    </IonItem>
                  ))}
                </IonList>

                {!loading && notifications.length === 0 && (
                  <div style={{ padding: '60px 20px', textAlign: 'center' }}>
                    <div style={{ background: '#f4f4f4', width: '60px', height: '60px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <Bell size={30} color="#8C8379" />
                    </div>
                    <h3 style={{ margin: '0 0 8px', color: 'var(--arborea-primary)' }}>Sin notificaciones</h3>
                    <p style={{ margin: 0, color: '#8C8379' }}>Te avisaremos cuando pase algo importante.</p>
                  </div>
                )}
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>

      <style>{`
        .notification-item {
          transition: all 0.2s ease;
          border-radius: 16px;
          margin: 4px 8px;
        }
        .notification-item:hover {
          background: #f7f7f7 !important;
        }
        .notification-item.unread {
          background: #fdfaf7 !important;
        }
        .notification-item.unread::before {
          content: '';
          position: absolute;
          left: 0;
          top: 20%;
          height: 60%;
          width: 4px;
          background: var(--arborea-primary);
          border-radius: 0 4px 4px 0;
        }
      `}</style>
    </IonPage>
  );
};

export default Notifications;
