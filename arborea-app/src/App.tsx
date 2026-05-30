import { Redirect, Route, useLocation, useHistory } from 'react-router-dom';
import { 
  IonApp, IonRouterOutlet, setupIonicReact, 
  IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, 
  IonPage,
  IonContent
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { clipboardOutline, timeOutline, shieldCheckmarkOutline } from 'ionicons/icons';
import LoginPage from './pages/LoginPage';
import GuardNovedades from './pages/guard/GuardNovedades';
import GuardHistorial from './pages/guard/GuardHistorial';
import GuardRondas from './pages/guard/GuardRondas';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import AppHeader from './components/AppHeader';
import { ThemeProvider } from './utils/ThemeContext';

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

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const AppContent: React.FC = () => {
  const location = useLocation();
  const history = useHistory();
  const showTabs = location.pathname.startsWith('/guard');

  const handleLogout = () => {
    localStorage.removeItem('guard_user');
    localStorage.removeItem('guard_token');
    history.replace('/login');
  };

  return (
    <>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/login">
              <LoginPage />
            </Route>
            
            <Route exact path="/guard/novedades">
              <GuardNovedades onLogout={handleLogout} />
            </Route>
            <Route exact path="/guard/historial">
              <GuardHistorial onLogout={handleLogout} />
            </Route>
            <Route exact path="/guard/rondas">
              <GuardRondas onLogout={handleLogout} />
            </Route>
            
            <Route exact path="/profile">
              <Profile />
            </Route>
            <Route exact path="/settings">
              <Settings />
            </Route>
            <Route exact path="/notifications">
              <Notifications />
            </Route>
            
            <Route exact path="/">
              <Redirect to="/login" />
            </Route>
          </IonRouterOutlet>

          {showTabs && (
            <IonTabBar slot="bottom" style={{ 
              '--background': 'var(--arborea-sidebar-bg)', 
              borderTop: '1px solid var(--arborea-border)', 
              height: '65px'
            }}>
              <IonTabButton tab="novedades" href="/guard/novedades">
                <IonIcon icon={clipboardOutline} />
                <IonLabel style={{ fontWeight: 700 }}>Novedad</IonLabel>
              </IonTabButton>
              <IonTabButton tab="historial" href="/guard/historial">
                <IonIcon icon={timeOutline} />
                <IonLabel style={{ fontWeight: 700 }}>Historial</IonLabel>
              </IonTabButton>
              <IonTabButton tab="rondas" href="/guard/rondas">
                <IonIcon icon={shieldCheckmarkOutline} />
                <IonLabel style={{ fontWeight: 700 }}>Rondas</IonLabel>
              </IonTabButton>
            </IonTabBar>
          )}
        </IonTabs>
    </>
  );
};

const App: React.FC = () => (
  <IonApp>
    <ThemeProvider>
      <IonReactRouter>
        <AppContent />
      </IonReactRouter>
    </ThemeProvider>
  </IonApp>
);

export default App;
