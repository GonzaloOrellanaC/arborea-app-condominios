import React, { useState, useEffect } from 'react';
import { IonModal } from '@ionic/react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, IonLoading, IonBadge, IonButton, IonSearchbar, IonSelect, IonSelectOption 
} from '@ionic/react';
import { Ticket as TicketIcon, Clock, CheckCircle, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import ArboreaHeader from '../components/ArboreaHeader';
import SearchableSelect from '../components/SearchableSelect';
import axios from 'axios';

const SuperAdminTickets: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState<any[]>([]);
  const [condominios, setCondominios] = useState<any[]>([]);
  const [comunas, setComunas] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [role, setRole] = useState<string>('');
  
  // Applied filters
  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    estado: 'abierto',
    condominios: [] as string[],
    comunas: [] as string[]
  });

  // Pending filters
  const [pendingFilters, setPendingFilters] = useState({
    search: '',
    estado: 'abierto',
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
        
        // Fetch Tickets
        const endpoint = user.rol === 'super_admin' ? '/api/v1/admin/super/tickets' : '/api/v1/admin/local/tickets';
        const res = await axios.get(endpoint, config);
        if (Array.isArray(res.data)) {
          setTickets(res.data);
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
        console.error('Error fetching tickets/condos:', err);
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

  const filteredData = tickets.filter(t => {
    const matchesSearch = !appliedFilters.search || 
      t.asunto.toLowerCase().includes(appliedFilters.search.toLowerCase()) || 
      t.descripcion.toLowerCase().includes(appliedFilters.search.toLowerCase());
    const matchesEstado = appliedFilters.estado === 'all' || t.estado === appliedFilters.estado;
    
    const hasCondoFilter = appliedFilters.condominios.length > 0;
    const hasComunaFilter = appliedFilters.comunas.length > 0;

    const matchesCondo = !hasCondoFilter || appliedFilters.condominios.includes(t.condominio_id?._id);
    const matchesComuna = !hasComunaFilter || appliedFilters.comunas.includes(t.condominio_id?.comuna);

    return matchesSearch && matchesEstado && matchesCondo && matchesComuna;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getPriorityColor = (p: string) => {
    switch(p) {
        case 'critica': return 'danger';
        case 'alta': return 'warning';
        default: return 'primary';
    }
  };

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={loading} message="Cargando cola de tickets..." />

        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            {/* Listado 75% */}
            <IonCol size="12" sizeLg="9">
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h2 className="font-bold" style={{ margin: 0 }}>Incidentes Pendientes ({filteredData.filter(t => t.estado === 'abierto').length})</h2>
                 <p className="text-muted" style={{ fontSize: '13px' }}>Pág. {currentPage} / {totalPages || 1}</p>
              </div>

              {currentData.length > 0 ? (
                <>
                  <div className="arborea-table-header ion-hide-lg-down">
                    <div className="col-img">ID</div>
                    <div className="col-email">ASUNTO / REQUERIMIENTO</div>
                    <div className="col-name">EMISOR</div>
                    <div className="col-condo">COMUNIDAD</div>
                    <div className="col-status">PRIORIDAD</div>
                    <div className="col-actions">GESTIÓN</div>
                  </div>

                  {currentData.map(ticket => (
                    <div className="arborea-table-row" key={ticket._id}>
                      <div className="col-img">
                         <div style={{ width: '36px', height: '36px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TicketIcon size={16} color="var(--arborea-tertiary)" />
                         </div>
                      </div>
                      <div className="col-email">
                        <h3 className="font-bold" style={{ margin: '0 0 2px' }}>{ticket.asunto}</h3>
                        <p className="text-muted" style={{ fontSize: '10px', margin: 0 }}>{ticket.descripcion.substring(0, 40)}...</p>
                      </div>
                      <div className="col-name">
                        <p style={{ margin: 0 }}>{ticket.emisor_id?.nombre}</p>
                      </div>
                      <div className="col-condo">
                        <p style={{ margin: 0, opacity: 0.7 }}>{ticket.condominio_id?.nombre || 'Global'}</p>
                      </div>
                      <div className="col-status">
                         <IonBadge color={getPriorityColor(ticket.prioridad)} style={{ fontSize: '9px' }}>{ticket.prioridad.toUpperCase()}</IonBadge>
                      </div>
                      <div className="col-actions">
                         <IonButton fill="clear" size="small" color="primary" title="CERRAR TICKET">
                            <CheckCircle size={18} />
                         </IonButton>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px' }}>
                   <p className="text-muted">No hay tickets activos.</p>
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
               <TicketFilters 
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

        <IonModal isOpen={showMobileFilters} onDidDismiss={() => setShowMobileFilters(false)} initialBreakpoint={0.75} breakpoints={[0, 0.75, 1]}>
           <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                 <h2 className="font-bold">Cola de Soporte</h2>
                 <IonButton fill="clear" onClick={() => setShowMobileFilters(false)}>Cerrar</IonButton>
              </div>
              <TicketFilters 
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

interface TicketFiltersProps {
  role: string;
  condos: any[];
  comunas: string[];
  filters: any;
  onFilterChange: (field: string, value: any) => void;
  onApply: () => void;
}

const TicketFilters: React.FC<TicketFiltersProps> = ({ role, condos, comunas, filters, onFilterChange, onApply }) => {
  const condoOptions = condos.map(c => ({ id: c._id, label: c.nombre }));
  const comunaOptions = comunas.map(com => ({ id: com, label: com.charAt(0).toUpperCase() + com.slice(1).replace('_', ' ') }));

  return (
    <div className="filter-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
         <Filter size={18} />
         <h3 className="font-bold" style={{ margin: 0, fontSize: '15px' }}>Filtros de Soporte</h3>
      </div>
      <IonSearchbar 
        placeholder="Asunto o descripción..." 
        style={{ padding: 0 }} 
        value={filters.search}
        onIonInput={e => onFilterChange('search', e.detail.value!)}
      />
      
      <div style={{ marginTop: '20px' }}>
        <label style={{ fontSize: '11px', fontWeight: 600 }}>ESTADO DEL TICKET</label>
        <IonSelect 
          interface="popover" 
          placeholder="Todos" 
          value={filters.estado}
          style={{ background: '#f9f9f9', borderRadius: '8px', marginTop: '4px' }}
          onIonChange={e => onFilterChange('estado', e.detail.value)}
        >
          <IonSelectOption value="all">Ver todos</IonSelectOption>
          <IonSelectOption value="abierto">Abiertos (Pendientes)</IonSelectOption>
          <IonSelectOption value="cerrado">Cerrados (Resueltos)</IonSelectOption>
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

      {role === 'super_admin' && (
        <div style={{ marginTop: '20px' }}>
          <label style={{ fontSize: '11px', fontWeight: 600 }}>CLIENTE / EMPRESA</label>
          <IonSelect interface="popover" placeholder="Todos" style={{ background: '#f9f9f9', borderRadius: '8px', marginTop: '4px' }}>
            <IonSelectOption value="all">Todas las empresas</IonSelectOption>
          </IonSelect>
        </div>
      )}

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

export default SuperAdminTickets;
