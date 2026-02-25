
import React, { useState, useEffect } from 'react';

interface StatusTestPageProps {
  onClose: () => void;
}

interface TestItem {
  id: number;
  label: string;
  status: 'pending' | 'loading' | 'success';
}

const INITIAL_ITEMS: TestItem[] = [
  { id: 1, label: 'Status de internet', status: 'pending' },
  { id: 2, label: 'Localização', status: 'pending' },
  { id: 3, label: 'Status do perfil', status: 'pending' },
  { id: 4, label: 'Análise de documentos', status: 'pending' },
  { id: 5, label: 'Status da solicitação', status: 'pending' },
  { id: 6, label: 'Configurações da solicitação', status: 'pending' },
];

const StatusTestPage: React.FC<StatusTestPageProps> = ({ onClose }) => {
  const [items, setItems] = useState<TestItem[]>(INITIAL_ITEMS);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    let currentIdx = 0;
    
    const runTests = async () => {
      // Pequeno delay inicial
      await new Promise(r => setTimeout(r, 800));

      while (currentIdx < INITIAL_ITEMS.length) {
        const idx = currentIdx;
        
        // 1. Inicia o Círculo Giratório
        setItems(prev => prev.map((it, i) => 
          i === idx ? { ...it, status: 'loading' } : it
        ));

        // Tempo de verificação
        await new Promise(r => setTimeout(r, 1200));

        // 2. SUBSTITUIÇÃO FIXA: Coloca o CHECK
        setItems(prev => prev.map((it, i) => 
          i === idx ? { ...it, status: 'success' } : it
        ));

        currentIdx++;
        setCompletedCount(currentIdx);

        await new Promise(r => setTimeout(r, 400));
      }
    };

    runTests();
  }, []);

  // Cálculos do progresso circular
  const radius = 110; // Reduzido levemente para escala menor
  const circumference = 2 * Math.PI * radius;
  const progressPercent = (completedCount / INITIAL_ITEMS.length) * 100;
  const dashOffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="h-full w-full bg-[#F1F7FB] flex flex-col font-sans overflow-hidden animate-in fade-in duration-300">
      {/* Header com fonte reduzida */}
      <header className="flex items-center px-4 py-5 bg-transparent shrink-0 relative">
        <button onClick={onClose} className="p-2 -ml-1 active:scale-90 transition-transform z-10">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="absolute inset-0 flex items-center justify-center text-[19px] font-[800] text-gray-800 tracking-tight">
          Teste de status
        </h1>
      </header>

      {/* Círculo de Progresso Ajustado */}
      <div className="flex flex-col items-center pt-4 pb-8 shrink-0">
        <div className="relative w-[240px] h-[240px] flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-[15px] border-white shadow-[0_2px_8px_rgba(0,0,0,0.02)]"></div>
          
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle
              cx="120"
              cy="120"
              r={radius}
              stroke="#F2F5F8"
              strokeWidth="15"
              fill="transparent"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              stroke="#00BFA5"
              strokeWidth="15"
              fill="transparent"
              strokeDasharray={circumference}
              style={{ 
                strokeDashoffset: dashOffset,
                transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              strokeLinecap="round"
            />
          </svg>

          <div className="flex flex-col items-center z-10">
            <span className="text-[58px] font-[900] text-gray-800 leading-none tracking-tighter">
              {completedCount}/6
            </span>
            <span className="text-[20px] font-bold text-gray-800 mt-1">
              {completedCount === 6 ? 'Concluído' : 'Testando'}
            </span>
          </div>

          <div 
            className="absolute w-3.5 h-3.5 bg-white rounded-full z-20 shadow-sm transition-all duration-800"
            style={{
                transform: `rotate(${progressPercent * 3.6}deg) translateY(-${radius}px)`,
                visibility: completedCount > 0 ? 'visible' : 'hidden'
            }}
          />
        </div>
      </div>

      {/* Lista de Itens com fonte e escala reduzidas (text-[17px]) */}
      <div className="flex-1 px-10 space-y-7 overflow-y-auto pb-10">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            <span className={`text-[17px] font-bold tracking-tight transition-opacity duration-500 
              ${item.status === 'pending' ? 'text-[#AAB3BB]' : 'text-gray-800'}`}>
              {item.label}
            </span>
            
            <div className="shrink-0 ml-4 flex items-center justify-center w-8 h-8">
              {item.status === 'success' ? (
                <div className="w-7 h-7 rounded-full bg-[#00BFA5] flex items-center justify-center animate-in zoom-in duration-300">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ) : item.status === 'loading' ? (
                <svg className="w-7 h-7 text-gray-800 animate-spin-smooth" viewBox="0 0 24 24" fill="none">
                  <path 
                    d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg className="w-7 h-7 text-[#AAB3BB] opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5V12L14.5 14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes spinSmooth {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-smooth {
          animation: spinSmooth 1s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default StatusTestPage;
