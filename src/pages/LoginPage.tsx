import React, { useState } from 'react';
import { 
  IonPage, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonItem, IonLabel, IonInput, IonButton, IonIcon, IonLoading, IonToast
} from '@ionic/react';
import { LogIn, Leaf } from 'lucide-react';
import ArboreaLogo from '../components/ArboreaLogo';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

interface LoginProps {
  onLogin: (role: any) => void;
}

const LoginPage: React.FC<LoginProps> = ({ onLogin }) => {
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
    try {
      const response = await axios.post('/api/v1/auth/login', { email, password });
      const { token, usuario } = response.data;
      
      const sanitizedUser = {
        id: (usuario.id || usuario._id || '').toString(),
        nombre: String(usuario.nombre || ''),
        email: String(usuario.email || ''),
        rol: String(usuario.rol || ''),
        condominio_id: (usuario.condominio_id || '').toString(),
        empresa_id: (usuario.empresa_id || '').toString()
      };
      
      localStorage.setItem('arborea_token', token);
      localStorage.setItem('arborea_user', JSON.stringify(sanitizedUser));
      
      onLogin(usuario.rol);
      history.replace('/portal');
    } catch (err: any) {
      setToastMessage(err.response?.data?.error || 'Error al iniciar sesión');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="ion-padding flex-center" style={{ '--background': 'var(--arborea-bg)' }}>
        <div style={{ maxWidth: '400px', width: '100%', margin: '0 auto', marginTop: '8vh' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'inline-flex', padding: '20px', background: 'white', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
               <ArboreaLogo size={64} />
            </div>
            <h1 className="arborea-title" style={{ fontSize: '36px', marginTop: '24px', marginBottom: '8px' }}>Arborea</h1>
            <p className="text-muted" style={{ fontWeight: 500 }}>Ecosistema Digital de Copropiedades</p>
          </div>

          <div className="arborea-card">
            <h2 className="font-bold" style={{ fontSize: '20px', marginBottom: '24px' }}>Iniciar Sesión</h2>
            
            <IonItem lines="none" style={{ '--background': 'var(--arborea-bg)', borderRadius: '16px', marginBottom: '16px' }}>
              <IonLabel position="stacked" style={{ color: 'var(--arborea-tertiary)', fontWeight: 700, marginBottom: '8px' }}>Email</IonLabel>
              <IonInput 
                type="email" 
                placeholder="hola@arborea.cl" 
                value={email}
                onIonChange={e => setEmail(e.detail.value!)}
              />
            </IonItem>

            <IonItem lines="none" style={{ '--background': 'var(--arborea-bg)', borderRadius: '16px', marginBottom: '24px' }}>
              <IonLabel position="stacked" style={{ color: 'var(--arborea-tertiary)', fontWeight: 700, marginBottom: '8px' }}>Contraseña</IonLabel>
              <IonInput 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onIonChange={e => setPassword(e.detail.value!)}
              />
            </IonItem>

            <IonButton expand="block" className="arborea-btn" style={{ height: '56px', fontSize: '16px' }} onClick={handleLogin}>
              <LogIn size={20} style={{ marginRight: '12px' }} />
              Acceder al Portal
            </IonButton>

            <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px' }}>
              <span className="text-muted">¿Olvidó su acceso? </span>
              <span style={{ color: 'var(--arborea-primary)', fontWeight: 700, cursor: 'pointer' }}>Recuperar Aquí</span>
            </div>

            <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(0,0,0,0.03)', borderRadius: '12px', fontSize: '11px', color: '#666' }}>
              <p style={{ margin: 0 }}><strong>Demos:</strong> super@arborea.cl, admin@arborea.cl, prop1@gmail.com</p>
              <p style={{ margin: '4px 0 0' }}>Password: Arborea2026!</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px', opacity: 0.4 }}>
            <Leaf size={24} color="var(--arborea-primary)" style={{ margin: '0 auto' }} />
            <p style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginTop: '8px' }}>Arborea Smart IoT Hub</p>
          </div>
        </div>

        <IonLoading isOpen={loading} message="Autenticando..." />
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
