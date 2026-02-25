
import React from 'react';

interface Conta99PageProps {
  onClose: () => void;
  onOpenPixTransfer?: () => void;
}

const Conta99Page: React.FC<Conta99PageProps> = ({ onClose, onOpenPixTransfer }) => {
  return (
    <div className="h-full w-full bg-[#FFD100] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header - Escala Ultra Reduzida */}
      <header className="flex items-center justify-between px-4 py-2.5 bg-[#FFD100] shrink-0">
        <div className="flex items-center space-x-2.5">
          <button onClick={onClose} className="p-1 active:scale-90 transition-transform">
            <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-[17px] font-bold text-black tracking-tight">Conta99</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button className="active:scale-90 transition-transform">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.2">
              <rect x="5" y="3" width="14" height="18" rx="2" />
              <line x1="9" y1="8" x2="15" y2="8" />
              <line x1="9" y1="12" x2="15" y2="12" />
              <line x1="9" y1="16" x2="12" y2="16" />
            </svg>
          </button>
          <button className="active:scale-90 transition-transform">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.2">
              <path d="M12 2a10 10 0 0 1 10 10v2a5 5 0 0 1-10 0v-2a3 3 0 0 0-6 0v2a5 5 0 0 1-10 0v-2A10 10 0 0 1 12 2z" />
              <circle cx="12" cy="12" r="2" />
            </svg>
          </button>
          <button className="active:scale-90 transition-transform">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="black">
              <circle cx="5" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="19" cy="12" r="1.8" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content with Scroll */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 pt-0.5 pb-8 space-y-4">
          {/* Main Wallet Card - Mais Compacto */}
          <div className="bg-white rounded-[22px] shadow-md overflow-hidden flex flex-col border border-white/20 mx-1">
            <div className="p-5 pb-6 relative">
              <div className="flex items-center space-x-1.5 mb-1">
                <span className="text-gray-900 text-[13px] font-bold">Minha Carteira(R$)</span>
                <button className="p-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center">
                <span className="text-[32px] font-black text-black leading-none tracking-tighter">0,00</span>
                <svg className="w-4 h-4 text-black ml-1.5 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              
              {/* Floating Coin Decoration (Muito sutil) */}
              <div className="absolute right-[-2px] top-[18%] opacity-[0.04] pointer-events-none">
                 <svg width="80" height="80" viewBox="0 0 100 100" fill="currentColor" className="text-gray-400">
                   <circle cx="50" cy="50" r="45" />
                   <text x="50" y="65" textAnchor="middle" fontSize="40" fill="white" fontWeight="900">$</text>
                 </svg>
              </div>
            </div>

            {/* Dark Bottom Bar of Card */}
            <div className="bg-[#222630] flex items-center px-4 py-3">
              <div className="flex items-center space-x-2 border-r border-white/10 pr-2.5 flex-1">
                 <div className="w-4.5 h-4.5 bg-yellow-400 rounded-full flex items-center justify-center">
                   <span className="text-black font-black text-[9px]">+</span>
                 </div>
                 <span className="text-white text-[13px] font-bold truncate">Adicionar ca...</span>
              </div>
              <div className="flex items-center justify-between pl-2.5 flex-1">
                 <span className="text-white text-[13px] font-bold">Desconto <span className="text-yellow-400">0</span></span>
                 <svg className="w-3.5 h-3.5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                 </svg>
              </div>
            </div>
          </div>

          {/* Quick Actions Grid - Escala Pequena */}
          <div className="grid grid-cols-3 gap-1.5 px-0.5">
            <ActionItem 
              onClick={onOpenPixTransfer}
              label="Transferir com Pix" 
              icon={
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v8M8 12h8" />
                  </svg>
                </div>
              } 
            />
            <ActionItem 
              label="Escanear boleto" 
              icon={
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5">
                    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                  </svg>
                </div>
              } 
            />
            <ActionItem 
              label="Receber Pix" 
              icon={
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <rect x="7" y="7" width="3" height="3" />
                    <rect x="14" y="7" width="3" height="3" />
                    <rect x="7" y="14" width="3" height="3" />
                  </svg>
                </div>
              } 
            />
          </div>

          {/* White Bottom Section - Ajuste de Raio e Padding */}
          <div className="bg-white rounded-t-[30px] -mx-4 px-5 pt-7 pb-16 mt-2 space-y-5 flex-1 min-h-[350px]">
            <h3 className="text-[18px] font-black text-black ml-1">Serviços gerais</h3>
            
            {/* Services Grid */}
            <div className="grid grid-cols-3 gap-2.5">
               <ServiceCard 
                label="Pagar boleto" 
                badge="Até 12X"
                icon={
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg relative overflow-hidden">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00C853" strokeWidth="2">
                       <path d="M4 12V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8" />
                       <path d="M4 18v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                       <line x1="7" y1="12" x2="17" y2="12" />
                     </svg>
                     <div className="absolute top-0 right-0 left-0 h-0.5 bg-yellow-400"></div>
                  </div>
                }
               />
               <ServiceCard 
                label="Transferências" 
                icon={
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFA000" strokeWidth="2">
                       <circle cx="12" cy="12" r="10" />
                       <path d="M12 6v12M8 10l4-4 4 4" />
                     </svg>
                  </div>
                }
               />
               <ServiceCard 
                label="Recarregar celular" 
                icon={
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2979FF" strokeWidth="2">
                        <rect x="5" y="2" width="14" height="20" rx="2" />
                        <line x1="12" y1="18" x2="12" y2="18.01" />
                        <circle cx="16" cy="8" r="4" fill="#FFD100" stroke="none" />
                     </svg>
                  </div>
                }
               />
               <ServiceCard 
                label="Gift Card" 
                icon={
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00BFA5" strokeWidth="2">
                        <path d="M20 12V8H4v4M4 12v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M4 12h16" />
                        <path d="M12 8V4m-4 0h8" />
                     </svg>
                  </div>
                }
               />
            </div>

            {/* Transaction History Row - Ainda Mais Compacto */}
            <div className="bg-gray-50 rounded-[18px] p-3.5 flex items-center justify-between active:scale-[0.98] transition-transform mx-0.5">
               <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 bg-white rounded-md shadow-sm flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <line x1="8" y1="9" x2="16" y2="9" />
                      <line x1="8" y1="13" x2="16" y2="13" />
                      <line x1="8" y1="17" x2="12" y2="17" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[14px] font-black text-black">Histórico de transações</h4>
                    <p className="text-[#9E9E9E] text-[11px] font-bold leading-tight">Verifique transações e recibos</p>
                  </div>
               </div>
               <svg className="w-3.5 h-3.5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
               </svg>
            </div>

            {/* Terms of Use */}
            <div className="flex justify-center pb-6">
               <button className="text-[#9E9E9E] text-[11px] font-bold flex items-center">
                 Ver Termos de Uso <svg className="w-2 h-2 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionItem: React.FC<{ label: string; icon: React.ReactNode; onClick?: () => void }> = ({ label, icon, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center group active:scale-95 transition-transform">
    {icon}
    <span className="text-[11px] font-black text-black text-center leading-tight tracking-tight px-0.5">{label}</span>
  </button>
);

const ServiceCard: React.FC<{ label: string; icon: React.ReactNode; badge?: string }> = ({ label, icon, badge }) => (
  <button className="flex flex-col items-center space-y-2 active:scale-95 transition-transform w-full">
    <div className="relative">
      {icon}
      {badge && (
        <div className="absolute -top-1.5 -right-1.5 bg-[#00C853] text-white text-[7px] font-black px-1.2 py-0.3 rounded-md shadow-sm border border-white">
          {badge}
        </div>
      )}
    </div>
    <span className="text-[11px] font-black text-black text-center leading-tight tracking-tight px-0.5 max-w-[70px]">{label}</span>
  </button>
);

export default Conta99Page;
