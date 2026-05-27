import React, { useState } from 'react';
import { Route, Redirect } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './index.css';

import LoginPage from './pages/LoginPage';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import SuperAdminClientes from './pages/SuperAdminClientes';
import SuperAdminCondominios from './pages/SuperAdminCondominios';
import SuperAdminUsuarios from './pages/SuperAdminUsuarios';
import SuperAdminIoT from './pages/SuperAdminIoT';
import SuperAdminTickets from './pages/SuperAdminTickets';
import SuperAdminAlertas from './pages/SuperAdminAlertas';
import SuperAdminCondominioDetalle from './pages/SuperAdminCondominioDetalle';
import AdminLocalDashboard from './pages/AdminLocalDashboard';
import ResidentDashboard from './pages/resident/ResidentDashboard';
import ResidentPayments from './pages/resident/ResidentPayments';
import ResidentGuests from './pages/resident/ResidentGuests';
import ResidentBookings from './pages/resident/ResidentBookings';
import ResidentNews from './pages/resident/ResidentNews';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';

import DashboardShell from './components/DashboardShell';

setupIonicReact();

const App: React.FC = () => {
  const [role, setRole] = useState<string | null>(() => {
    const user = localStorage.getItem('arborea_user');
    return user ? JSON.parse(user).rol : null;
  });

  return (
    <IonApp>
      {/* @ts-ignore */}
      <IonReactRouter>
        <DashboardShell>
          <IonRouterOutlet>
            <Route exact path="/login">
              <LoginPage onLogin={(r) => setRole(r)} />
            </Route>
            
            <Route exact path="/">
              {role === 'super_admin' ? <Redirect to="/super/dashboard" /> : 
               role === 'admin_local' ? <Redirect to="/admin/dashboard" /> :
               role === 'residente' ? <Redirect to="/resident/dashboard" /> :
               <Redirect to="/login" />}
            </Route>

            <Route exact path="/portal"><Redirect to="/" /></Route>

            {/* Admin Routes */}
            <Route exact path="/super/dashboard">
              {role === 'super_admin' ? <SuperAdminDashboard /> : <Redirect to="/login" />}
            </Route>
            <Route exact path="/super/clientes">
              {role === 'super_admin' ? <SuperAdminClientes /> : <Redirect to="/login" />}
            </Route>
            <Route exact path="/admin/dashboard">
              {role === 'admin_local' ? <AdminLocalDashboard /> : 
               role === 'super_admin' ? <Redirect to="/super/dashboard" /> : <Redirect to="/login" />}
            </Route>
            <Route exact path="/admin/condominios" component={SuperAdminCondominios} />
            <Route exact path="/admin/condominios/:id" render={() => <SuperAdminCondominioDetalle onLogin={(r) => setRole(r)} />} />
            <Route exact path="/admin/usuarios" component={SuperAdminUsuarios} />
            <Route exact path="/admin/iot" component={SuperAdminIoT} />
            <Route exact path="/admin/tickets" component={SuperAdminTickets} />
            <Route exact path="/admin/alertas" component={SuperAdminAlertas} />
            
            <Route exact path="/super/condominios"><Redirect to="/admin/condominios" /></Route>
            <Route exact path="/super/usuarios"><Redirect to="/admin/usuarios" /></Route>
            <Route exact path="/super/iot"><Redirect to="/admin/iot" /></Route>
            <Route exact path="/super/tickets"><Redirect to="/admin/tickets" /></Route>
            <Route exact path="/super/alertas"><Redirect to="/admin/alertas" /></Route>

            {/* Resident Routes */}
            <Route exact path="/resident/dashboard">
              {role === 'residente' ? <ResidentDashboard /> : <Redirect to="/login" />}
            </Route>
            <Route exact path="/resident/pagos" component={ResidentPayments} />
            <Route exact path="/resident/invitados" component={ResidentGuests} />
            <Route exact path="/resident/reservas" component={ResidentBookings} />
            <Route exact path="/resident/noticias" component={ResidentNews} />
            <Route exact path="/resident/portal"><Redirect to="/resident/dashboard" /></Route>

            {/* Profile & Settings */}
            <Route exact path="/profile" component={Profile} />
            <Route exact path="/settings" component={Settings} />
            <Route exact path="/notifications" component={Notifications} />
          </IonRouterOutlet>
        </DashboardShell>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
