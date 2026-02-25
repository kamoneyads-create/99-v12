
import React from 'react';

const Splash: React.FC = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#FFD100] z-[9999] overflow-hidden">
      
      {/* Padrão de fundo sutil de malha urbana */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="black" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Container Central do Logotipo */}
      <div className="relative flex flex-col items-center animate-splash-main">
        
        {/* Círculo Branco do Logo */}
        <div className="w-[140px] h-[140px] bg-white rounded-full flex items-center justify-center shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative overflow-hidden">
          
          {/* Texto 99 - Amarelo oficial da marca dentro do círculo branco */}
          <div className="relative z-10 flex items-center justify-center select-none">
            <span 
              className="text-[#FFD100] text-[84px] leading-none select-none"
              style={{ 
                fontFamily: '"Arial Black", "Inter", sans-serif',
                fontWeight: 900,
                letterSpacing: '-0.06em',
                transform: 'translateY(-2px)'
              }}
            >
              99
            </span>
          </div>
        </div>

        {/* Texto Inferior em Branco */}
        <div className="mt-8">
          <span 
            className="text-white text-[28px] font-[900] tracking-tighter antialiased drop-shadow-lg"
            style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
          >
            99 Motorista
          </span>
        </div>
      </div>

      <style>{`
        @keyframes splashMain {
          0% { 
            opacity: 0; 
            transform: scale(0.9) translateY(10px);
          }
          100% { 
            opacity: 1; 
            transform: scale(1) translateY(0);
          }
        }

        .animate-splash-main {
          animation: splashMain 0.7s cubic-bezier(0.17, 0.67, 0.83, 0.67) forwards;
        }

        body {
          background-color: #FFD100;
        }
      `}</style>
    </div>
  );
};

export default Splash;
