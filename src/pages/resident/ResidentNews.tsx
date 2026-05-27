import React from 'react';
import { 
  IonPage, IonContent, IonGrid, IonRow, IonCol, 
  IonButton, IonIcon, IonList, IonItem, IonLabel, IonNote,
  IonBadge, useIonRouter, IonSearchbar
} from '@ionic/react';
import { 
  Megaphone, ArrowLeft, Calendar, User, ChevronRight, 
  Search, Filter, Bookmark, Share2, Newspaper
} from 'lucide-react';

const ResidentNews: React.FC = () => {
  const router = useIonRouter();

  const news = [
    {
      id: 1,
      category: 'Mantención',
      title: 'Mantenimiento preventivo de ascensores Torre A',
      excerpt: 'Se informa a todos los residentes que el día jueves 28 de Mayo se realizará un corte programado...',
      date: 'Hace 2 horas',
      author: 'Administrador',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 2,
      category: 'Actividades',
      title: 'Feria de emprendedores Arborea 2026',
      excerpt: 'Estamos felices de anunciar la primera feria de emprendimiento local en el salón de eventos...',
      date: 'Ayer',
      author: 'Comité de Adelanto',
      image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 3,
      category: 'Seguridad',
      title: 'Nuevos protocolos de acceso vehicular',
      excerpt: 'A partir de la próxima semana, el acceso por calle Los Alerces será exclusivamente con tag...',
      date: '24 May',
      author: 'Seguridad',
      image: 'https://images.unsplash.com/photo-1557597774-9d2739f85a76?q=80&w=400&auto=format&fit=crop'
    }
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
                  <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: 'var(--arborea-primary)' }}>Noticias y Avisos</h1>
               </div>
            </IonCol>
          </IonRow>

          <IonRow>
            {/* Featured Section */}
            <IonCol size="12" sizeLg="8">
              <div style={{ marginBottom: '32px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Últimas Noticias</h2>
                    <div style={{ display: 'flex', gap: '8px' }}>
                       <button style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', padding: '6px', color: '#8C8379' }}><Search size={18} /></button>
                       <button style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', padding: '6px', color: '#8C8379' }}><Filter size={18} /></button>
                    </div>
                 </div>

                 <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {news.map(item => (
                      <div key={item.id} className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
                         <IonRow className="ion-no-padding">
                            <IonCol size="12" sizeMd="4">
                               <div style={{ height: '100%', minHeight: '180px' }}>
                                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                               </div>
                            </IonCol>
                            <IonCol size="12" sizeMd="8">
                               <div style={{ padding: '24px' }}>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                     <IonBadge color="secondary" style={{ textTransform: 'uppercase', fontSize: '10px', padding: '4px 8px' }}>{item.category}</IonBadge>
                                     <div style={{ display: 'flex', gap: '12px' }}>
                                        <button style={{ background: 'none', border: 'none', color: '#8C8379' }}><Bookmark size={16} /></button>
                                        <button style={{ background: 'none', border: 'none', color: '#8C8379' }}><Share2 size={16} /></button>
                                     </div>
                                  </div>
                                  <h3 style={{ margin: '0 0 12px', fontSize: '18px', fontWeight: 800, lineHeight: '1.4' }}>{item.title}</h3>
                                  <p style={{ margin: '0 0 20px', color: '#5D4037', fontSize: '14px', lineHeight: '1.6' }}>{item.excerpt}</p>
                                  
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12px', color: '#8C8379' }}>
                                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> {item.date}</div>
                                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14} /> {item.author}</div>
                                  </div>
                               </div>
                            </IonCol>
                         </IonRow>
                      </div>
                    ))}
                 </div>
              </div>
            </IonCol>

            {/* Sidebar Resources */}
            <IonCol size="12" sizeLg="4">
               <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
                  <h2 style={{ margin: '0 0 20px', fontSize: '18px', fontWeight: 700 }}>Documentos Útiles</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     {['Reglamento Interno.pdf', 'Ficha de Residente.docx', 'Protocolo Emergencias.pdf'].map((doc, i) => (
                       <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderRadius: '12px', border: '1px solid #f5f5f5' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                             <Newspaper size={18} color="var(--arborea-primary)" />
                             <span style={{ fontSize: '13px', fontWeight: 600 }}>{doc}</span>
                          </div>
                          <ChevronRight size={16} color="#ccc" />
                       </div>
                     ))}
                  </div>
               </div>

               <div className="card" style={{ padding: '24px', background: '#f0f4f0', border: '1px solid #e0ede0' }}>
                  <h3 style={{ margin: '0 0 8px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <Megaphone size={20} color="var(--arborea-primary)" /> Megáfono Arborea
                  </h3>
                  <p style={{ margin: 0, fontSize: '13px', color: '#5D4037', lineHeight: '1.6' }}>
                     ¿Tienes algo que anunciar a la comunidad? Envía tu aviso para que sea revisado por administración.
                  </p>
                  <IonButton expand="block" className="arborea-btn" style={{ marginTop: '16px' }}>
                     Tengo un aviso
                  </IonButton>
               </div>

               <div style={{ marginTop: '32px', textAlign: 'center' }}>
                  <img src="/assets/icon/icon.png" alt="Arborea" style={{ width: '40px', opacity: 0.2, filter: 'grayscale(1)' }} />
                  <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#ccc', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Arborea Community</p>
               </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default ResidentNews;
