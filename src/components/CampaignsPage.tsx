
import React, { useState } from 'react';

interface CampaignsPageProps {
  onClose: () => void;
}

const CampaignsPage: React.FC<CampaignsPageProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'anteriores' | 'atuais' | 'proximas'>('atuais');

  return (
    <div className="h-full w-full bg-[#F5F6F8] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="bg-white flex items-center px-4 py-4 border-b border-gray-100 shrink-0">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform">
          <svg className="w-7 h-7 text-[#212121]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-[22px] font-bold text-[#212121] ml-2">Campanhas</h1>
      </header>

      {/* Tabs */}
      <nav className="bg-white flex w-full border-b border-gray-100 shrink-0">
        <TabItem 
          label="Anteriores" 
          active={activeTab === 'anteriores'} 
          onClick={() => setActiveTab('anteriores')} 
        />
        <TabItem 
          label="Atuais" 
          active={activeTab === 'atuais'} 
          onClick={() => setActiveTab('atuais')} 
        />
        <TabItem 
          label="Próximas" 
          active={activeTab === 'proximas'} 
          onClick={() => setActiveTab('proximas')} 
        />
      </nav>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 pt-6 space-y-6">
        {activeTab === 'atuais' && (
          <div className="space-y-4">
            {/* Main Campaign Card */}
            <div className="bg-white rounded-[24px] shadow-sm p-6 flex flex-col relative overflow-hidden">
              
              {/* Lightning Icon Top Right */}
              <div className="absolute top-5 right-5 w-9 h-9 bg-[#FFD100] rounded-full flex items-center justify-center shadow-sm z-10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
                   <path d="M13 3L4 14H11V21L20 10H13V3Z" />
                </svg>
              </div>

              {/* Title Section */}
              <div className="mb-8">
                <h2 className="text-[22px] font-black text-[#212121] leading-tight max-w-[70%] uppercase tracking-tight">
                  CORRE E GANHE NA HORA
                </h2>
              </div>

              {/* Central Indicator (Remaining) */}
              <div className="flex flex-col items-center mb-12">
                <div className="bg-white shadow-[0_4px_24px_rgba(0,0,0,0.1)] rounded-2xl p-6 min-w-[200px] border border-gray-50 relative">
                   <p className="text-[#9E9E9E] text-sm font-bold mb-1 text-center">Restante(s)</p>
                   <div className="flex items-baseline justify-center space-x-2">
                     <span className="text-[#FF5E1E] text-[44px] font-black leading-none">10</span>
                     <span className="text-[#9E9E9E] text-base font-bold">corrida(s)</span>
                   </div>
                   {/* Triangular Pointer Bottom */}
                   <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white transform rotate-45 border-r border-b border-gray-100/50 shadow-[4px_4px_4px_rgba(0,0,0,0.02)]"></div>
                </div>
              </div>

              {/* Progress Line and Milestones */}
              <div className="mt-4 mb-8 px-2">
                <div className="relative h-1.5 bg-gray-100 rounded-full flex justify-between items-center">
                  <div className="absolute left-0 top-0 bottom-0 bg-[#E0E0E0] rounded-full" style={{ width: '25%' }}></div>
                  
                  <MilestonePoint label="R$40" completed />
                  <MilestonePoint label="+60" />
                  <MilestonePoint label="+80" />
                  <MilestonePoint label="+240" />
                </div>
              </div>
              
              {/* Card Footer Info */}
              <div className="mt-6 flex justify-end items-center border-t border-gray-50 pt-4">
                <button className="text-[#FF5E1E] text-sm font-black flex items-center">
                  DETALHES <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>

            {/* Outra Campanha Secundária (Exemplo) */}
            <div className="bg-[#2D3A72] rounded-[24px] p-6 text-white flex items-center justify-between">
                <div>
                   <h3 className="font-black text-lg mb-1">Missão Fim de Semana</h3>
                   <p className="text-white/70 text-sm font-bold">Ganhe até R$ 250 extras</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                   <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                </div>
            </div>
          </div>
        )}

        {activeTab !== 'atuais' && (
          <div className="flex flex-col items-center justify-center py-20 text-center px-10">
            <div className="w-20 h-20 bg-gray-200 rounded-full mb-4 flex items-center justify-center">
               <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
               </svg>
            </div>
            <p className="text-gray-400 font-bold">Nenhuma campanha encontrada nesta seção.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const TabItem: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({ label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex-1 pt-6 pb-4 text-center transition-all relative ${active ? 'text-[#FF5E1E]' : 'text-[#616161]'}`}
  >
    <span className={`text-[17px] font-bold ${active ? 'text-[#FF5E1E]' : ''}`}>{label}</span>
    {active && (
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[3px] bg-[#FF5E1E] rounded-full shadow-[0_2px_4px_rgba(255,94,30,0.2)]"></div>
    )}
  </button>
);

const MilestonePoint: React.FC<{ label: string; completed?: boolean }> = ({ label, completed }) => (
  <div className="flex flex-col items-center relative">
    {/* Removido o SVG de check dentro da bolinha */}
    <div className={`w-4 h-4 rounded-full border-2 ${completed ? 'bg-white border-[#FFD100] flex items-center justify-center' : 'bg-white border-gray-200'} z-10`}>
    </div>
    <span className="absolute top-6 text-[#9E9E9E] text-[13px] font-bold whitespace-nowrap tracking-tight">{label}</span>
  </div>
);

export default CampaignsPage;
