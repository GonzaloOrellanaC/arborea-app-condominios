import React, { useState } from 'react';
import { 
  IonPage, IonContent, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast
} from '@ionic/react';
import { LogIn, Leaf } from 'lucide-react';
import ArboreaLogo from '../components/ArboreaLogo';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import './LoginPage.css';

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
      <IonContent className="login-page-content" fullscreen>
        <section className="login-layout">
          <article className="login-form-panel">
            <div className="login-branding">
              <div className="login-brand-badge">
                <ArboreaLogo size={54} />
              </div>
              <h1 className="arborea-title login-brand-title">Arborea</h1>
              <p className="text-muted login-brand-subtitle">Ecosistema Digital de Copropiedades</p>
            </div>

            <div className="arborea-card login-card">
              <h2 className="font-bold login-card-title">Iniciar Sesión</h2>

              <IonItem lines="none" className="login-input-item" style={{ '--background': 'var(--arborea-bg)' }}>
                <IonLabel position="stacked" style={{ color: 'var(--arborea-tertiary)', fontWeight: 700, marginBottom: '8px' }}>Email</IonLabel>
                <IonInput
                  type="email"
                  placeholder="hola@arborea.cl"
                  value={email}
                  onIonChange={e => setEmail(e.detail.value!)}
                />
              </IonItem>

              <IonItem lines="none" className="login-input-item" style={{ '--background': 'var(--arborea-bg)' }}>
                <IonLabel position="stacked" style={{ color: 'var(--arborea-tertiary)', fontWeight: 700, marginBottom: '8px' }}>Contraseña</IonLabel>
                <IonInput
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onIonChange={e => setPassword(e.detail.value!)}
                />
              </IonItem>

              <IonButton expand="block" className="arborea-btn login-submit-btn" onClick={handleLogin}>
                <LogIn size={20} style={{ marginRight: '10px' }} />
                Acceder al Portal
              </IonButton>

              <div className="login-recovery-row">
                <span className="text-muted">¿Olvidó su acceso? </span>
                <span className="login-recovery-link">Recuperar Aquí</span>
              </div>
            </div>

            <div className="login-footer-mark">
              <Leaf size={20} color="var(--arborea-primary)" />
              <p>Arborea Smart IoT Hub</p>
            </div>
          </article>
        </section>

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
