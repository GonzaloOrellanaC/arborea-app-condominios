import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, IonLoading, IonBadge, IonButton, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonNote
} from '@ionic/react';
import { useParams, useHistory } from 'react-router-dom';
import axios from 'axios';
import ArboreaHeader from '../components/ArboreaHeader';
import { Building2, Users, Radio, Home, MapPin, Briefcase, Calendar } from 'lucide-react';

interface SuperAdminCondominioDetalleProps {
  onLogin?: (role: string | null) => void;
}

const SuperAdminCondominioDetalle: React.FC<SuperAdminCondominioDetalleProps> = ({ onLogin }) => {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const [loading, setLoading] = useState(true);
  const [condo, setCondo] = useState<any>(null);

  useEffect(() => {
    // Check if we have a user in session, if not, something is wrong
    const userStr = localStorage.getItem('arborea_user');
    if (!userStr) {
      history.replace('/login');
      return;
    }
    
    const fetchDetail = async () => {
      try {
        const token = localStorage.getItem('arborea_token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get(`/api/v1/admin/condominios/${id}`, config);
        setCondo(res.data);
      } catch (err) {
        console.error('Error fetching condo detail:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id, history]);

  const handleLogout = () => {
    localStorage.removeItem('arborea_token');
    localStorage.removeItem('arborea_user');
    if (onLogin) onLogin(null);
    history.replace('/login');
  };

  if (loading) {
    return (
      <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={true} message="Cargando información detallada..." />
        </IonContent>
      </IonPage>
    );
  }

  if (!condo) {
    return (
      <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
            <h2>Comunidad no encontrada</h2>
            <IonButton fill="clear" onClick={() => history.goBack()}>Volver atrás</IonButton>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonGrid>
          <IonRow>
            {/* Main Info Card */}
            <IonCol size="12" sizeMd="8">
              <IonCard style={{ borderRadius: '16px', margin: 0, boxShadow: 'none', border: '1px solid #eee' }}>
                <IonCardHeader>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '48px', height: '48px', background: 'var(--arborea-tertiary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                      <Building2 size={24} />
                    </div>
                    <div>
                      <IonCardSubtitle>Expediente de Comunidad</IonCardSubtitle>
                      <IonCardTitle style={{ fontWeight: 700 }}>{condo.nombre}</IonCardTitle>
                    </div>
                  </div>
                </IonCardHeader>
                <IonCardContent>
                  <IonList lines="none">
                    <IonItem>
                      <MapPin slot="start" size={20} color="var(--arborea-secondary)" />
                      <IonLabel>
                        <h3>Dirección</h3>
                        <p>{condo.direccion || 'No especificada'}</p>
                      </IonLabel>
                    </IonItem>
                    <IonItem>
                      <MapPin slot="start" size={20} color="var(--arborea-secondary)" />
                      <IonLabel>
                        <h3>Comuna</h3>
                        <p>{condo.comuna}</p>
                      </IonLabel>
                    </IonItem>
                    <IonItem>
                      <Briefcase slot="start" size={20} color="var(--arborea-secondary)" />
                      <IonLabel>
                        <h3>Cliente / Empresa</h3>
                        <p>{condo.empresa_id?.nombre || 'Independiente'}</p>
                      </IonLabel>
                    </IonItem>
                    <IonItem>
                      <Calendar slot="start" size={20} color="var(--arborea-secondary)" />
                      <IonLabel>
                        <h3>Fecha Registro</h3>
                        <p>{new Date(condo.createdAt).toLocaleDateString()}</p>
                      </IonLabel>
                    </IonItem>
                  </IonList>
                </IonCardContent>
              </IonCard>
            </IonCol>

            {/* Stats Sidebar */}
            <IonCol size="12" sizeMd="4">
              <IonRow>
                <IonCol size="12">
                  <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #eee', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#e3f2fd', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1976d2' }}>
                      <Users size={20} />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontWeight: 700, fontSize: '18px' }}>{condo.userCount}</h4>
                      <p className="text-muted" style={{ margin: 0, fontSize: '12px' }}>Usuarios Enrolados</p>
                    </div>
                  </div>
                </IonCol>
                <IonCol size="12">
                  <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #eee', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#f1f8e9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#388e3c' }}>
                      <Home size={20} />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontWeight: 700, fontSize: '18px' }}>{condo.unitCount}</h4>
                      <p className="text-muted" style={{ margin: 0, fontSize: '12px' }}>Unidades / Departamentos</p>
                    </div>
                  </div>
                </IonCol>
                <IonCol size="12">
                  <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #eee', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#fff3e0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f57c00' }}>
                      <Radio size={20} />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontWeight: 700, fontSize: '18px' }}>{condo.iotCount}</h4>
                      <p className="text-muted" style={{ margin: 0, fontSize: '12px' }}>Equipamiento IoT</p>
                    </div>
                  </div>
                </IonCol>
              </IonRow>
            </IonCol>
          </IonRow>

          <IonRow>
             <IonCol size="12">
                <div style={{ marginTop: '20px' }}>
                   <IonButton fill="outline" color="medium" onClick={() => history.goBack()}>
                      Volver al Listado
                   </IonButton>
                </div>
             </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default SuperAdminCondominioDetalle;
