import React, { useState, useRef } from 'react';
import { IonList, IonItem, IonLabel, IonInput, IonPopover, IonCheckbox, IonBadge, IonSearchbar } from '@ionic/react';
import { Search, X } from 'lucide-react';

interface Item {
  id: string;
  label: string;
}

interface SearchableSelectProps {
  label: string;
  items: Item[];
  placeholder?: string;
  onSelect: (ids: string | string[]) => void;
  value?: string | string[];
  multiple?: boolean;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({ 
  label, 
  items, 
  placeholder = "Buscar...", 
  onSelect, 
  value,
  multiple = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  // Internal state for multi-select to avoid reactive cross-filtering while picking
  const [internalValue, setInternalValue] = useState<string[]>([]);
  const inputRef = useRef<HTMLIonInputElement>(null);
  const popoverRef = useRef<HTMLIonPopoverElement>(null);

  const isSelected = (id: string) => {
    if (multiple) {
      return internalValue.includes(id);
    }
    return value === id;
  };

  // For the main input display, use the prop value (applied state) or internal if popping over?
  // Actually, once closed, prop value should match internal.
  const displayItems = Array.isArray(value) 
    ? items.filter(i => value.includes(i.id))
    : items.filter(i => i.id === value);

  const filteredItems = items.filter(item => 
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpen = () => {
    if (multiple) {
      setInternalValue(Array.isArray(value) ? [...value] : []);
    }
  };

  const handleSelect = (id: string) => {
    if (multiple) {
      if (id === 'all') {
        setInternalValue([]);
      } else {
        setInternalValue(prev => {
          const index = prev.indexOf(id);
          if (index > -1) {
            return prev.filter(v => v !== id);
          } else {
            return [...prev, id];
          }
        });
      }
    } else {
      onSelect(id);
      setSearchTerm('');
      if (popoverRef.current) {
        popoverRef.current.dismiss();
      }
    }
  };

  const handleDismiss = () => {
    if (multiple) {
      // Small timeout to avoid race conditions with Ionic lifecycle/state transitions
      setTimeout(() => {
        onSelect(internalValue);
      }, 0);
    }
  };

  const removeValue = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (multiple && Array.isArray(value)) {
      onSelect(value.filter(v => v !== id));
    } else {
      onSelect('all');
    }
  };

  const triggerId = `searchable-select-trigger-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div style={{ marginTop: '16px' }}>
      <label style={{ fontSize: '11px', fontWeight: 600, display: 'block', marginBottom: '4px' }}>{label.toUpperCase()}</label>
      <div 
        id={triggerId}
        onClick={handleOpen}
        style={{ 
          background: '#f9f9f9', 
          borderRadius: '8px', 
          padding: '6px 12px', 
          display: 'flex', 
          alignItems: 'center', 
          flexWrap: 'wrap',
          gap: '4px',
          border: '1px solid #eee',
          minHeight: '40px',
          cursor: 'pointer'
        }}
      >
        {displayItems.length > 0 ? (
          displayItems.map(item => (
            <IonBadge 
              key={item.id} 
              color="light" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '4px', 
                fontSize: '11px', 
                padding: '4px 8px',
                borderRadius: '6px',
                background: '#e0e0e0',
                color: '#333'
              }}
            >
              {item.label}
              <X size={12} onClick={(e) => removeValue(e, item.id)} style={{ cursor: 'pointer' }} />
            </IonBadge>
          ))
        ) : (
          <span style={{ fontSize: '13px', color: '#999', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Search size={14} /> {placeholder}
          </span>
        )}
      </div>

      <IonPopover
        ref={popoverRef}
        trigger={triggerId}
        triggerAction="click"
        onDidDismiss={handleDismiss}
        style={{ '--width': '300px' }}
      >
        <div style={{ padding: '8px' }}>
          <IonSearchbar
            placeholder="Filtrar por nombre..."
            value={searchTerm}
            onIonInput={(e) => setSearchTerm(e.detail.value!)}
            style={{ 
              borderBottom: '1px solid #eee', 
              fontSize: '14px',
              padding: 0
            }}
          />
          <IonList style={{ maxHeight: '250px', overflowY: 'auto', background: 'transparent' }}>
            <IonItem 
              button 
              onClick={() => handleSelect('all')}
              lines="none"
              style={{ borderRadius: '8px' }}
            >
              <IonLabel style={{ fontSize: '13px', color: 'var(--ion-color-primary)' }}>Limpiar todas / Todos</IonLabel>
            </IonItem>
            {filteredItems.map(item => (
              <IonItem 
                key={item.id} 
                button 
                onClick={() => handleSelect(item.id)}
                lines="none"
                style={{ borderRadius: '8px', marginTop: '2px' }}
              >
                {multiple && <IonCheckbox slot="start" checked={isSelected(item.id)} style={{ '--size': '18px' }} />}
                <IonLabel style={{ fontSize: '13px' }}>{item.label}</IonLabel>
              </IonItem>
            ))}
            {filteredItems.length === 0 && (
              <div style={{ padding: '16px', textAlign: 'center', fontSize: '12px', color: '#999' }}>
                No se encontraron resultados
              </div>
            )}
          </IonList>
        </div>
      </IonPopover>
    </div>
  );
};

export default SearchableSelect;
