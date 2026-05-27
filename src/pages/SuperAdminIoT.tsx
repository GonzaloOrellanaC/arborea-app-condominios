import React, { useState, useEffect } from 'react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, IonLoading, IonBadge, IonButton, IonSearchbar, IonSelect, IonSelectOption, IonModal 
} from '@ionic/react';
import { Wifi, Cpu, Activity, Zap, Filter, ChevronLeft, ChevronRight, History } from 'lucide-react';
import ArboreaHeader from '../components/ArboreaHeader';
import SearchableSelect from '../components/SearchableSelect';
import axios from 'axios';

const SuperAdminIoT: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [devices, setDevices] = useState<any[]>([]);
  const [condominios, setCondominios] = useState<any[]>([]);
  const [comunas, setComunas] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [role, setRole] = useState<string>('');
  
  // Applied filters
  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    estado: 'all',
    condominios: [] as string[],
    comunas: [] as string[]
  });

  // Pending filters
  const [pendingFilters, setPendingFilters] = useState({
    search: '',
    estado: 'all',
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
        
        // Fetch Devices
        const endpoint = user.rol === 'super_admin' ? '/api/v1/admin/super/dispositivos' : '/api/v1/admin/local/dispositivos';
        const res = await axios.get(endpoint, config);
        if (Array.isArray(res.data)) {
          setDevices(res.data);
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
        console.error('Error fetching IoT data:', err);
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

  const filteredData = devices.filter(d => {
    const matchesSearch = !appliedFilters.search || 
      d.nombre.toLowerCase().includes(appliedFilters.search.toLowerCase()) || 
      d.codigo_iot.toLowerCase().includes(appliedFilters.search.toLowerCase());
    const matchesEstado = appliedFilters.estado === 'all' || d.estado === appliedFilters.estado;
    
    const hasCondoFilter = appliedFilters.condominios.length > 0;
    const hasComunaFilter = appliedFilters.comunas.length > 0;

    const matchesCondo = !hasCondoFilter || appliedFilters.condominios.includes(d.condominio_id?._id);
    const matchesComuna = !hasComunaFilter || appliedFilters.comunas.includes(d.condominio_id?.comuna);

    return matchesSearch && matchesEstado && matchesCondo && matchesComuna;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStatusColor = (status: string) => {
    switch(status) {
        case 'online': return 'success';
        case 'offline': return 'danger';
        default: return 'warning';
    }
  };

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonLoading isOpen={loading} message="Sincronizando gateways..." />

        <IonGrid fixed className="ion-no-padding" style={{ marginTop: '12px' }}>
          <IonRow>
            <IonCol size="12" sizeLg="9">
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                  <div className="arborea-card" style={{ padding: '16px', flex: 1, textAlign: 'center', marginBottom: 0 }}>
                      <Zap size={20} color="var(--arborea-primary)" />
                      <h4 style={{ margin: '8px 0 2px', fontSize: '18px' }}>{filteredData.length}</h4>
                      <p style={{ fontSize: '10px', opacity: 0.6 }}>TOTAL NODOS</p>
                  </div>
                  <div className="arborea-card" style={{ padding: '16px', flex: 1, textAlign: 'center', marginBottom: 0 }}>
                      <Activity size={20} color="var(--ion-color-success)" />
                      <h4 style={{ margin: '8px 0 2px', fontSize: '18px' }}>{filteredData.filter(d => d.estado === 'online').length}</h4>
                      <p style={{ fontSize: '10px', opacity: 0.6 }}>CONECTADOS</p>
                  </div>
              </div>

              {currentData.length > 0 ? (
                <>
                  <div className="arborea-table-header ion-hide-lg-down">
                    <div className="col-img">GATEWAY</div>
                    <div className="col-name">NOMBRE DISPOSITIVO</div>
                    <div className="col-id">IOT ID</div>
                    <div className="col-condo">UBICACIÓN</div>
                    <div className="col-status">ESTADO</div>
                    <div className="col-actions">LINK</div>
                  </div>

                  {currentData.map(device => (
                    <div className="arborea-table-row" key={device._id} style={{ borderLeft: `4px solid var(--ion-color-${getStatusColor(device.estado)})` }}>
                      <div className="col-img">
                         <div style={{ width: '36px', height: '36px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Cpu size={18} color="var(--arborea-tertiary)" />
                         </div>
                      </div>
                      <div className="col-name">
                        <h3 className="font-bold" style={{ margin: 0 }}>{device.nombre}</h3>
                      </div>
                      <div className="col-id">
                        <p style={{ margin: 0, fontFamily: 'monospace' }}>{device.codigo_iot}</p>
                      </div>
                      <div className="col-condo">
                        <p className="text-muted" style={{ margin: 0 }}>{device.condominio_id?.nombre || 'Hub Central'}</p>
                      </div>
                      <div className="col-status">
                         <IonBadge color={getStatusColor(device.estado)} style={{ fontSize: '9px' }}>{device.estado.toUpperCase()}</IonBadge>
                      </div>
                      <div className="col-actions">
                         <IonButton fill="clear" size="small" title="VER LOGS" color="primary">
                            <History size={18} />
                         </IonButton>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px' }} className="text-muted">
                    <Wifi size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
                    <p>No se detectan dispositivos vinculados.</p>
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
               <IoTFilters 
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
                 <h2 className="font-bold">Telemetría IoT</h2>
                 <IonButton fill="clear" onClick={() => setShowMobileFilters(false)}>Cerrar</IonButton>
              </div>
              <IoTFilters 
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

interface IoTFiltersProps {
  role: string;
  condos: any[];
  comunas: string[];
  filters: any;
  onFilterChange: (field: string, value: any) => void;
  onApply: () => void;
}

const IoTFilters: React.FC<IoTFiltersProps> = ({ role, condos, comunas, filters, onFilterChange, onApply }) => {
  const condoOptions = condos.map(c => ({ id: c._id, label: c.nombre }));
  const comunaOptions = comunas.map(com => ({ id: com, label: com.charAt(0).toUpperCase() + com.slice(1).replace('_', ' ') }));

  return (
    <div className="filter-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
         <Filter size={18} />
         <h3 className="font-bold" style={{ margin: 0, fontSize: '15px' }}>Filtros de Telemetría</h3>
      </div>
      <IonSearchbar 
        placeholder="Nombre o ID del nodo..." 
        style={{ padding: 0 }} 
        value={filters.search}
        onIonInput={e => onFilterChange('search', e.detail.value!)}
      />
      <div style={{ marginTop: '20px' }}>
        <label style={{ fontSize: '11px', fontWeight: 600 }}>ESTADO DE CONEXIÓN</label>
        <IonSelect 
          interface="popover" 
          placeholder="Todos" 
          value={filters.estado}
          style={{ background: '#f9f9f9', borderRadius: '6px', marginTop: '4px' }}
          onIonChange={e => onFilterChange('estado', e.detail.value)}
        >
          <IonSelectOption value="all">Ver todos</IonSelectOption>
          <IonSelectOption value="online">Online (Activos)</IonSelectOption>
          <IonSelectOption value="offline">Offline (Inactivos)</IonSelectOption>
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
          <IonSelect interface="popover" placeholder="Todas" style={{ background: '#f9f9f9', borderRadius: '6px', marginTop: '4px' }}>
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

export default SuperAdminIoT;
