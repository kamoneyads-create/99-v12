
import React from 'react';
import { UserProfile } from '../App';

interface VehiclePageProps {
  profile: UserProfile;
  onSetActive: (id: string) => void;
  onClose: () => void;
  onAdd: () => void;
}

const VehiclePage: React.FC<VehiclePageProps> = ({ profile, onSetActive, onClose, onAdd }) => {
  return (
    <div className="h-full w-full bg-[#F3F4F6] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="flex items-center px-4 py-3 bg-white border-b border-gray-100 shrink-0 sticky top-0 z-20">
        <button onClick={onClose} className="p-1.5 -ml-1 active:scale-90 transition-transform">
          <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-black text-gray-900 ml-3">Meus Veículos</h1>
      </header>

      {/* Main Content */}
      <div className="flex-1 p-3 overflow-y-auto space-y-4 pb-24">
        {profile.vehicles.map((v) => (
          <VehicleCard 
            key={v.id}
            type={v.category} 
            plate={v.plate} 
            description={`${v.description} ${v.color}`} 
            photo={v.photo}
            isActive={profile.activeVehicleId === v.id}
            onSelect={() => onSetActive(v.id)}
          />
        ))}
      </div>

      {/* Footer Button */}
      <div className="p-4 bg-white border-t border-gray-50 absolute bottom-0 left-0 right-0 z-20">
        <button 
          onClick={onAdd}
          className="w-full bg-[#FFD100] text-gray-900 font-black py-4 rounded-[16px] text-lg active:scale-[0.98] transition-transform shadow-sm"
        >
          Adicionar novo veículo
        </button>
      </div>
    </div>
  );
};

interface VehicleCardProps {
  type: string;
  plate: string;
  description: string;
  photo: string;
  isActive: boolean;
  onSelect: () => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ type, plate, description, photo, isActive, onSelect }) => (
  <div 
    onClick={onSelect}
    className={`bg-white rounded-[24px] overflow-hidden shadow-sm flex flex-col border transition-all cursor-pointer ${isActive ? 'border-gray-200' : 'border-gray-100'}`}
  >
    <div className="p-5 flex justify-between items-start">
      <div className="flex flex-col flex-1">
        <div className="bg-[#E5E7EB] px-2 py-0.5 rounded-md w-fit mb-2">
          <span className="text-[#6B7280] font-black text-[9px] uppercase tracking-widest">{type}</span>
        </div>
        <h2 className="text-[24px] font-black text-gray-900 mb-0.5 leading-none">{plate}</h2>
        <p className="text-gray-400 font-bold text-[11px] tracking-tight">{description}</p>
      </div>

      <div className="flex flex-col items-end">
        <span className="text-[#00BFA5] font-black text-sm mb-3">Aprovado</span>
        <div className="w-24 h-16 flex items-center justify-end">
          <img 
            src={photo} 
            className="w-full h-auto max-h-16 object-contain" 
            alt="Veículo" 
          />
        </div>
      </div>
    </div>

    <div className={`px-5 py-4 flex items-center space-x-3 ${isActive ? 'bg-gray-50/50' : 'bg-white'}`}>
      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-[#00BFA5]' : 'border-2 border-gray-200'}`}>
        {isActive && (
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className={`font-black text-base ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
        {isActive ? 'Veículo ativo no momento' : 'Definir como padrão'}
      </span>
    </div>
  </div>
);

export default VehiclePage;
