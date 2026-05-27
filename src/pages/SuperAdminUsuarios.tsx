import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonList, IonItem, IonLabel, IonBadge, IonButton, IonGrid, IonRow, IonCol, IonLoading, IonSearchbar, IonSelect, IonSelectOption, IonModal
} from '@ionic/react';
import axios from 'axios';
import SearchableSelect from '../components/SearchableSelect';
import { Filter, ChevronLeft, ChevronRight, User, Edit2 } from 'lucide-react';

const SuperAdminUsuarios: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [condominios, setCondominios] = useState<any[]>([]);
  const [comunas, setComunas] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [role, setRole] = useState<string>('');
  
  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    rol: 'all',
    condominios: [] as string[],
    comunas: [] as string[]
  });

  // Pending filters used for the UI inputs
  const [pendingFilters, setPendingFilters] = useState({
    search: '',
    rol: 'all',
    condominios: [] as string[],
    comunas: [] as string[]
  });

  const itemsPerPage = 10;

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('arborea_user') || '{}');
    setRole(user.rol);

    const fetchData = async () => {
      try {
        const token = localStorage.getItem('arborea_token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        
        // Fetch Users
        const endpoint = user.rol === 'super_admin' ? '/api/v1/admin/super/usuarios' : '/api/v1/admin/local/usuarios';
        const res = await axios.get(endpoint, config);
        if (Array.isArray(res.data)) {
          setUsuarios(res.data);
        }

        // Fetch Condominios for filter
        const condoEndpoint = user.rol === 'super_admin' ? '/api/v1/admin/condominios' : '/api/v1/admin/local/condominios';
        const condoRes = await axios.get(condoEndpoint, config);
        if (Array.isArray(condoRes.data)) {
          setCondominios(condoRes.data);
          // Extract unique comunas
          const uniqueComunas: string[] = Array.from(new Set(condoRes.data.map((c: any) => c.comuna))).filter(Boolean) as string[];
          setComunas(uniqueComunas);
        }
      } catch (err) {
        console.error('Error fetching users/condos:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handlePendingFilterChange = (field: string, value: any) => {
    if (field === 'comunas') {
      const oldComunas = pendingFilters.comunas;
      const newComunas = value as string[];
      
      const added = newComunas.filter(c => !oldComunas.includes(c));
      const removed = oldComunas.filter(c => !newComunas.includes(c));
      
      let newCondos = [...pendingFilters.condominios];
      
      // Add condos from newly added comunas
      added.forEach(com => {
        const condosInComuna = condominios.filter(c => c.comuna === com).map(c => c._id);
        condosInComuna.forEach(id => {
          if (!newCondos.includes(id)) newCondos.push(id);
        });
      });
      
      // Remove condos from removed comunas
      removed.forEach(com => {
        newCondos = newCondos.filter(id => {
          const condo = condominios.find(c => c._id === id);
          return condo?.comuna !== com;
        });
      });
      
      setPendingFilters(prev => ({ 
        ...prev, 
        comunas: newComunas, 
        condominios: newCondos 
      }));
    } else if (field === 'condominios') {
      const newCondos = value as string[];
      // Sync comunas: a comuna is active if it has at least one condo selected
      const activeComunas = Array.from(new Set(
        newCondos.map(id => condominios.find(c => c._id === id)?.comuna).filter(Boolean)
      )) as string[];

      setPendingFilters(prev => ({ 
        ...prev, 
        condominios: newCondos,
        comunas: activeComunas 
      }));
    } else {
      setPendingFilters(prev => ({ ...prev, [field]: value }));
    }
  };

  const applyFilters = () => {
    setAppliedFilters(pendingFilters);
    setCurrentPage(1);
    setShowMobileFilters(false);
  };

  const filteredData = usuarios.filter(u => {
    const matchesSearch = !appliedFilters.search || 
      u.nombre.toLowerCase().includes(appliedFilters.search.toLowerCase()) || 
      u.email.toLowerCase().includes(appliedFilters.search.toLowerCase());
    const matchesRole = appliedFilters.rol === 'all' || u.rol === appliedFilters.rol;
    
    // If we have selected condominios (synced with comunas), prioritize that
    const hasCondoFilter = appliedFilters.condominios.length > 0;
    const hasComunaFilter = appliedFilters.comunas.length > 0;

    const matchesCondo = !hasCondoFilter || appliedFilters.condominios.includes(u.condominio_id?._id);
    const matchesComuna = !hasComunaFilter || appliedFilters.comunas.includes(u.condominio_id?.comuna);

    return matchesSearch && matchesRole && matchesCondo && matchesComuna;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={loading} message="Consultando base de datos..." />
        
        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            {/* 75% List */}
            <IonCol size="12" sizeLg="9">
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h2 className="font-bold" style={{ margin: 0 }}>Usuarios Activos ({filteredData.length})</h2>
                 <p className="text-muted" style={{ fontSize: '12px' }}>Mostrando {currentData.length} usuarios</p>
              </div>

              {currentData.length > 0 ? (
                <>
                  <div className="arborea-table-header ion-hide-lg-down">
                    <div className="col-img">IMG</div>
                    <div className="col-name">NOMBRE COMPLETO</div>
                    <div className="col-email">CORREO</div>
                    <div className="col-role">ROL</div>
                    <div className="col-condo">CONDOMINIO</div>
                    <div className="col-actions">ACCIÓN</div>
                  </div>

                  {currentData.map(u => (
                    <div className="arborea-table-row" key={u._id}>
                      <div className="col-img">
                        <div style={{ width: '40px', height: '40px', background: 'var(--arborea-bg)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <User size={18} color="var(--arborea-tertiary)" />
                        </div>
                      </div>
                      <div className="col-name">
                        <h3 className="font-bold" style={{ margin: 0 }}>{u.nombre}</h3>
                      </div>
                      <div className="col-email">
                        <p className="text-muted" style={{ margin: 0 }}>{u.email}</p>
                      </div>
                      <div className="col-role">
                         <IonBadge color={u.rol === 'super_admin' ? 'dark' : (u.rol === 'admin_local' ? 'primary' : 'success')} style={{ fontSize: '9px' }}>
                            {u.rol.replace('_', ' ').toUpperCase()}
                         </IonBadge>
                      </div>
                      <div className="col-condo">
                         <p style={{ margin: 0, opacity: 0.8 }}>{u.condominio_id?.nombre || 'Red Central'}</p>
                      </div>
                      <div className="col-actions">
                         <IonButton fill="clear" size="small" color="primary" title="EDITAR">
                            <Edit2 size={18} />
                         </IonButton>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px' }}>
                  <p className="text-muted">No se encontraron usuarios vinculados a su perfil.</p>
                </div>
              )}

              {totalPages > 1 && (
                <div className="pagination-container">
                  <IonButton fill="outline" size="small" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>
                    <ChevronLeft size={18} />
                  </IonButton>
                  <span style={{ fontSize: '13px' }}>{currentPage} de {totalPages}</span>
                  <IonButton fill="outline" size="small" disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>
                    <ChevronRight size={18} />
                  </IonButton>
                </div>
              )}
            </IonCol>

            {/* Sidebar Desktop */}
            <IonCol sizeLg="3" className="ion-hide-lg-down">
               <UsuarioFilters 
                role={role} 
                condos={condominios} 
                comunas={comunas}
                filters={pendingFilters} 
                onFilterChange={handlePendingFilterChange}
                onApply={applyFilters}
               />
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Mobile FAB */}
        <div className="ion-hide-lg-up" style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
           <IonButton color="primary" onClick={() => setShowMobileFilters(true)} style={{ '--border-radius': '50%', width: '56px', height: '56px', '--padding-start': 0, '--padding-end': 0, boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              <Filter size={24} />
           </IonButton>
        </div>

        {/* Modal Mobile */}
        <IonModal isOpen={showMobileFilters} onDidDismiss={() => setShowMobileFilters(false)} initialBreakpoint={0.75} breakpoints={[0, 0.75, 1]}>
           <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                 <h2 className="font-bold">Filtros Búsqueda</h2>
                 <IonButton fill="clear" onClick={() => setShowMobileFilters(false)}>Cerrar</IonButton>
              </div>
              <UsuarioFilters 
                role={role} 
                condos={condominios} 
                comunas={comunas}
                filters={pendingFilters} 
                onFilterChange={handlePendingFilterChange}
                onApply={applyFilters}
              />
           </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

interface UsuarioFiltersProps {
  role: string;
  condos: any[];
  comunas: string[];
  filters: any;
  onFilterChange: (field: string, value: any) => void;
  onApply: () => void;
}

const UsuarioFilters: React.FC<UsuarioFiltersProps> = ({ role, condos, comunas, filters, onFilterChange, onApply }) => {
  // We show all options now, as the parent handles the sync
  const condoOptions = React.useMemo(() => condos.map(c => ({ id: c._id, label: c.nombre })), [condos]);
  const comunaOptions = React.useMemo(() => 
    comunas.map(com => ({ 
      id: com, 
      label: com.charAt(0).toUpperCase() + com.slice(1).replace('_', ' ') 
    })), [comunas]);

  return (
    <div className="filter-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
         <Filter size={18} />
         <h3 className="font-bold" style={{ margin: 0, fontSize: '15px' }}>Filtros de Búsqueda</h3>
      </div>
      
      <IonSearchbar 
        placeholder="Email o nombre..." 
        style={{ padding: 0 }} 
        value={filters.search}
        onIonInput={e => onFilterChange('search', e.detail.value!)}
      />

      <div style={{ marginTop: '16px' }}>
        <label style={{ fontSize: '11px', fontWeight: 600 }}>ROL DE USUARIO</label>
        <IonSelect 
          interface="popover" 
          placeholder="Todos" 
          value={filters.rol}
          style={{ background: '#f9f9f9', borderRadius: '6px', marginTop: '4px' }}
          onIonChange={e => onFilterChange('rol', e.detail.value)}
        >
          <IonSelectOption value="all">Todos los roles</IonSelectOption>
          <IonSelectOption value="residente">Residente</IonSelectOption>
          <IonSelectOption value="admin_local">Administrador Local</IonSelectOption>
          {role === 'super_admin' && <IonSelectOption value="super_admin">Super Administrador</IonSelectOption>}
        </IonSelect>
      </div>

      <SearchableSelect 
        label="Comuna"
        items={comunaOptions}
        placeholder="Todas las comunas"
        value={filters.comunas}
        multiple
        onSelect={(ids) => onFilterChange('comunas', ids)}
      />

      <SearchableSelect 
        label="Condominio / Comunidad"
        items={condoOptions}
        placeholder="Todas las comunidades"
        value={filters.condominios}
        multiple
        onSelect={(ids) => onFilterChange('condominios', ids)}
      />

      <IonButton 
        expand="block" 
        style={{ marginTop: '24px' }} 
        className="arborea-btn"
        onClick={onApply}
      >
        Aplicar Filtros
      </IonButton>
    </div>
  );
};

export default SuperAdminUsuarios;
