
import React, { useState, useEffect } from 'react';

interface ProgressiveLoadingProps {
  onComplete: () => void;
}

const ProgressiveLoading: React.FC<ProgressiveLoadingProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500; // 2.5 segundos para o carregamento
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 200); // Delay suave antes de trocar de tela
          return 100;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[9998] font-sans">
      <div className="flex flex-col items-center w-full max-w-[280px]">
        {/* Logo sutil ou Ícone de Carro animado */}
        <div className="mb-12 animate-pulse">
           <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" fill="#FFD100" />
           </svg>
        </div>

        {/* Barra de Progresso Progressiva */}
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mb-4 shadow-inner">
          <div 
            className="h-full bg-[#FFD100] transition-all duration-75 ease-linear rounded-full shadow-[0_0_8px_rgba(255,209,0,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Texto de Status sutil */}
        <p className="text-[#9E9E9E] text-xs font-bold tracking-widest uppercase opacity-70">
          Iniciando sistema...
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-pulse {
          animation: pulse 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ProgressiveLoading;
