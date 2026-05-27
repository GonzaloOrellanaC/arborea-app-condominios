import React, { useState } from 'react';
import { IonPage, IonContent, IonGrid, IonRow, IonCol, IonButton, IonIcon, IonLabel, IonItem, IonInput, IonToast } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { ArrowLeft, User, Mail, Shield, Save, Edit2, X } from 'lucide-react';
import axios from 'axios';

const Profile: React.FC = () => {
  const history = useHistory();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('arborea_user') || '{}'));
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nombre: user.nombre || '',
    email: user.email || '',
    password: ''
  });
  const [showToast, setShowToast] = useState({ show: false, message: '', color: 'success' });

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('arborea_token');
      const response = await axios.put('/api/v1/auth/profile', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const updatedUserFromApi = response.data.usuario;
      const sanitizedUpdatedUser = {
        id: (updatedUserFromApi.id || updatedUserFromApi._id || '').toString(),
        nombre: String(updatedUserFromApi.nombre || ''),
        email: String(updatedUserFromApi.email || ''),
        rol: String(updatedUserFromApi.rol || ''),
        condominio_id: (updatedUserFromApi.condominio_id || '').toString(),
        empresa_id: (updatedUserFromApi.empresa_id || '').toString()
      };
      localStorage.setItem('arborea_user', JSON.stringify(sanitizedUpdatedUser));
      setUser(sanitizedUpdatedUser);
      setIsEditing(false);
      setShowToast({ show: true, message: 'Perfil actualizado con éxito', color: 'success' });
    } catch (error: any) {
      console.error('Error updating profile:', error);
      setShowToast({ 
        show: true, 
        message: error.response?.data?.error || 'Error al actualizar el perfil', 
        color: 'danger' 
      });
    }
  };

  const handleCancel = () => {
    setFormData({
      nombre: user.nombre || '',
      email: user.email || '',
      password: ''
    });
    setIsEditing(false);
  };

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            <IonCol size="12" sizeMd="8" offsetMd="2" sizeLg="6" offsetLg="3">
              <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => history.goBack()}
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
                <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: 'var(--arborea-primary)' }}>
                  Mi Perfil
                </h1>
              </div>

              <div className="card" style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
                  <div className="avatar-placeholder" style={{ width: '100px', height: '100px', fontSize: '36px', borderRadius: '50%' }}>
                    {user.nombre?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 600, color: '#8C8379', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>
                      Nombre Completo
                    </label>
                    {isEditing ? (
                      <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '4px 12px', border: '1px solid #eee' }}>
                        <IonInput 
                          value={formData.nombre} 
                          onIonInput={(e) => setFormData({ ...formData, nombre: e.detail.value! })}
                          placeholder="Nombre"
                        />
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f9f9f9', borderRadius: '12px' }}>
                        <User size={18} color="var(--arborea-secondary)" />
                        <span style={{ fontSize: '16px', fontWeight: 500 }}>{user.nombre}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 600, color: '#8C8379', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>
                      Correo Electrónico
                    </label>
                    {isEditing ? (
                      <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '4px 12px', border: '1px solid #eee' }}>
                        <IonInput 
                          type="email"
                          value={formData.email} 
                          onIonInput={(e) => setFormData({ ...formData, email: e.detail.value! })}
                          placeholder="Email"
                        />
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f9f9f9', borderRadius: '12px' }}>
                        <Mail size={18} color="var(--arborea-secondary)" />
                        <span style={{ fontSize: '16px', fontWeight: 500 }}>{user.email}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 600, color: '#8C8379', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>
                      Rol en la Plataforma
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f4f4f4', borderRadius: '12px', opacity: 0.8 }}>
                      <Shield size={18} color="#8C8379" />
                      <span style={{ fontSize: '16px', fontWeight: 500, color: '#5D4037', textTransform: 'capitalize' }}>
                        {user.rol?.replace('_', ' ')}
                      </span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#8C8379', marginTop: '4px' }}>
                      * El rol es asignado por administración y no puede ser modificado.
                    </p>
                  </div>

                  {isEditing && (
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: '#8C8379', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>
                        Nueva Contraseña (Opcional)
                      </label>
                      <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '4px 12px', border: '1px solid #eee' }}>
                        <IonInput 
                          type="password"
                          value={formData.password} 
                          onIonInput={(e) => setFormData({ ...formData, password: e.detail.value! })}
                          placeholder="Dejar vacío para mantener actual"
                        />
                      </div>
                    </div>
                  )}

                  <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                    {isEditing ? (
                      <>
                        <button 
                          onClick={handleSave}
                          className="btn-primary"
                          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                          <Save size={18} />
                          Guardar Cambios
                        </button>
                        <button 
                          onClick={handleCancel}
                          style={{ 
                            flex: 1, 
                            background: '#f4f4f4', 
                            color: '#5D4037', 
                            border: 'none', 
                            borderRadius: '12px', 
                            padding: '12px', 
                            fontWeight: 600, 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                          }}
                        >
                          <X size={18} />
                          Cancelar
                        </button>
                      </>
                    ) : (
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="btn-primary"
                        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                      >
                        <Edit2 size={18} />
                        Editar Perfil
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        <IonToast
          isOpen={showToast.show}
          onDidDismiss={() => setShowToast({ ...showToast, show: false })}
          message={showToast.message}
          duration={3000}
          color={showToast.color}
          position="bottom"
        />
      </IonContent>
    </IonPage>
  );
};

export default Profile;
