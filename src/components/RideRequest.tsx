
import React, { useState, useEffect } from 'react';

export interface RideData {
  price: string;
  kmPrice: string;
  pickupTime: string;
  pickupDist: string;
  pickupAddress: string;
  destTime: string;
  destDist: string;
  destAddress: string;
  multiplier: string;
  bonus: string;
  categoryName: string;
}

interface RideRequestProps {
  data: RideData;
  onAccept: () => void;
  onReject: () => void;
}

const RideRequest: React.FC<RideRequestProps> = ({ data, onAccept, onReject }) => {
  const [progress, setProgress] = useState(100);
  const DURATION = 15000; // 15 segundos para aceitar ou recusar

  useEffect(() => {
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.max(0, 100 - (elapsed / DURATION) * 100);
      setProgress(currentProgress);

      if (currentProgress <= 0) {
        clearInterval(timer);
        onReject(); // Recusa automática ao fim do tempo
      }
    }, 50);

    return () => clearInterval(timer);
  }, [onReject]);

  return (
    <div className="absolute inset-x-3 bottom-24 z-[100] animate-in slide-in-from-bottom duration-500">
      {/* Janela mais retangular (rounded-xl em vez de rounded-[24px]) */}
      <div className="bg-[#1C1F22] rounded-xl overflow-hidden shadow-2xl flex flex-col border border-white/10">
        
        <div className="pt-3 pb-3 px-4 flex flex-col items-center bg-[#2A2F33]">
          <div className="bg-[#2E4C41] px-2.5 py-1 rounded-md mb-2">
            {/* Fonte aumentada de 10px para 12px */}
            <span className="text-[#00E676] text-[12px] font-bold uppercase tracking-wider">{data.categoryName}</span>
          </div>
          {/* Preço aumentado de 28px para 36px */}
          <h2 className="text-white text-[36px] font-black leading-tight tracking-tight">{data.price}</h2>
          {/* Subtexto aumentado de xs para sm */}
          <span className="text-[#AAB3BB] text-sm font-bold">{data.kmPrice}/km</span>
          <div className="flex space-x-2 mt-3">
            {/* Badges com fontes ligeiramente maiores */}
            <span className="bg-[#3D3728] px-3 py-1 rounded-full text-[#FFD600] text-[11px] font-black border border-[#634E25] uppercase">Preço {data.multiplier}</span>
            <span className="bg-[#3D3728] px-3 py-1 rounded-full text-[#FFD600] text-[11px] font-black border border-[#634E25] uppercase">{data.bonus}</span>
          </div>
        </div>

        {/* Barra de Progresso Regressiva (Linha Verde deslizante) */}
        <div className="h-[4px] w-full bg-[#373F44] relative overflow-hidden">
          <div 
            className="h-full bg-[#00BFA5] transition-all duration-75 ease-linear shadow-[0_0_8px_rgba(0,191,165,0.4)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="p-5 space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-5 h-5 bg-[#00BFA5] rounded-full mt-1 shrink-0 shadow-[0_0_10px_rgba(0,191,165,0.4)]"></div>
            <div className="flex-1">
              {/* Título do endereço aumentado para text-lg */}
              <span className="text-white text-lg font-black block leading-none mb-1">{data.pickupTime} ({data.pickupDist})</span>
              {/* Endereço aumentado para text-sm */}
              <p className="text-[#AAB3BB] text-sm font-bold leading-snug">{data.pickupAddress}</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-5 h-5 bg-[#FF5722] rounded-full mt-1 shrink-0 shadow-[0_0_10px_rgba(255,87,34,0.4)]"></div>
            <div className="flex-1">
              {/* Título do destino aumentado para text-lg */}
              <span className="text-white text-lg font-black block leading-none mb-1">{data.destTime} ({data.destDist})</span>
              {/* Endereço aumentado para text-sm */}
              <p className="text-[#AAB3BB] text-sm font-bold leading-snug">{data.destAddress}</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#1C1F22] flex space-x-3 border-t border-white/5">
            {/* Botões com fonte text-lg */}
            <button 
              onClick={onReject} 
              className="flex-1 py-4 rounded-xl bg-[#373F44] text-white text-lg font-bold active:scale-95 transition-transform"
            >
              Recusar
            </button>
            <button 
              onClick={onAccept} 
              className="flex-[2] py-4 rounded-xl bg-[#00BFA5] text-white text-xl font-black uppercase shadow-lg active:scale-95 transition-transform"
            >
              Aceitar
            </button>
        </div>
      </div>
    </div>
  );
};

export default RideRequest;
