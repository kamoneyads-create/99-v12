
import React from 'react';

interface PreferencesPageProps {
  onClose: () => void;
  onDisconnect: () => void;
  onOpenStatusTest?: () => void;
  isOnline?: boolean;
}

const PreferencesPage: React.FC<PreferencesPageProps> = ({ onClose, onDisconnect, onOpenStatusTest, isOnline }) => {
  return (
    <div className="h-full w-full bg-[#F7F8FA] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="flex items-center h-12 bg-[#252A3E] px-4 shrink-0 relative">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform z-10">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="absolute inset-0 flex items-center justify-center text-base font-bold text-white tracking-tight">
          Preferências de solicitações
        </h1>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pt-4 px-4 space-y-5">
        
        {/* Section 1 */}
        <div className="space-y-2">
          <h2 className="text-[16px] font-bold text-gray-800 ml-1">Preferências de solicitações</h2>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <PreferenceItem 
              label="Definir meu destino" 
              icon={
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
            />
            <div className="h-px bg-gray-50 mx-4" />
            <PreferenceItem 
              label="Configurar solicitações" 
              icon={
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
            />
          </div>
        </div>

        {/* Section 2 */}
        <div className="space-y-2">
          <h2 className="text-[16px] font-bold text-gray-800 ml-1">Assistente de ganhos</h2>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <PreferenceItem 
              onClick={onOpenStatusTest}
              label="Teste de status" 
              icon={
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
            <div className="h-px bg-gray-50 mx-4" />
            <PreferenceItem 
              label="Eventos futuros" 
              icon={
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
          </div>
        </div>

      </div>

      {/* Bottom Button Area - Somente aparece se estiver Online */}
      {isOnline && (
        <div className="p-4 pb-8 flex justify-center bg-[#F7F8FA] animate-in slide-in-from-bottom duration-300">
          <button 
            onClick={onDisconnect}
            className="w-[92%] bg-white py-4 rounded-2xl text-[18px] font-extrabold text-gray-900 shadow-md active:scale-95 transition-transform"
          >
            Desconectar
          </button>
        </div>
      )}
    </div>
  );
};

interface PreferenceItemProps {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const PreferenceItem: React.FC<PreferenceItemProps> = ({ label, icon, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between px-4 py-4 group active:bg-gray-50 transition-colors"
  >
    <div className="flex items-center space-x-3">
      <div className="w-5 h-5 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <span className="text-[15px] font-bold text-gray-800 tracking-tight">{label}</span>
    </div>
    <div className="flex items-center space-x-2">
      <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  </button>
);

export default PreferencesPage;
