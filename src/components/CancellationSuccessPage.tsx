
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Info } from 'lucide-react';

interface CancellationSuccessPageProps {
  onContinue: () => void;
  onDisconnect: () => void;
}

const CancellationSuccessPage: React.FC<CancellationSuccessPageProps> = ({ onContinue, onDisconnect }) => {
  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-[300] bg-white flex flex-col font-sans"
    >
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 pt-12">
          <h1 className="text-[26px] font-bold text-gray-900 leading-tight mb-4">
            Você cancelou a corrida
          </h1>
          <p className="text-gray-800 text-[15px] font-medium leading-relaxed mb-8">
            Você não foi ao local de embarque após aceitar a solicitação
          </p>

          <div className="bg-gray-50 h-2 -mx-6 mb-8"></div>

          <p className="text-gray-900 text-[15px] font-bold leading-tight mb-6">
            Se a TF de corridas ficar abaixo de 70%, seu acesso às solicitações será afetado.
          </p>

          {/* TF Card */}
          <div className="bg-[#FFF8F0] rounded-2xl p-6 relative overflow-hidden mb-8 border border-orange-50">
            <div className="relative z-10">
              <p className="text-[#FF8A00] text-sm font-bold italic mb-1">TF mínima</p>
              <p className="text-gray-900 text-[44px] font-black leading-none">70<span className="text-[24px]">%</span></p>
            </div>
            
            {/* Simple Illustration Placeholder */}
            <div className="absolute right-[-10px] bottom-2 w-48 h-24 pointer-events-none">
              <svg viewBox="0 0 200 100" className="w-full h-full">
                <rect x="40" y="40" width="120" height="40" rx="10" fill="#FFD100" />
                <rect x="60" y="20" width="80" height="30" rx="15" fill="#FFD100" opacity="0.8" />
                <circle cx="60" cy="80" r="12" fill="#333" />
                <circle cx="140" cy="80" r="12" fill="#333" />
                <rect x="160" y="30" width="4" height="40" fill="#333" opacity="0.2" />
                <circle cx="162" cy="30" r="8" fill="#FF5722" />
                <rect x="158" y="29" width="8" height="2" fill="white" />
              </svg>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-0">
            <button className="w-full flex items-center justify-between py-5 border-b border-gray-100 active:bg-gray-50 transition-colors">
              <span className="text-[16px] font-bold text-gray-800">Política de cancelamento</span>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </button>
            <button className="w-full flex items-center justify-between py-5 active:bg-gray-50 transition-colors">
              <span className="text-[16px] font-bold text-gray-800">Ajuda</span>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="p-4 pb-8 space-y-3">
        <button 
          onClick={onContinue}
          className="w-full bg-[#FFD100] text-[#1D2126] py-4 rounded-2xl font-bold text-[17px] active:scale-[0.98] transition-transform"
        >
          Continuar conectado
        </button>
        <button 
          onClick={onDisconnect}
          className="w-full bg-[#F2F3F5] text-gray-800 py-4 rounded-2xl font-bold text-[17px] active:scale-[0.98] transition-transform"
        >
          Desconectar
        </button>
      </div>
    </motion.div>
  );
};

export default CancellationSuccessPage;
