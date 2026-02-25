
import React, { useState } from 'react';

interface FacialRecognitionPageProps {
  onClose: () => void;
  onVerify: () => void;
}

const FacialRecognitionPage: React.FC<FacialRecognitionPageProps> = ({ onClose, onVerify }) => {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="h-full w-full bg-white flex flex-col font-sans overflow-hidden animate-in fade-in duration-500">
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white shrink-0">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform">
          <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-gray-900 mr-8">Reconhecimento facial</h1>
      </header>

      {/* Main Content Area - Illustration Center */}
      <div className="flex-1 overflow-y-auto px-8 text-center flex flex-col items-center justify-center">
        
        {/* Nova Ilustração Fiel à Imagem Solicitada */}
        <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            {/* Hand - Fingers on the left */}
            <path d="M110,140 Q100,140 100,155 L100,175 Q100,185 110,185 L120,185 L120,140 Z" fill="#FFCBA4" />
            <path d="M100,195 Q90,195 90,210 L90,230 Q90,240 100,240 L120,240 L120,195 Z" fill="#FFCBA4" />
            <path d="M105,250 Q95,250 95,265 L95,285 Q95,295 105,295 L120,295 L120,250 Z" fill="#FFCBA4" />
            <path d="M115,305 Q105,305 105,320 L105,340 Q105,350 115,350 L145,350 Q160,350 160,320 L120,305 Z" fill="#FFCBA4" />
            
            {/* Phone Body */}
            <rect x="120" y="80" width="110" height="230" rx="20" fill="#3D4450" />
            {/* Phone Screen */}
            <rect x="120" y="105" width="110" height="180" fill="white" />
            {/* Phone Speaker/Camera */}
            <circle cx="155" cy="92" r="3" fill="white" />
            <rect x="165" y="90" width="30" height="4" rx="2" fill="#252A34" />
            
            {/* Hand - Palm and Thumb on the right */}
            <path d="M230,170 Q250,170 250,210 L250,250 Q250,320 170,360 L230,360 L230,170 Z" fill="#FFCBA4" />
            <path d="M225,350 Q235,420 330,440 L220,440 Q180,420 180,350 Z" fill="#FFCBA4" opacity="0.6" />

            {/* Scanning Target Box inside screen */}
            <path d="M138,155 L150,155 M138,155 L138,167" stroke="#6C757D" strokeWidth="4" strokeLinecap="round" />
            <path d="M212,155 L200,155 M212,155 L212,167" stroke="#6C757D" strokeWidth="4" strokeLinecap="round" />
            <path d="M138,235 L150,235 M138,235 L138,223" stroke="#6C757D" strokeWidth="4" strokeLinecap="round" />
            <path d="M212,235 L200,235 M212,235 L212,223" stroke="#6C757D" strokeWidth="4" strokeLinecap="round" />

            {/* Face Icon - Right Half (Face) */}
            <path d="M175,170 A25,25 0 1,1 175,220 L175,170" fill="#FFB74D" transform="translate(10, 0)" />
            <circle cx="192" cy="188" r="3" fill="white" />
            <path d="M200,195 Q205,195 205,200 Q205,205 200,205" fill="#FFB74D" stroke="#FFB74D" strokeWidth="1" />
            
            {/* Face Icon - Left Half (Nodes/Tech) */}
            <g transform="translate(-10, 0)">
              <circle cx="160" cy="180" r="3" fill="#2196F3" />
              <circle cx="175" cy="185" r="3" fill="#2196F3" />
              <circle cx="165" cy="200" r="3" fill="#2196F3" />
              <circle cx="180" cy="210" r="3" fill="#2196F3" />
              <circle cx="160" cy="215" r="3" fill="#2196F3" />
              
              <line x1="160" y1="180" x2="175" y2="185" stroke="#2196F3" strokeWidth="2" />
              <line x1="160" y1="180" x2="165" y2="200" stroke="#2196F3" strokeWidth="2" />
              <line x1="175" y1="185" x2="165" y2="200" stroke="#2196F3" strokeWidth="2" />
              <line x1="165" y1="200" x2="180" y2="210" stroke="#2196F3" strokeWidth="2" />
              <line x1="165" y1="200" x2="160" y2="215" stroke="#2196F3" strokeWidth="2" />
              <line x1="180" y1="210" x2="160" y2="215" stroke="#2196F3" strokeWidth="2" />
            </g>
          </svg>
        </div>

        <div className="flex flex-col items-center py-2 max-w-sm">
          <h2 className="text-[20px] font-[900] text-gray-900 leading-tight mb-4 px-2">
            Toque em Verificar Agora para iniciar o Processo de Reconhecimento Facial.
          </h2>

          <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6 px-4">
            Ao prosseguir, você declara a ciência sobre nossa Política de Privacidade. Você pode acessá-la em nosso site ou no aplicativo.
          </p>
        </div>
      </div>

      {/* Bottom Action Area */}
      <div className="px-6 pb-10 pt-4 space-y-4 bg-white shrink-0 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.03)]">
        <button 
          onClick={() => setAgreed(!agreed)}
          className="flex items-center space-x-3 text-left w-full group outline-none"
        >
          <div className={`w-6 h-6 rounded-full border-[3px] flex items-center justify-center transition-colors shrink-0 ${agreed ? 'border-[#FF5E1E] bg-white' : 'border-gray-200 bg-white'}`}>
             {agreed && <div className="w-2.5 h-2.5 rounded-full bg-[#FF5E1E]" />}
          </div>
          <p className="text-gray-500 text-[11px] font-bold flex-1 leading-tight">
            Ao tocar no botão, você concorda com nossos <span className="text-[#FF5E1E]">Política de Reconhecimento Facial do Motorista</span>
          </p>
        </button>

        <button 
          onClick={onVerify}
          disabled={!agreed}
          className={`w-full py-4 rounded-2xl text-xl font-black transition-all duration-300 shadow-lg active:scale-[0.98] ${agreed ? 'bg-[#FF5E1E] text-white shadow-[#FF5E1E]/30' : 'bg-gray-300 text-white cursor-not-allowed'}`}
        >
          Verificar Agora
        </button>
      </div>

      <style>{`
        .overflow-y-auto::-webkit-scrollbar {
          width: 0px;
          background: transparent;
        }
        .overflow-y-auto {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
    </div>
  );
};

export default FacialRecognitionPage;
