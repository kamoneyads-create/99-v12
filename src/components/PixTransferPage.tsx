
import React, { useState } from 'react';

interface PixTransferPageProps {
  onClose: () => void;
}

const PixTransferPage: React.FC<PixTransferPageProps> = ({ onClose }) => {
  const [tipoConta, setTipoConta] = useState<string>('corrente');

  return (
    <div className="h-full w-full bg-[#F5F5F5] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="flex items-center justify-center px-4 py-5 bg-[#F5F5F5] shrink-0 relative">
        <button onClick={onClose} className="absolute left-4 p-1 active:scale-90 transition-transform">
          <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-[19px] font-black text-black">Transferência Pix</h1>
      </header>

      {/* Form Card */}
      <div className="flex-1 overflow-y-auto px-4">
        <div className="bg-white rounded-[28px] p-7 shadow-sm space-y-7">
          
          {/* Nome completo */}
          <div className="space-y-1">
            <label className="text-[#9E9E9E] text-[13px] font-bold">Nome completo</label>
            <input 
              type="text" 
              placeholder=" "
              className="w-full border-b border-gray-100 py-1.5 focus:outline-none text-black font-black text-lg bg-white"
            />
          </div>

          {/* CPF/CNPJ */}
          <div className="space-y-1">
            <label className="text-[#9E9E9E] text-[13px] font-bold">CPF/CNPJ</label>
            <input 
              type="text" 
              className="w-full border-b border-gray-100 py-1.5 focus:outline-none text-black font-black text-lg bg-white"
            />
          </div>

          {/* Conta e Dígito */}
          <div className="flex items-end space-x-4">
            <div className="flex-[4] space-y-1">
              <label className="text-[#9E9E9E] text-[13px] font-bold">Número da conta</label>
              <input 
                type="text" 
                className="w-full border-b border-gray-100 py-1.5 focus:outline-none text-black font-black text-lg bg-white"
              />
            </div>
            <div className="flex items-center pb-2.5">
              <span className="text-black font-black text-xl">-</span>
            </div>
            <div className="flex-[2] space-y-1">
              <label className="text-[#9E9E9E] text-[13px] font-bold">Dígito</label>
              <input 
                type="text" 
                className="w-full border-b border-gray-100 py-1.5 focus:outline-none text-black font-black text-lg bg-white"
              />
            </div>
          </div>

          {/* Agência */}
          <div className="space-y-1">
            <label className="text-[#9E9E9E] text-[13px] font-bold">Número da agência</label>
            <input 
              type="text" 
              className="w-full border-b border-gray-100 py-1.5 focus:outline-none text-black font-black text-lg bg-white"
            />
          </div>

          {/* Instituição */}
          <div className="space-y-1 relative">
            <label className="text-[#9E9E9E] text-[13px] font-bold">Instituição</label>
            <div className="w-full border-b border-gray-100 py-3 flex justify-between items-center cursor-pointer bg-white">
              <span className="text-black font-black text-lg"></span>
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Tipo de conta */}
          <div className="space-y-4 pt-2">
            <h3 className="text-[#9E9E9E] text-[15px] font-bold">Tipo de conta</h3>
            <div className="space-y-5 pb-2">
              <RadioItem 
                label="Conta corrente" 
                selected={tipoConta === 'corrente'} 
                onClick={() => setTipoConta('corrente')} 
              />
              <RadioItem 
                label="Conta-poupança" 
                selected={tipoConta === 'poupanca'} 
                onClick={() => setTipoConta('poupanca')} 
              />
              <RadioItem 
                label="Conta de ganhos" 
                selected={tipoConta === 'ganhos'} 
                onClick={() => setTipoConta('ganhos')} 
              />
              <RadioItem 
                label="Instituição de pagamento" 
                selected={tipoConta === 'instituicao'} 
                onClick={() => setTipoConta('instituicao')} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className="px-5 py-6 bg-white shrink-0 mt-4 border-t border-gray-50">
        <button className="w-full bg-[#D1D1D1] py-4 rounded-xl text-white text-[20px] font-black active:scale-95 transition-transform shadow-sm">
          Continuar
        </button>
      </div>

      <style>{`
        input::placeholder {
          color: transparent;
        }
      `}</style>
    </div>
  );
};

const RadioItem: React.FC<{ label: string; selected: boolean; onClick: () => void }> = ({ label, selected, onClick }) => (
  <button onClick={onClick} className="flex items-center space-x-3.5 w-full text-left outline-none group">
    <div className={`w-[22px] h-[22px] rounded-full border-[2px] flex items-center justify-center transition-all ${selected ? 'border-black' : 'border-gray-200'}`}>
      {selected && <div className="w-[11px] h-[11px] rounded-full bg-black" />}
    </div>
    <span className="text-black text-[17px] font-black tracking-tight leading-none">{label}</span>
  </button>
);

export default PixTransferPage;
