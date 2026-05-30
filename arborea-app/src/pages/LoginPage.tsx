import React, { useState } from 'react';
import { 
  IonPage, IonContent, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast,
  IonHeader, IonToolbar, IonTitle
} from '@ionic/react';
import { LogIn } from 'lucide-react';
import ArboreaLogo from '../components/ArboreaLogo';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const history = useHistory();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setToastMessage('Por favor ingrese email y contraseña');
      setShowToast(true);
      return;
    }
    setLoading(true);

    // MODO OFFLINE / PRUEBA: Credenciales hardcoded para testeo local
    if (email === 'test@arborea.cl' && password === 'test1234') {
      const mockUser = {
        nombre: 'Usuario de Prueba (Offline)',
        email: 'test@arborea.cl',
        rol: 'conserje',
        condominio_id: 'offline_id_123',
        perfil: { telefono: '+56900000000' }
      };
      
      localStorage.setItem('guard_token', 'mock_offline_token');
      localStorage.setItem('guard_user', JSON.stringify(mockUser));
      
      setTimeout(() => {
        setLoading(false);
        history.replace('/guard/novedades');
      }, 800);
      return;
    }

    try {
      // API call to the provided endpoint
      const response = await axios.post('http://localhost:3000/api/v1/auth/login', { email, password });
      const { token, usuario } = response.data;
      
      // Restricted access: only conserje, admin_local, and super_admin
      const restrictedRoles = ['conserje', 'admin_local', 'super_admin'];
      if (!restrictedRoles.includes(usuario.rol)) {
        setToastMessage('Acceso denegado: Solo personal de seguridad o administración.');
        setShowToast(true);
        setLoading(false);
        return;
      }

      localStorage.setItem('guard_token', token);
      localStorage.setItem('guard_user', JSON.stringify(usuario));
      
      history.replace('/guard/novedades');
    } catch (err: any) {
      setToastMessage(err.response?.data?.error || 'Error al iniciar sesión');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': 'var(--arborea-bg)' }}>
          <IonTitle className="arborea-title" style={{ textAlign: 'center' }}>Arborea Conserje</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          minHeight: '100%',
          padding: '20px 0'
        }}>
          <div style={{ 
            background: 'var(--arborea-sidebar-bg)', 
            padding: '16px', 
            borderRadius: '20px', 
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
            marginBottom: '20px',
            border: '1px solid var(--arborea-border)'
          }}>
            <ArboreaLogo size={60} />
          </div>
          
          <h1 className="arborea-title" style={{ fontSize: '24px', marginBottom: '4px', textAlign: 'center' }}>Bienvenido</h1>
          <p style={{ color: 'var(--arborea-text-muted)', marginBottom: '30px', fontWeight: 600, fontSize: '14px', textAlign: 'center' }}>Acceso para Seguridad y Control</p>

          <div className="arborea-card" style={{ width: '100%', maxWidth: '300px', padding: '20px', background: 'var(--arborea-sidebar-bg)', borderColor: 'var(--arborea-border)' }}>
            <IonItem lines="none" style={{ '--background': 'var(--arborea-bg)', borderRadius: '12px', marginBottom: '12px', minHeight: '44px' }}>
              <IonLabel position="stacked" style={{ color: 'var(--arborea-tertiary)', fontWeight: 700, marginBottom: '4px', fontSize: '12px' }}>Usuario / Email</IonLabel>
              <IonInput 
                type="email" 
                placeholder="conserje@arborea.cl" 
                value={email}
                onIonChange={e => setEmail(e.detail.value!)}
                style={{ 
                  fontSize: '14px', 
                  color: 'var(--arborea-tertiary)', 
                  fontWeight: 600,
                  '--placeholder-color': 'var(--arborea-text-muted)',
                  '--placeholder-opacity': '0.6'
                } as any}
              />
            </IonItem>

            <IonItem lines="none" style={{ '--background': 'var(--arborea-bg)', borderRadius: '12px', marginBottom: '20px', minHeight: '44px' }}>
              <IonLabel position="stacked" style={{ color: 'var(--arborea-tertiary)', fontWeight: 700, marginBottom: '4px', fontSize: '12px' }}>Contraseña</IonLabel>
              <IonInput 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onIonChange={e => setPassword(e.detail.value!)}
                style={{ 
                  fontSize: '14px', 
                  color: 'var(--arborea-tertiary)', 
                  fontWeight: 600,
                  '--placeholder-color': 'var(--arborea-text-muted)',
                  '--placeholder-opacity': '0.6'
                } as any}
              />
            </IonItem>

            <IonButton expand="block" className="arborea-btn" style={{ height: '48px', margin: 0, fontSize: '14px' }} onClick={handleLogin}>
              <LogIn size={18} style={{ marginRight: '10px' }} />
              Iniciar Turno
            </IonButton>
          </div>
        </div>

        <IonLoading isOpen={loading} message="Iniciando sesión..." />
        <IonToast 
          isOpen={showToast} 
          onDidDismiss={() => setShowToast(false)} 
          message={toastMessage} 
          duration={2000} 
          color="danger" 
        />
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;
