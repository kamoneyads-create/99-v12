
import React from 'react';
import { UserProfile, CategoryType } from '../App';

interface SidebarProps {
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onProfileClick: () => void;
  onVehicleClick: () => void;
  onEditClick: () => void;
  onCampaignsClick: () => void;
  onSaqueClick?: () => void;
  onPreferencesClick?: () => void;
}

// Added missing categories to complete the Record<CategoryType, string>
const RIDE_TYPE_LABELS: Record<CategoryType, string> = {
  'POP': 'Carro',
  'MOTO': 'Moto',
  'PLUS': 'Plus',
  'BLACK': 'Black',
  'BICICLETA': 'Bike',
  'COMFORT': 'Comfort',
  'ENTREGA': 'Entrega',
  'COMPARTILHADO': 'Compartilhado'
};

const Sidebar: React.FC<SidebarProps> = ({ profile, isOpen, onClose, onProfileClick, onVehicleClick, onEditClick, onCampaignsClick, onSaqueClick, onPreferencesClick }) => {
  return (
    <>
      <div 
        className={`absolute inset-0 bg-black/40 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <div 
        className={`absolute top-0 left-0 h-full w-[85%] max-w-[340px] bg-white z-50 transform transition-transform duration-300 ease-out shadow-2xl flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex-1 overflow-y-auto px-6 pt-10 pb-8">
          <div className="flex flex-col items-center mb-8">
            <button 
              onClick={onProfileClick}
              className="w-20 h-20 rounded-full border-4 border-white overflow-hidden mb-3 shadow-sm active:scale-95 transition-transform bg-white"
            >
              <img 
                src={profile.photo} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </button>
            
            <div className="flex items-center space-x-1 mb-4">
              <span className="text-xl font-bold text-gray-900">{profile.name}</span>
              <span className="text-xl font-bold text-gray-900">•</span>
              <span className="text-xl font-bold text-gray-900">5,00</span>
              <svg className="w-4 h-4 text-gray-900 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.48-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>

            <button className="bg-[#2D3A72] text-white px-5 py-2 rounded-full flex items-center space-x-2 font-bold text-xs mb-8 active:scale-95 transition-transform">
              <span>Rota 99 {RIDE_TYPE_LABELS[profile.rideType]}</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="w-full flex justify-around items-center border-b border-gray-100 pb-6 mb-4">
              <div className="text-center flex-1">
                <div className="text-xl font-bold text-gray-900">{profile.acceptanceRate}%</div>
                <div className="text-xs font-semibold text-gray-500 leading-tight">Taxa de<br/>Aceitação</div>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div className="text-center flex-1">
                <div className="text-xl font-bold text-gray-900">{profile.completionRate}%</div>
                <div className="text-xs font-semibold text-gray-900 leading-tight">Taxa de<br/>Finalização</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <MenuItem label="Ganhos" />
            <MenuItem label="Recompensas" onClick={onCampaignsClick} />
            <MenuItem label="Saque a qualquer hora" onClick={onSaqueClick || (() => window.location.reload())} />
            <MenuItem label="Indique um amigo" />
            <MenuItem label="99Abastece" />
            <MenuItem label="Central de Ajuda" />
            <MenuItem label="Notificações" />
            <MenuItem label="Central de Educacão" />
            <MenuItem label="Loja 99" onClick={onEditClick} />
            <MenuItem label="Câmera de segurança" />
            <MenuItem label="Veículo" onClick={onVehicleClick} />
            <MenuItem label="Horas dirigindo" />
            <MenuItem label="Preferências" onClick={onPreferencesClick} />
          </div>
        </div>
      </div>
    </>
  );
};

const MenuItem: React.FC<{ label: string; onClick?: () => void }> = ({ label, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between text-left group active:opacity-60 transition-opacity"
  >
    <div className="flex items-center space-x-2">
      <span className="text-lg font-bold text-gray-900 tracking-tight">{label}</span>
    </div>
  </button>
);

export default Sidebar;
