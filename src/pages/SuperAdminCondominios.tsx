import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonList, IonItem, IonLabel, IonBadge, IonButton, IonGrid, IonRow, IonCol, IonLoading, IonSearchbar, IonSelect, IonSelectOption, IonModal
} from '@ionic/react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import SearchableSelect from '../components/SearchableSelect';
import { Filter, ChevronLeft, ChevronRight, Building2, Eye } from 'lucide-react';

const SuperAdminCondominios: React.FC = () => {
  const history = useHistory();
  const [loading, setLoading] = useState(true);
  const [condominios, setCondominios] = useState<any[]>([]);
  const [comunas, setComunas] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [role, setRole] = useState<string>('');
  
  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    comunas: [] as string[]
  });

  const [pendingFilters, setPendingFilters] = useState({
    search: '',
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
        const endpoint = user.rol === 'super_admin' ? '/api/v1/admin/condominios' : '/api/v1/admin/local/condominios';
        const res = await axios.get(endpoint, config);
        if (Array.isArray(res.data)) {
          setCondominios(res.data);
          const uniqueComunas = Array.from(new Set(res.data.map((c: any) => c.comuna))).filter(Boolean) as string[];
          setComunas(uniqueComunas);
        }
      } catch (err) {
        console.error('Error fetching condominios:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handlePendingFilterChange = (field: string, value: any) => {
    setPendingFilters(prev => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => {
    setAppliedFilters(pendingFilters);
    setCurrentPage(1);
    setShowMobileFilters(false);
  };

  const filteredData = condominios.filter(c => {
    const matchesSearch = !appliedFilters.search || (c.nombre && c.nombre.toLowerCase().includes(appliedFilters.search.toLowerCase()));
    const matchesComuna = appliedFilters.comunas.length === 0 || appliedFilters.comunas.includes(c.comuna);
    return matchesSearch && matchesComuna;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={loading} message="Cargando condominios..." />
        
        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            <IonCol size="12" sizeLg="9">
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h2 className="font-bold" style={{ margin: 0 }}>Listado de Comunidades ({condominios.length})</h2>
                 <p className="text-muted" style={{ fontSize: '13px' }}>Página {currentPage} de {totalPages || 1}</p>
              </div>

              {currentData.length > 0 ? (
                <>
                  <div className="arborea-table-header ion-hide-lg-down">
                    <div className="col-img">ID</div>
                    <div className="col-name">CONDOMINIO / COMUNIDAD</div>
                    <div className="col-email">UBICACIÓN</div>
                    <div className="col-units">USUARIOS</div>
                    <div className="col-status">ESTADO</div>
                    <div className="col-actions">CONTROL</div>
                  </div>

                  {currentData.map(c => (
                    <div className="arborea-table-row" key={c._id}>
                      <div className="col-img">
                        <div style={{ width: '36px', height: '36px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                           <Building2 size={18} color="var(--arborea-secondary)" />
                        </div>
                      </div>
                      <div className="col-name">
                        <h3 className="font-bold" style={{ margin: 0 }}>{c.nombre}</h3>
                      </div>
                      <div className="col-email">
                        <p className="text-muted" style={{ margin: 0 }}>{c.direccion || c.comuna}</p>
                      </div>
                      <div className="col-units">
                         <IonBadge color="secondary" style={{ fontSize: '10px' }}>{c.userCount || 0}</IonBadge>
                      </div>
                      <div className="col-status">
                         <IonBadge color="success" style={{ fontSize: '9px' }}>ACTIVO</IonBadge>
                      </div>
                      <div className="col-actions">
                         <IonButton 
                           fill="clear" 
                           size="small" 
                           color="primary" 
                           title="VER"
                           onClick={() => history.push(`/admin/condominios/${c._id}`)}
                         >
                            <Eye size={18} />
                         </IonButton>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px' }}>
                  <p className="text-muted">No hay condominios registrados para su perfil.</p>
                </div>
              )}

              {totalPages > 1 && (
                <div className="pagination-container">
                  <IonButton fill="outline" size="small" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>
                    <ChevronLeft size={18} />
                  </IonButton>
                  <span style={{ fontSize: '13px' }}>{currentPage} / {totalPages}</span>
                  <IonButton fill="outline" size="small" disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>
                    <ChevronRight size={18} />
                  </IonButton>
                </div>
              )}
            </IonCol>

            <IonCol sizeLg="3" className="ion-hide-lg-down">
               <CondominioFilters 
                role={role} 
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
                 <h2 className="font-bold">Filtros de Búsqueda</h2>
                 <IonButton fill="clear" onClick={() => setShowMobileFilters(false)}>Cerrar</IonButton>
              </div>
              <CondominioFilters 
                role={role} 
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

interface CondominioFiltersProps {
  role: string;
  comunas: string[];
  filters: any;
  onFilterChange: (field: string, value: any) => void;
  onApply: () => void;
}

const CondominioFilters: React.FC<CondominioFiltersProps> = ({ role, comunas, filters, onFilterChange, onApply }) => {
  const comunaOptions = React.useMemo(() => 
    comunas.map(com => ({ 
      id: com, 
      label: com.charAt(0).toUpperCase() + com.slice(1).replace('_', ' ') 
    })), [comunas]);

  return (
    <div className="filter-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
         <Filter size={18} />
         <h3 className="font-bold" style={{ margin: 0, fontSize: '15px' }}>Filtros</h3>
      </div>
      
      <IonSearchbar 
        placeholder="Buscar por nombre..." 
        style={{ padding: 0 }} 
        value={filters.search}
        onIonInput={e => onFilterChange('search', e.detail.value!)}
      />
      
      {role === 'super_admin' && (
        <div style={{ marginTop: '16px' }}>
           <label style={{ fontSize: '11px', fontWeight: 600 }}>CLIENTE / EMPRESA</label>
           <IonSelect interface="popover" placeholder="Todos" style={{ background: '#f9f9f9', borderRadius: '6px', marginTop: '4px' }}>
             <IonSelectOption value="all">Todos los clientes</IonSelectOption>
           </IonSelect>
        </div>
      )}

      <SearchableSelect 
        label="Comuna"
        items={comunaOptions}
        placeholder="Todas las comunas"
        value={filters.comunas}
        multiple
        onSelect={(ids) => onFilterChange('comunas', ids)}
      />
      
      <IonButton 
        expand="block" 
        style={{ marginTop: '20px' }} 
        className="arborea-btn"
        onClick={onApply}
      >
        Aplicar Filtros
      </IonButton>
    </div>
  );
};

export default SuperAdminCondominios;
