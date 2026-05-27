import React, { useState } from 'react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, 
  IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote,
  IonBadge, useIonRouter, IonSegment, IonSegmentButton
} from '@ionic/react';
import { 
  CreditCard, ArrowLeft, Download, CheckCircle2, AlertCircle, 
  Wallet, ShieldCheck, History, Plus
} from 'lucide-react';

const ResidentPayments: React.FC = () => {
  const router = useIonRouter();
  const [segment, setSegment] = useState<'current' | 'history' | 'cards'>('current');

  const history = [
    { id: 1, period: 'Abril 2026', amount: '$ 85.000', date: '05/04/2026', status: 'Pagado' },
    { id: 2, period: 'Marzo 2026', amount: '$ 82.500', date: '03/03/2026', status: 'Pagado' },
    { id: 3, period: 'Febrero 2026', amount: '$ 91.000', date: '04/02/2026', status: 'Pagado' },
  ];

  return (
    <IonPage>
      <IonContent className="ion-padding" style={{ '--background': 'var(--arborea-bg)' }}>
        <IonGrid fixed className="ion-no-padding">
          <IonRow style={{ marginBottom: '24px' }}>
            <IonCol size="12">
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button 
                    onClick={() => router.back()}
                    style={{ background: 'white', border: '1px solid #eee', borderRadius: '12px', padding: '8px', display: 'flex', cursor: 'pointer' }}
                  >
                    <ArrowLeft size={20} color="var(--arborea-primary)" />
                  </button>
                  <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: 'var(--arborea-primary)' }}>Centro de Pagos</h1>
               </div>
            </IonCol>
          </IonRow>

          <IonRow>
            <IonCol size="12" sizeMd="8">
              <div style={{ marginBottom: '24px' }}>
                <IonSegment 
                  value={segment} 
                  onIonChange={e => setSegment(e.detail.value as any)}
                  mode="ios"
                  style={{ '--background': 'rgba(0,0,0,0.05)', padding: '4px', borderRadius: '14px' }}
                >
                  <IonSegmentButton value="current" style={{ '--indicator-color': 'white' }}>
                    <IonLabel style={{ fontWeight: 600 }}>Pendiente</IonLabel>
                  </IonSegmentButton>
                  <IonSegmentButton value="history">
                    <IonLabel style={{ fontWeight: 600 }}>Historial</IonLabel>
                  </IonSegmentButton>
                  <IonSegmentButton value="cards">
                    <IonLabel style={{ fontWeight: 600 }}>Mis Tarjetas</IonLabel>
                  </IonSegmentButton>
                </IonSegment>
              </div>

              {segment === 'current' && (
                <div className="card" style={{ padding: '32px' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                      <div>
                         <span style={{ fontSize: '13px', color: '#8C8379', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Periodo Actual</span>
                         <h2 style={{ margin: '4px 0', fontSize: '24px', fontWeight: 800 }}>Mayo 2026</h2>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                         <IonBadge color="warning" style={{ borderRadius: '8px', padding: '6px 12px' }}>Vence en 5 días</IonBadge>
                      </div>
                   </div>

                   <div style={{ background: '#f9f9f9', borderRadius: '20px', padding: '24px', marginBottom: '32px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                         <span style={{ color: '#5D4037' }}>Gastos de Administración</span>
                         <span style={{ fontWeight: 600 }}>$ 45.000</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                         <span style={{ color: '#5D4037' }}>Mantención de Áreas Verdes</span>
                         <span style={{ fontWeight: 600 }}>$ 20.000</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                         <span style={{ color: '#5D4037' }}>Seguridad y Vigilancia</span>
                         <span style={{ fontWeight: 600 }}>$ 15.000</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #ddd' }}>
                         <span style={{ fontWeight: 800, fontSize: '18px' }}>Total a Pagar</span>
                         <span style={{ fontWeight: 800, fontSize: '18px', color: 'var(--arborea-primary)' }}>$ 80.000</span>
                      </div>
                   </div>

                   <div style={{ display: 'flex', gap: '12px' }}>
                      <IonButton expand="block" style={{ flex: 2 }} className="arborea-btn">
                         <CreditCard size={18} style={{ marginRight: '8px' }} /> Proceder al Pago
                      </IonButton>
                      <IonButton expand="block" fill="outline" style={{ flex: 1 }} className="arborea-btn">
                         <Download size={18} />
                      </IonButton>
                   </div>
                </div>
              )}

              {segment === 'history' && (
                <div className="card" style={{ padding: '0' }}>
                   <div style={{ padding: '24px', borderBottom: '1px solid #eee' }}>
                      <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Historial de Pagos</h3>
                   </div>
                   <IonList lines="none" style={{ background: 'transparent' }}>
                      {history.map(item => (
                        <IonItem key={item.id} style={{ '--background': 'transparent', marginBottom: '0', borderBottom: '1px solid #f9f9f9' }}>
                           <div slot="start" style={{ background: '#f0f9f0', padding: '10px', borderRadius: '12px' }}>
                              <CheckCircle2 size={20} color="#38a169" />
                           </div>
                           <IonLabel>
                              <h3 style={{ fontWeight: 700 }}>{item.period}</h3>
                              <p style={{ fontSize: '12px' }}>Pagado el {item.date}</p>
                           </IonLabel>
                           <div slot="end" style={{ textAlign: 'right' }}>
                              <div style={{ fontWeight: 800, color: 'var(--arborea-primary)' }}>{item.amount}</div>
                              <IonBadge color="success" style={{ fontSize: '10px', marginTop: '4px' }}>EXCITOSO</IonBadge>
                           </div>
                        </IonItem>
                      ))}
                   </IonList>
                </div>
              )}

              {segment === 'cards' && (
                <div>
                   <div className="card" style={{ padding: '24px', marginBottom: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                         <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Tarjetas Guardadas</h3>
                         <IonButton fill="clear" size="small" style={{ '--color': 'var(--arborea-primary)', fontWeight: 700 }}>
                            <Plus size={16} /> Agregar Nueva
                         </IonButton>
                      </div>

                      <div style={{ background: 'linear-gradient(135deg, #2c3e50, #000000)', borderRadius: '20px', padding: '32px', color: 'white', position: 'relative', overflow: 'hidden' }}>
                         <div style={{ position: 'relative', zIndex: 2 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                               <CreditCard size={32} />
                               <span style={{ fontStyle: 'italic', fontWeight: 700 }}>VISA</span>
                            </div>
                            <div style={{ fontSize: '20px', letterSpacing: '3px', marginBottom: '32px' }}>•••• •••• •••• 4291</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                               <div>
                                  <div style={{ fontSize: '10px', opacity: 0.6, textTransform: 'uppercase' }}>Vence</div>
                                  <div style={{ fontWeight: 600 }}>08/29</div>
                               </div>
                               <div>
                                  <div style={{ fontSize: '10px', opacity: 0.6, textTransform: 'uppercase' }}>Nombre</div>
                                  <div style={{ fontWeight: 600 }}>CLAUDIO ANDRES R.</div>
                               </div>
                            </div>
                         </div>
                         <div style={{ position: 'absolute', right: '-20px', top: '-20px', border: '40px solid rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
                      </div>
                   </div>

                   <div className="card" style={{ padding: '24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                         <ShieldCheck color="#38a169" size={24} />
                         <div>
                            <h4 style={{ margin: 0, fontWeight: 700 }}>Pago Automático Habilitado</h4>
                            <p style={{ margin: 0, fontSize: '13px', color: '#8C8379' }}>Sus cuentas se pagarán el día 5 de cada mes.</p>
                         </div>
                      </div>
                   </div>
                </div>
              )}
            </IonCol>

            <IonCol size="12" sizeMd="4">
              <div className="card" style={{ padding: '24px', background: 'var(--arborea-primary-shade)', color: 'white' }}>
                 <Wallet style={{ marginBottom: '16px' }} size={32} />
                 <h3 style={{ margin: '0 0 8px', fontWeight: 800 }}>Tips de Ahorro</h3>
                 <p style={{ margin: 0, fontSize: '14px', opacity: 0.8, lineHeight: '1.5' }}>
                    Recuerda que pagando antes del día 10 de cada mes obtienes un 5% de descuento en el fondo de reserva.
                 </p>
                 <IonButton fill="clear" style={{ '--color': 'white', padding: 0, marginTop: '16px', fontWeight: 700 }} size="small">
                    Ver bases legales
                 </IonButton>
              </div>

              <div style={{ marginTop: '20px', padding: '20px', border: '1px dashed #ddd', borderRadius: '20px' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <AlertCircle size={18} color="#D87A5C" />
                    <span style={{ fontWeight: 700, fontSize: '14px' }}>Aviso importante</span>
                 </div>
                 <p style={{ margin: 0, fontSize: '13px', color: '#8C8379', lineHeight: '1.4' }}>
                    Los pagos electrónicos pueden tardar hasta 48 horas hábiles en verse reflejados en su cartola histórica.
                 </p>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default ResidentPayments;
