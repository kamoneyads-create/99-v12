
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { UserProfile, CategoryType, Vehicle } from '../App';

interface EditProfilePageProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onClose: () => void;
}

// Foto totalmente branca (Base64 de 1x1 pixel branco)
const WHITE_PLACEHOLDER = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

// Categorias originais completas para atuação do veículo
const ALL_CATEGORIES: CategoryType[] = [
  'POP', 'MOTO', 'PLUS', 'BLACK', 'BICICLETA', 'COMFORT', 'ENTREGA', 'COMPARTILHADO'
];

// Opções restritas apenas para a visualização na Rota 99
const ROTA_99_OPTIONS: { label: string; value: CategoryType }[] = [
  { label: 'CARRO', value: 'POP' },
  { label: 'MOTO', value: 'MOTO' },
  { label: 'BICICLETA', value: 'BICICLETA' }
];

const EditProfilePage: React.FC<EditProfilePageProps> = ({ profile, onSave, onClose }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [editingVehicleId, setEditingVehicleId] = useState<string>(profile.activeVehicleId);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const vehiclePhotoRef = useRef<HTMLInputElement>(null);

  const currentVehicle = formData.vehicles.find(v => v.id === editingVehicleId) || formData.vehicles[0];

  const updateVehicle = (updates: Partial<Vehicle>) => {
    setFormData(prev => ({
      ...prev,
      vehicles: prev.vehicles.map(v => v.id === editingVehicleId ? { ...v, ...updates } : v)
    }));
  };

  const addNewVehicle = () => {
    const newId = `v_${Date.now()}`;
    const newVehicle: Vehicle = {
      id: newId,
      plate: "NOVO000",
      description: "Novo Veículo",
      color: "PRATA",
      category: 'POP',
      photo: WHITE_PLACEHOLDER
    };
    setFormData(prev => ({
      ...prev,
      vehicles: [...prev.vehicles, newVehicle]
    }));
    setEditingVehicleId(newId);
  };

  const removeVehicle = (id: string) => {
    if (formData.vehicles.length <= 1) return;
    setFormData(prev => {
      const filtered = prev.vehicles.filter(v => v.id !== id);
      return {
        ...prev,
        vehicles: filtered,
        activeVehicleId: prev.activeVehicleId === id ? filtered[0].id : prev.activeVehicleId
      };
    });
    if (editingVehicleId === id) {
      setEditingVehicleId(formData.vehicles.find(v => v.id !== id)?.id || '');
    }
  };

  const handlePhotoClick = () => fileInputRef.current?.click();
  const handleVehiclePhotoClick = () => vehiclePhotoRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'photo' | 'vehiclePhoto') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (field === 'photo') {
          setFormData(prev => ({ ...prev, photo: reader.result as string }));
        } else {
          updateVehicle({ photo: reader.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="h-full w-full bg-[#F3F4F6] flex flex-col font-sans overflow-hidden overscroll-behavior-none"
    >
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white border-b border-gray-100 shrink-0 sticky top-0 z-30 w-full">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-2xl font-black text-gray-900 ml-4">Editar Perfil</h1>
      </header>

      <div className="flex-1 p-6 overflow-y-auto space-y-8 pb-32">
        
        {/* Perfil Humano */}
        <section className="space-y-4">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Motorista</label>
          <div className="flex items-center space-x-4">
             <div className="relative group w-24 h-24 shrink-0" onClick={handlePhotoClick}>
                <div className="w-full h-full rounded-2xl border-4 border-white shadow-md overflow-hidden bg-white cursor-pointer active:scale-95 transition-transform">
                  <img src={formData.photo} alt="Perfil" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    </svg>
                  </div>
                </div>
                <input type="file" ref={fileInputRef} onChange={(e) => handleFileChange(e, 'photo')} accept="image/*" className="hidden" />
             </div>
             <div className="flex-1 space-y-2">
                <InputField label="Nome Completo" name="name" value={formData.name} onChange={(e) => setFormData(p => ({...p, name: e.target.value}))} />
             </div>
          </div>
          <InputField label="Cidade" name="city" value={formData.city} onChange={(e) => setFormData(p => ({...p, city: e.target.value}))} />
        </section>

        {/* Categoria Rota 99 */}
        <section className="space-y-4">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Tipo de Veículo (Rota 99)</label>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500 font-bold mb-3">Escolha como você aparece na Rota 99</p>
            <div className="grid grid-cols-3 gap-2">
              {ROTA_99_OPTIONS.map((opt) => (
                <button
                  key={`rota-${opt.value}`}
                  onClick={() => setFormData(prev => ({ ...prev, rideType: opt.value }))}
                  className={`py-3 px-2 rounded-xl text-[11px] font-black transition-all border ${formData.rideType === opt.value ? 'bg-[#2D3A72] text-white border-[#2D3A72] shadow-md' : 'bg-gray-50 text-gray-400 border-transparent hover:border-gray-200'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Taxas de Desempenho */}
        <section className="space-y-4">
          <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Taxas de Desempenho</label>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-black text-gray-900">Aceitação: {formData.acceptanceRate}%</p>
              <p className="text-sm font-black text-gray-900">Finalização: {formData.completionRate}%</p>
            </div>
            <button 
              onClick={() => setFormData(prev => ({ ...prev, acceptanceRate: 100, completionRate: 100 }))}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-black text-[10px] uppercase active:scale-95 transition-transform"
            >
              Resetar Taxas
            </button>
          </div>
        </section>

        {/* Gerenciamento de Veículos */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
             <label className="text-xs font-[900] text-gray-400 uppercase tracking-widest">Meus Veículos</label>
             <button onClick={addNewVehicle} className="text-[#FF5E1E] font-black text-xs uppercase hover:underline">+ Adicionar</button>
          </div>
          
          <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
            {formData.vehicles.map((v) => (
              <button 
                key={v.id}
                onClick={() => setEditingVehicleId(v.id)}
                className={`min-w-[140px] p-4 rounded-2xl border-2 transition-all flex flex-col items-center text-center ${editingVehicleId === v.id ? 'border-[#FFD100] bg-white shadow-md' : 'border-transparent bg-gray-100 opacity-60'}`}
              >
                <img src={v.photo} className="w-16 h-12 object-contain mb-2" alt="V" />
                <span className="text-[10px] font-black text-gray-900 truncate w-full uppercase">{v.plate}</span>
                <span className="text-[8px] font-bold text-gray-400 uppercase">{v.category}</span>
              </button>
            ))}
          </div>

          {/* Dados do Veículo Selecionado para Edição */}
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 space-y-6 animate-in fade-in duration-300">
             <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6">
                <div className="w-full md:w-32 h-32 relative group order-1 md:order-2">
                   <div 
                    onClick={handleVehiclePhotoClick}
                    className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-[#FFD100] hover:bg-yellow-50/30 transition-all overflow-hidden relative group bg-white"
                   >
                     <img src={currentVehicle.photo} alt="Veículo" className="w-full h-full object-contain p-2" />
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">Trocar Foto</span>
                     </div>
                   </div>
                   <input type="file" ref={vehiclePhotoRef} onChange={(e) => handleFileChange(e, 'vehiclePhoto')} accept="image/*" className="hidden" />
                </div>

                <div className="space-y-4 flex-1 w-full order-2 md:order-1">
                   <InputField 
                    label="Placa" 
                    name="plate" 
                    value={currentVehicle.plate} 
                    onChange={(e) => updateVehicle({plate: e.target.value.toUpperCase()})} 
                   />
                   <InputField 
                    label="Modelo" 
                    name="description" 
                    value={currentVehicle.description} 
                    onChange={(e) => updateVehicle({description: e.target.value})} 
                   />
                   <InputField 
                    label="Cor" 
                    name="color" 
                    value={currentVehicle.color} 
                    onChange={(e) => updateVehicle({color: e.target.value.toUpperCase()})} 
                   />
                </div>
             </div>

             {/* Categorias - Voltado ao Original conforme solicitado */}
             <div className="space-y-3">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Categoria de Atuação</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {ALL_CATEGORIES.map((cat) => (
                      <button 
                        key={`veh-cat-${cat}`}
                        onClick={() => updateVehicle({category: cat})}
                        className={`py-3 px-1 rounded-xl text-[10px] font-black transition-all border ${currentVehicle.category === cat ? 'bg-[#FFD100] text-gray-900 border-[#FFD100] shadow-sm' : 'bg-gray-50 text-gray-400 border-transparent hover:border-gray-200'}`}
                      >
                        {cat}
                      </button>
                    ))}
                </div>
             </div>

             {formData.vehicles.length > 1 && (
                <button 
                  onClick={() => removeVehicle(currentVehicle.id)}
                  className="w-full py-4 text-red-500 font-black text-xs uppercase tracking-widest border border-red-50 hover:bg-red-50/30 rounded-xl transition-colors mt-4"
                >
                  Remover este veículo da lista
                </button>
             )}
          </div>
        </section>

      </div>

      {/* Botão Salvar Fixo */}
      <div className="p-6 bg-white border-t border-gray-100 absolute bottom-0 left-0 right-0 z-40">
        <button 
          onClick={() => onSave(formData)}
          disabled={!currentVehicle.plate.trim() || !currentVehicle.description.trim() || !currentVehicle.color.trim()}
          className="w-full bg-[#FFD100] disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none text-[#1D2126] font-[900] py-5 rounded-2xl text-[20px] active:scale-[0.98] transition-all shadow-xl shadow-yellow-200/50"
        >
          Salvar Alterações
        </button>
      </div>
    </motion.div>
  );
};

const InputField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ label, name, value, onChange }) => (
  <div className="flex flex-col space-y-1.5">
    <span className="text-[11px] font-[900] text-gray-500 uppercase ml-2 tracking-wider">{label}</span>
    <input 
      type="text" 
      name={name}
      value={value}
      onChange={onChange}
      className="w-full bg-white border border-gray-200 px-5 py-3.5 rounded-2xl text-base font-bold text-[#212121] focus:outline-none focus:ring-4 focus:ring-yellow-400/20 transition-all shadow-sm"
    />
  </div>
);

export default EditProfilePage;
