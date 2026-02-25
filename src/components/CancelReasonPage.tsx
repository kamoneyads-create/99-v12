
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CancelReasonPageProps {
  onClose: () => void;
  onConfirmCancel: (reason: string) => void;
}

const CANCEL_REASONS = [
  "Embarque longe",
  "Endereço errado",
  "Passageiro chamou para um terceiro",
  "Passageiro pediu para cancelar",
  "Estava numa corrida",
  "Poucos assentos",
  "Muita bagagem",
  "Menor de idade",
  "Área de risco",
  "Local de embarque errado",
  "Outro"
];

const CancelReasonPage: React.FC<CancelReasonPageProps> = ({ onClose, onConfirmCancel }) => {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-[210] bg-white flex flex-col font-sans"
    >
      {/* Header */}
      <div className="px-3 py-3 flex items-center border-b border-gray-100">
        <button onClick={onClose} className="p-1 active:scale-90 transition-transform">
          <ChevronLeft className="w-7 h-7 text-gray-700" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-5">
          <h1 className="text-[22px] font-bold text-gray-900 leading-tight mb-6">
            Por favor, nos conte o motivo do cancelamento
          </h1>

          <div className="space-y-0">
            {CANCEL_REASONS.map((reason, index) => (
              <button
                key={index}
                onClick={() => setSelectedReason(reason)}
                className="w-full text-left py-4 border-b border-gray-50 active:bg-gray-50 transition-colors"
              >
                <span className="text-[17px] font-medium text-gray-800">{reason}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Confirmation Bottom Sheet */}
      <AnimatePresence>
        {selectedReason && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReason(null)}
              className="absolute inset-0 z-[220] bg-black/40 backdrop-blur-[2px]"
            />
            
            {/* Sheet */}
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-[230] bg-white rounded-t-[28px] p-6 pb-10 shadow-[0_-10px_40px_rgba(0,0,0,0.2)]"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8"></div>
              
              <h2 className="text-[24px] font-bold text-gray-900 leading-tight mb-8">
                Deseja mesmo cancelar esta corrida?
              </h2>

              <button className="flex items-center text-gray-500 font-medium mb-10 active:opacity-70 transition-opacity">
                Política de cancelamento <ChevronRight className="w-5 h-5 ml-1" />
              </button>

              <div className="flex space-x-3">
                <button 
                  onClick={() => setSelectedReason(null)}
                  className="flex-1 bg-[#F2F3F5] text-gray-900 py-4 rounded-2xl font-bold text-[17px] active:scale-95 transition-transform"
                >
                  Não cancelar
                </button>
                <button 
                  onClick={() => onConfirmCancel(selectedReason)}
                  className="flex-1 bg-[#FFD100] text-[#1D2126] py-4 rounded-2xl font-bold text-[17px] shadow-lg shadow-yellow-100 active:scale-95 transition-transform"
                >
                  Cancelar
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CancelReasonPage;
