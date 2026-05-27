import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonList, IonItem, IonLabel, IonBadge, IonButton, IonGrid, IonRow, IonCol, IonLoading, IonSearchbar, IonSelect, IonSelectOption, IonModal
} from '@ionic/react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

import { Filter, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

const SuperAdminClientes: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [clientes, setClientes] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    plan: 'all'
  });

  const [pendingFilters, setPendingFilters] = useState({
    search: '',
    plan: 'all'
  });

  const itemsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('arborea_token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get('/api/v1/admin/super/empresas', config);
        if (Array.isArray(res.data)) {
          setClientes(res.data);
        } else {
          setClientes([]);
        }
      } catch (err) {
        console.error('Error fetching clients:', err);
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

  const filteredData = clientes.filter(c => {
    const matchesSearch = !appliedFilters.search || (c.nombre && c.nombre.toLowerCase().includes(appliedFilters.search.toLowerCase())) || (c.rut && c.rut.toLowerCase().includes(appliedFilters.search.toLowerCase()));
    const matchesPlan = appliedFilters.plan === 'all' || c.plan === appliedFilters.plan;
    return matchesSearch && matchesPlan;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={loading} message="Cargando clientes..." />
        
        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            {/* Listado 75% */}
            <IonCol size="12" sizeLg="9">
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h2 className="font-bold" style={{ margin: 0 }}>Clientes Enrolados ({filteredData.length})</h2>
                 <p className="text-muted" style={{ fontSize: '13px' }}>Página {currentPage} de {totalPages || 1}</p>
              </div>

              {currentData.length > 0 ? (
                <>
                  <div className="arborea-table-header ion-hide-lg-down">
                    <div className="col-img">ID</div>
                    <div className="col-name">EMPRESA / CLIENTE</div>
                    <div className="col-rut">RUT</div>
                    <div className="col-plan">PLAN</div>
                    <div className="col-name">RESPONSABLE</div>
                    <div className="col-actions">GESTOR</div>
                  </div>

                  {currentData.map(c => (
                    <div className="arborea-table-row" key={c._id}>
                      <div className="col-img">
                        <div style={{ width: '36px', height: '36px', background: 'var(--arborea-primary-tint)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                           <h4 style={{ margin: 0, color: 'var(--arborea-primary)', fontWeight: 800, fontSize: '12px' }}>{c.nombre.substring(0,2).toUpperCase()}</h4>
                        </div>
                      </div>
                      <div className="col-name">
                        <h3 className="font-bold" style={{ margin: 0 }}>{c.nombre}</h3>
                      </div>
                      <div className="col-rut">
                        <p style={{ margin: 0 }}>{c.rut}</p>
                      </div>
                      <div className="col-plan">
                         <IonBadge color={c.plan === 'premium' ? 'primary' : 'success'} style={{ fontSize: '9px' }}>
                            {c.plan.toUpperCase()}
                         </IonBadge>
                      </div>
                      <div className="col-name">
                         <p style={{ margin: 0 }}>{c.admin_id?.nombre || 'S/A'}</p>
                      </div>
                      <div className="col-actions">
                         <IonButton fill="clear" size="small" color="primary" title="EXPEDIENTE">
                            <FileText size={18} />
                         </IonButton>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px' }}>
                  <p className="text-muted">No se encontraron clientes que coincidan con los filtros.</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination-container">
                  <IonButton 
                    fill="outline" 
                    size="small" 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                  >
                    <ChevronLeft size={18} />
                  </IonButton>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>{currentPage} / {totalPages}</span>
                  <IonButton 
                    fill="outline" 
                    size="small" 
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                  >
                    <ChevronRight size={18} />
                  </IonButton>
                </div>
              )}
            </IonCol>

            {/* Filtros - Visible on LG screens, used as modal on mobile */}
            <IonCol sizeLg="3" className="ion-hide-lg-down">
               <ClientesFilters 
                filters={pendingFilters}
                onFilterChange={handlePendingFilterChange}
                onApply={applyFilters}
               />
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Mobile Filter Trigger */}
        <div className="ion-hide-lg-up" style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
           <IonButton color="primary" onClick={() => setShowMobileFilters(true)} style={{ '--border-radius': '50%', width: '56px', height: '56px', '--padding-start': 0, '--padding-end': 0, boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              <Filter size={24} />
           </IonButton>
        </div>

        {/* Mobile Filters Modal */}
        <IonModal isOpen={showMobileFilters} onDidDismiss={() => setShowMobileFilters(false)} initialBreakpoint={0.75} breakpoints={[0, 0.75, 1]}>
           <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                 <h2 className="font-bold">Filtros de Búsqueda</h2>
                 <IonButton fill="clear" onClick={() => setShowMobileFilters(false)}>Cerrar</IonButton>
              </div>
              <ClientesFilters 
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

interface ClientesFiltersProps {
  filters: any;
  onFilterChange: (field: string, value: any) => void;
  onApply: () => void;
}

const ClientesFilters: React.FC<ClientesFiltersProps> = ({ filters, onFilterChange, onApply }) => (
  <div className="filter-sidebar">
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
       <Filter size={18} color="var(--arborea-primary)" />
       <h3 className="font-bold" style={{ margin: 0, fontSize: '16px' }}>Filtros</h3>
    </div>
    
    <IonSearchbar 
      placeholder="Nombre o RUT..." 
      style={{ padding: 0 }} 
      value={filters.search}
      onIonInput={e => onFilterChange('search', e.detail.value!)}
    />
    
    <div style={{ marginTop: '20px' }}>
      <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--arborea-text-muted)' }}>ESTADO DEL PLAN</label>
      <IonSelect 
        interface="popover" 
        placeholder="Todos" 
        value={filters.plan}
        style={{ background: '#f5f5f5', borderRadius: '8px', marginTop: '4px' }}
        onIonChange={e => onFilterChange('plan', e.detail.value)}
      >
        <IonSelectOption value="all">Todos los planes</IonSelectOption>
        <IonSelectOption value="premium">Premium</IonSelectOption>
        <IonSelectOption value="basic">Básico</IonSelectOption>
      </IonSelect>
    </div>

    <IonButton 
      expand="block" 
      style={{ marginTop: '30px' }} 
      className="arborea-btn"
      onClick={onApply}
    >
      Aplicar Filtros
    </IonButton>
  </div>
);

export default SuperAdminClientes;
