
import React from 'react';
import { UserProfile } from '../App';

interface PublicProfileProps {
  profile: any; // Usando any para compatibilidade com as propriedades mapeadas no App.tsx
  onClose: () => void;
}

const PublicProfile: React.FC<PublicProfileProps> = ({ profile, onClose }) => {
  return (
    <div className="h-full w-full bg-[#F3F4F6] flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="flex items-center px-4 py-3 bg-white border-b border-gray-100 shrink-0">
        <button onClick={onClose} className="p-2 -ml-2 active:scale-90 transition-transform">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-black text-gray-900 ml-3">Perfil público</h1>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-white min-h-full overflow-hidden shadow-sm pb-10">
          {/* Grey label bar */}
          <div className="bg-[#F7F8FA] py-3 text-center sticky top-0 z-10">
            <p className="text-gray-900 font-bold text-base">Isto é o que os passageiros verão</p>
          </div>

          <div className="p-6 space-y-12">
            {/* Profile Header Card */}
            <div className="flex items-center space-x-5">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-50 shadow-sm bg-white">
                <img 
                  src={profile.photo} 
                  alt={profile.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <h2 className="text-3xl font-black text-gray-900 mb-0.5 leading-none">{profile.name}</h2>
                <p className="text-gray-700 font-medium text-sm leading-tight">
                  De <span className="font-bold">{profile.city}</span>
                </p>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-start justify-between px-1">
              <div className="flex flex-col items-center flex-1">
                <div className="flex items-center space-x-1 mb-1">
                  <span className="text-2xl font-black text-gray-900">5,00</span>
                  <svg className="w-5 h-5 text-gray-900 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.48-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span className="text-gray-400 font-bold text-base">Nota</span>
              </div>
              
              <div className="flex flex-col items-center flex-1 border-x border-gray-100">
                <span className="text-2xl font-black text-gray-900 mb-1">0</span>
                <span className="text-gray-400 font-bold text-base">Corridas</span>
              </div>

              <div className="flex flex-col items-center flex-1">
                <span className="text-2xl font-black text-gray-900 mb-1">0</span>
                <span className="text-gray-400 font-bold text-base">Anos</span>
              </div>
            </div>

            {/* Ratings Section */}
            <div className="space-y-4">
              <h3 className="text-xl font-black text-gray-900">Avaliações</h3>
              <div className="bg-[#F7F8FA] p-5 rounded-3xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <span className="text-lg font-black text-gray-900">5,00</span>
                    <svg className="w-4 h-4 text-gray-900 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.48-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  </div>
                  <span className="text-gray-400 text-xs font-bold">Últimas 100 corridas</span>
                </div>
                <div className="space-y-2">
                  <RatingRow stars={5} percentage={100} count={0} />
                  <RatingRow stars={4} percentage={0} count={0} />
                  <RatingRow stars={3} percentage={0} count={0} />
                  <RatingRow stars={2} percentage={0} count={0} />
                  <RatingRow stars={1} percentage={0} count={0} />
                </div>
              </div>
            </div>

            {/* Positive Reviews */}
            <div className="space-y-6">
              <h3 className="text-xl font-black text-gray-900">Avaliações positivas</h3>
              <div className="grid grid-cols-3 gap-3">
                <AchievementIcon 
                  count={0} 
                  label="Bom condutor" 
                  img="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  bgColor="bg-[#FBC02D]"
                />
                <AchievementIcon 
                  count={0} 
                  label="Sabe o caminho" 
                  img="https://cdn-icons-png.flaticon.com/512/854/854878.png"
                  bgColor="bg-[#FF9800]"
                />
                <AchievementIcon 
                  count={0} 
                  label="Veículo limpo" 
                  img="https://cdn-icons-png.flaticon.com/512/3067/3067443.png"
                  bgColor="bg-[#FFB74D]"
                />
              </div>
            </div>

            {/* Notas de agradecimento */}
            <div className="w-full mb-12 overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-black text-gray-900">Notas de agradecimento</h3>
              </div>
              <button className="flex items-center text-gray-400 font-bold text-xs mb-3 -mt-1">
                Ver tudo <span className="ml-1">›</span>
              </button>
              
              <div className="flex space-x-4 overflow-x-auto pb-2 no-scrollbar">
                <div className="w-full py-8 bg-[#F7F8FA] rounded-[24px] flex flex-col items-center justify-center border-2 border-dashed border-gray-200">
                   <p className="text-gray-400 font-bold text-sm">Nenhuma nota ainda</p>
                </div>
              </div>
            </div>

            {/* Como ter mais avaliações positivas? */}
            <div className="w-full mb-12 overflow-hidden">
              <h3 className="text-xl font-black text-gray-900 mb-5 leading-tight">Como ter mais avaliações positivas?</h3>
              <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
                <div className="min-w-[240px] bg-[#F7F8FA] p-5 rounded-[24px] h-28 flex flex-col justify-center">
                   <p className="text-gray-900 font-bold text-lg mb-0.5">Cuide do seu veículo</p>
                   <p className="text-gray-400 font-bold text-xs">Veículo limpo e manutenção em dia</p>
                </div>
                <div className="min-w-[240px] bg-[#F7F8FA] p-5 rounded-[24px] h-28 flex flex-col justify-center">
                   <p className="text-gray-900 font-bold text-lg mb-0.5">Finalize as corridas</p>
                   <p className="text-gray-400 font-bold text-xs">Encerre suas viagens no local</p>
                </div>
              </div>
            </div>

            {/* Conquistas */}
            <div className="space-y-6">
              <h3 className="text-xl font-black text-gray-900">Selos de conquistas</h3>
              <div className="flex space-x-4 overflow-x-auto pb-8 no-scrollbar">
                <AchievementSeal 
                  title="5 estrelas 0 vezes" 
                  subtitle="Preferido dos passageiros"
                  icon="👍"
                  isLocked
                />
                <AchievementSeal 
                  title="0 anos com a 99" 
                  subtitle="Iniciando a jornada"
                  icon="🏆"
                  isLocked
                />
                <AchievementSeal 
                  title="0 avaliações" 
                  subtitle="Expert em comentários"
                  icon="📱"
                  isLocked
                />
              </div>
            </div>

            {/* Verificações Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-black text-gray-900">Verificações</h3>
              <div className="flex flex-wrap gap-2.5">
                <VerificationChip label="Verificação de Antecedentes" />
                <VerificationChip label="CNH verificada" />
                <VerificationChip label="CRLV verificado" />
                <VerificationChip label="Foto com a CNH" />
                <VerificationChip label="Foto de perfil" />
                <VerificationChip label="Reconhecimento Facial" />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className="p-4 bg-white border-t border-gray-100 shrink-0">
        <button 
          onClick={onClose}
          className="w-full bg-[#FFD100] text-gray-900 font-black py-4 rounded-[16px] text-xl active:scale-[0.98] transition-transform shadow-sm"
        >
          Fechar
        </button>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

const VerificationChip: React.FC<{ label: string }> = ({ label }) => (
  <div className="bg-[#F7F8FA] px-4 py-2.5 rounded-full flex items-center space-x-2">
    <svg className="w-3.5 h-3.5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
    </svg>
    <span className="text-gray-900 font-bold text-base leading-none">{label}</span>
  </div>
);

const RatingRow: React.FC<{ stars: number; percentage: number; count: number }> = ({ stars, percentage, count }) => (
  <div className="flex items-center space-x-3">
    <span className="w-4 text-[10px] font-black text-gray-900">{stars} ★</span>
    <div className="flex-1 h-1.5 bg-white rounded-full overflow-hidden">
      <div 
        className="h-full bg-[#FFD100] rounded-full transition-all duration-500" 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
    <span className="w-4 text-[10px] font-bold text-gray-900 text-right">{count}</span>
  </div>
);

const AchievementIcon: React.FC<{ count: number; label: string; img: string; bgColor: string }> = ({ count, label, img, bgColor }) => (
  <div className="flex flex-col items-center">
    <div className="relative mb-2">
      <div className={`w-16 h-16 rounded-full ${bgColor} flex items-center justify-center p-3 shadow-sm overflow-hidden`}>
         <img src={img} alt={label} className="w-full h-full object-contain filter brightness-0 invert opacity-40" />
      </div>
      <div className="absolute -top-1 -right-1 bg-[#FF6D00] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full border border-white min-w-[20px] text-center">
        {count}
      </div>
    </div>
    <span className="text-[10px] font-black text-gray-900 text-center leading-tight uppercase tracking-tighter">{label}</span>
  </div>
);

const AchievementSeal: React.FC<{ title: string; subtitle: string; icon: string; isLocked?: boolean }> = ({ title, subtitle, icon, isLocked }) => (
  <div className={`flex flex-col items-center min-w-[130px] max-w-[130px] ${isLocked ? 'opacity-40 grayscale' : ''}`}>
    <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
      <div className="absolute w-16 h-16 bg-[#FFA000] transform rotate-45 rounded-xl shadow-md"></div>
      <div className="absolute inset-0 flex items-center justify-center text-4xl z-10">{icon}</div>
    </div>
    <p className="text-center text-xs font-black text-gray-900 mb-0.5 leading-tight px-1">{title}</p>
    <p className="text-center text-[10px] font-bold text-gray-400 leading-tight px-2">{subtitle}</p>
  </div>
);

export default PublicProfile;
