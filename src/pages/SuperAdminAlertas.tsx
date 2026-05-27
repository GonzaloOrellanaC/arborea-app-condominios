import React, { useState, useEffect } from 'react';
import { IonModal } from '@ionic/react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, IonLoading, IonBadge, IonButton, IonSearchbar 
} from '@ionic/react';
import { AlertTriangle, ShieldAlert, Siren, Filter, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import ArboreaHeader from '../components/ArboreaHeader';
import SearchableSelect from '../components/SearchableSelect';
import axios from 'axios';

const SuperAdminAlertas: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [alertas, setAlertas] = useState<any[]>([]);
  const [condominios, setCondominios] = useState<any[]>([]);
  const [comunas, setComunas] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [role, setRole] = useState<string>('');
  
  // Applied filters
  const [appliedFilters, setAppliedFilters] = useState({
    condominios: [] as string[],
    comunas: [] as string[]
  });

  // Pending filters
  const [pendingFilters, setPendingFilters] = useState({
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
        
        // Fetch Tickets/Alerts
        const endpoint = user.rol === 'super_admin' ? '/api/v1/admin/super/tickets' : '/api/v1/admin/local/tickets';
        const res = await axios.get(endpoint, config);
        if (Array.isArray(res.data)) {
          setAlertas(res.data.filter(t => t.prioridad === 'critica' && t.estado === 'abierto'));
        }

        // Fetch Condos
        const condoEndpoint = user.rol === 'super_admin' ? '/api/v1/admin/condominios' : '/api/v1/admin/local/condominios';
        const condoRes = await axios.get(condoEndpoint, config);
        if (Array.isArray(condoRes.data)) {
          setCondominios(condoRes.data);
          const uniqueComunas: string[] = Array.from(new Set(condoRes.data.map((c: any) => c.comuna))).filter(Boolean) as string[];
          setComunas(uniqueComunas);
        }
      } catch (err) {
        console.error('Error fetching alerts/condos:', err);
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
      
      added.forEach(com => {
        const condosInComuna = condominios.filter(c => c.comuna === com).map(c => c._id);
        condosInComuna.forEach(id => {
          if (!newCondos.includes(id)) newCondos.push(id);
        });
      });
      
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

  const filteredData = alertas.filter(a => {
    const hasCondoFilter = appliedFilters.condominios.length > 0;
    const hasComunaFilter = appliedFilters.comunas.length > 0;

    const matchesCondo = !hasCondoFilter || appliedFilters.condominios.includes(a.condominio_id?._id);
    const matchesComuna = !hasComunaFilter || appliedFilters.comunas.includes(a.condominio_id?.comuna);

    return matchesCondo && matchesComuna;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={loading} message="Escaneando red de seguridad..." />

        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            {/* Listado 75% */}
            <IonCol size="12" sizeLg="9">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', background: 'rgba(235, 68, 90, 0.1)', padding: '16px', borderRadius: '15px', color: 'var(--ion-color-danger)' }}>
                 <Siren size={32} />
                 <div>
                    <h2 className="font-bold" style={{ margin: '0' }}>Estado del Sistema: Crítico</h2>
                    <p style={{ margin: '0', fontSize: '13px' }}>Hay {filteredData.length} incidentes activos en la red.</p>
                 </div>
              </div>

              {currentData.length > 0 ? (
                <>
                  <div className="arborea-table-header ion-hide-lg-down">
                    <div className="col-img">TIPO</div>
                    <div className="col-email">DESCRIPCIÓN INCIDENTE</div>
                    <div className="col-condo">UBICACIÓN</div>
                    <div className="col-status">ESTADO</div>
                    <div className="col-actions">ACCIÓN RÁPIDA</div>
                  </div>

                  {currentData.map((alerta, idx) => (
                    <div className="arborea-table-row" key={idx} style={{ borderLeft: '5px solid var(--ion-color-danger)' }}>
                       <div className="col-img">
                          <AlertTriangle color="var(--ion-color-danger)" size={18} />
                       </div>
                       <div className="col-email">
                         <h3 className="font-bold" style={{ margin: '0 0 2px' }}>{alerta.asunto}</h3>
                         <p className="text-muted" style={{ fontSize: '10px', margin: 0 }}>{alerta.descripcion.substring(0, 60)}...</p>
                       </div>
                       <div className="col-condo">
                         <p style={{ margin: 0 }}>{alerta.condominio_id?.nombre || 'Zona Común'}</p>
                       </div>
                       <div className="col-status">
                          <IonBadge color="danger" style={{ fontSize: '9px' }}>CRÍTICA</IonBadge>
                       </div>
                       <div className="col-actions">
                          <IonButton fill="clear" size="small" color="danger" title="DESPLEGAR ALERTA">
                             <Send size={18} />
                          </IonButton>
                       </div>
                    </div>
                  ))}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '80px' }}>
                   <ShieldAlert size={64} style={{ opacity: 0.1, marginBottom: '16px' }} />
                   <p className="text-muted">No hay alertas críticas en curso.</p>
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
               <AlertaFilters 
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

        <div className="ion-hide-lg-up" style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
           <IonButton color="primary" onClick={() => setShowMobileFilters(true)} style={{ '--border-radius': '50%', width: '56px', height: '56px', '--padding-start': 0, '--padding-end': 0, boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              <Filter size={24} />
           </IonButton>
        </div>

        <IonModal isOpen={showMobileFilters} onDidDismiss={() => setShowMobileFilters(false)} initialBreakpoint={0.5} breakpoints={[0, 0.5, 1]}>
           <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                 <h2 className="font-bold">Comandos de Emergencia</h2>
                 <IonButton fill="clear" onClick={() => setShowMobileFilters(false)}>Cerrar</IonButton>
              </div>
              <AlertaFilters 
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

interface AlertaFiltersProps {
  role: string;
  condos: any[];
  comunas: string[];
  filters: any;
  onFilterChange: (field: string, value: any) => void;
  onApply: () => void;
}

const AlertaFilters: React.FC<AlertaFiltersProps> = ({ role, condos, comunas, filters, onFilterChange, onApply }) => {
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
         <h3 className="font-bold" style={{ margin: 0, fontSize: '15px' }}>Filtros de Emergencia</h3>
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

      <div style={{ marginTop: '24px' }}>
        {role === 'super_admin' && <IonButton expand="block" color="danger" style={{ marginBottom: '12px' }}>Alerta General</IonButton>}
        <IonButton expand="block" fill="outline">Ver Historial</IonButton>
      </div>
    </div>
  );
};

export default SuperAdminAlertas;
