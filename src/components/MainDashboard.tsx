
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import Sidebar from './Sidebar';
import SurgeZones from './SurgeZones';
import { UserProfile, CategoryType } from '../App';
import RideRequest, { RideData } from './RideRequest';

interface MainDashboardProps {
  profile: UserProfile;
  isSearching?: boolean;
  onOpenProfile: () => void;
  onOpenVehicle: () => void;
  onOpenEdit: () => void;
  onConnect: () => void;
  onOpenPreferences?: () => void;
  onOpenCampaigns?: () => void;
  onOpenSaque?: () => void;
  onAcceptRide?: (ride: RideData) => void;
  onRejectRide?: () => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
}

const CITY_COORDINATES: Record<string, string> = {
  "Rio de Janeiro | Brazil": "-22.9068,-43.1729",
  "São Paulo | Brazil": "-23.5505,-46.6333",
  "Belo Horizonte | Brazil": "-19.9167,-43.9345",
  "Curitiba | Brazil": "-25.4284,-49.2733",
  "Brasília | Brazil": "-15.7942,-47.8822",
  "Fortaleza | Brazil": "-3.7172,-38.5433",
  "Salvador | Brazil": "-12.9714,-38.5014",
  "Manaus | Brazil": "-3.1190,-60.0217",
  "Recife | Brazil": "-8.0578,-34.8829",
  "Porto Alegre | Brazil": "-30.0346,-51.2177",
  "Belém | Brazil": "-1.4550,-48.4902",
  "Goiânia | Brazil": "-16.6869,-49.2648",
  "São Luís | Brazil": "-2.5307,-44.3068",
  "Maceió | Brazil": "-9.6658,-35.7353",
  "Natal | Brazil": "-5.7945,-35.2110",
  "Teresina | Brazil": "-5.0920,-42.8038",
  "João Pessoa | Brazil": "-7.1195,-34.8450",
  "Aracaju | Brazil": "-10.9472,-37.0731",
  "Cuiabá | Brazil": "-15.6014,-56.0979",
  "Porto Velho | Brazil": "-8.7612,-63.9039",
  "Macapá | Brazil": "0.0340,-51.0662",
  "Florianópolis | Brazil": "-27.5954,-48.5480",
  "Rio Branco | Brazil": "-9.9754,-67.8106",
  "Vitória | Brazil": "-20.3155,-40.3128",
  "Boa Vista | Brazil": "2.8235,-60.6758",
  "Palmas | Brazil": "-10.1844,-48.3336",
  "Campo Grande | Brazil": "-20.4697,-54.6201"
};

const CITY_ADDRESS_DATABASE: Record<string, string[]> = {
  "São Paulo": [
    "Av. Paulista, 1000 - Bela Vista, São Paulo",
    "Rua Augusta, 1500 - Consolação, São Paulo",
    "Rua Oscar Freire, 500 - Jardins, São Paulo",
    "Av. Brigadeiro Faria Lima, 2000 - Itaim Bibi, São Paulo",
    "Rua da Consolação, 2500 - Cerqueira César, São Paulo",
    "Av. Ipiranga, 200 - Centro, São Paulo",
    "Av. Rebouças, 3000 - Pinheiros, São Paulo",
    "Rua Domingos de Morais, 1800 - Vila Mariana, São Paulo"
  ],
  "Rio de Janeiro": [
    "Av. Atlântica, 1500 - Copacabana, Rio de Janeiro",
    "Rua Visconde de Pirajá, 300 - Ipanema, Rio de Janeiro",
    "Av. Vieira Souto, 100 - Ipanema, Rio de Janeiro",
    "Rua Jardim Botânico, 600 - Jardim Botânico, Rio de Janeiro",
    "Av. Rio Branco, 10 - Centro, Rio de Janeiro",
    "Av. das Américas, 5000 - Barra da Tijuca, Rio de Janeiro"
  ],
  "Belo Horizonte": [
    "Av. Afonso Pena, 1500 - Centro, Belo Horizonte",
    "Rua da Bahia, 1200 - Lourdes, Belo Horizonte",
    "Av. do Contorno, 6000 - Savassi, Belo Horizonte",
    "Av. Amazonas, 300 - Centro, Belo Horizonte",
    "Praça da Liberdade, 10 - Savassi, Belo Horizonte"
  ],
  "Fortaleza": [
    "Av. Beira Mar, 2500 - Meireles, Fortaleza",
    "Rua Monsenhor Tabosa, 1000 - Centro, Fortaleza",
    "Av. Washington Soares, 3000 - Edson Queiroz, Fortaleza",
    "Av. Dom Luís, 500 - Aldeota, Fortaleza",
    "Av. Santos Dumont, 1500 - Papicu, Fortaleza"
  ],
  "Salvador": [
    "Av. Sete de Setembro, 1200 - Barra, Salvador",
    "Rua Chile, 50 - Pelourinho, Salvador",
    "Av. Tancredo Neves, 1000 - Caminho das Árvores, Salvador",
    "Rua Carlos Gomes, 300 - Centro, Salvador",
    "Av. Oceânica, 2000 - Ondina, Salvador"
  ],
  "Manaus": [
    "Av. Eduardo Ribeiro, 500 - Centro, Manaus",
    "Rua Maceió, 1000 - Adrianópolis, Manaus",
    "Av. Djalma Batista, 2000 - Parque 10, Manaus",
    "Av. Constantino Nery, 1500 - Chapada, Manaus",
    "Av. Torquato Tapajós, 3000 - Flores, Manaus"
  ],
  "Recife": [
    "Av. Boa Viagem, 1500 - Boa Viagem, Recife",
    "Rua do Bom Jesus, 100 - Bairro do Recife, Recife",
    "Av. Agamenon Magalhães, 2000 - Santo Amaro, Recife",
    "Rua da Aurora, 500 - Santo Amaro, Recife",
    "Av. Conselheiro Aguiar, 3000 - Boa Viagem, Recife"
  ],
  "Porto Alegre": [
    "Av. Ipiranga, 2000 - Menino Deus, Porto Alegre",
    "Rua dos Andradas, 1000 - Centro Histórico, Porto Alegre",
    "Av. Nilo Peçanha, 1500 - Três Figueiras, Porto Alegre",
    "Av. Goethe, 200 - Rio Branco, Porto Alegre",
    "Av. Protásio Alves, 3000 - Petrópolis, Porto Alegre"
  ],
  "Brasília": [
    "Setor Comercial Sul, Quadra 4 - Asa Sul, Brasília",
    "Setor de Hotéis e Diversões Norte - Asa Norte, Brasília",
    "CLS 405 Bloco C - Asa Sul, Brasília",
    "Esplanada dos Ministérios - Zona Central, Brasília",
    "SCLN 202 Bloco B - Asa Norte, Brasília"
  ]
};

const GENERIC_STREETS = [
  "Av. Central", "Rua da Matriz", "Av. Getúlio Vargas", "Rua XV de Novembro", 
  "Praça da Independência", "Av. Brasil", "Rua Sete de Setembro", "Av. das Flores",
  "Rua Bahia", "Av. das Nações", "Rua Santa Catarina", "Av. Rio Branco"
];

const CATEGORY_NAMES: Record<CategoryType, string> = {
  'POP': 'Pop',
  'MOTO': 'Moto',
  'PLUS': 'Plus',
  'BLACK': 'Black',
  'BICICLETA': 'Bicicleta',
  'COMFORT': 'Comfort',
  'ENTREGA': 'Entrega',
  'COMPARTILHADO': 'Compartilhado'
};

const MainDashboard: React.FC<MainDashboardProps> = ({ 
  profile, 
  isSearching: externalSearching, 
  onOpenProfile, 
  onOpenVehicle, 
  onOpenEdit, 
  onConnect,
  onOpenPreferences,
  onOpenCampaigns,
  onOpenSaque,
  onAcceptRide,
  onRejectRide,
  isSidebarOpen,
  setIsSidebarOpen
}) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [showRideRequest, setShowRideRequest] = useState(false);
  const [currentRideData, setCurrentRideData] = useState<RideData | null>(null);
  const [showPromoBanner, setShowPromoBanner] = useState(false);
  const [mapResetKey, setMapResetKey] = useState(0);
  
  const [usedAddressHistory, setUsedAddressHistory] = useState<string[]>([]);
  
  const searchingRef = useRef(externalSearching);
  useEffect(() => {
    searchingRef.current = externalSearching;
    if (!externalSearching) {
      setUsedAddressHistory([]);
    }
  }, [externalSearching]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPromoBanner(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const googleMapsUrl = useMemo(() => {
    const cityQuery = profile.city.includes('|') ? profile.city.split('|')[0].trim() : profile.city;
    const coords = CITY_COORDINATES[profile.city];
    const baseUrl = coords 
      ? `https://maps.google.com/maps?ll=${coords}&t=m&z=15&ie=UTF8&iwloc=near&output=embed&h=pt`
      : `https://maps.google.com/maps?q=${encodeURIComponent(cityQuery + ', Brazil')}&t=m&z=14&ie=UTF8&iwloc=near&output=embed&h=pt`;
    
    return `${baseUrl}&reset=${mapResetKey}`;
  }, [profile.city, mapResetKey]);

  const generateRandomRide = useCallback(() => {
    const basePrice = Math.random() * 15 + 12;
    const distKm = (Math.random() * 6 + 2).toFixed(1);
    
    const cityClean = profile.city.split('|')[0].trim();
    
    let allCityAddresses = CITY_ADDRESS_DATABASE[cityClean];
    
    if (!allCityAddresses) {
      allCityAddresses = GENERIC_STREETS.map(street => 
        `${street}, ${Math.floor(Math.random() * 2000 + 1)} - Centro, ${cityClean}`
      );
    }

    let availableAddresses = allCityAddresses.filter(addr => !usedAddressHistory.includes(addr));

    if (availableAddresses.length < 2) {
      availableAddresses = [...allCityAddresses];
      setUsedAddressHistory([]);
    }

    const getUniqueAddress = (currentAvailable: string[]) => {
      const idx = Math.floor(Math.random() * currentAvailable.length);
      const selected = currentAvailable[idx];
      return { selected, remaining: currentAvailable.filter((_, i) => i !== idx) };
    };

    const { selected: pickup, remaining: afterPickup } = getUniqueAddress(availableAddresses);
    const { selected: dest } = getUniqueAddress(afterPickup);

    setUsedAddressHistory(prev => [...prev, pickup, dest]);

    const ride: RideData = {
      price: `R$ ${basePrice.toFixed(2).replace('.', ',')}`,
      kmPrice: `R$ ${(basePrice / parseFloat(distKm)).toFixed(2).replace('.', ',')}`,
      pickupTime: `${Math.floor(Math.random() * 5 + 2)}min`,
      pickupDist: `${Math.floor(Math.random() * 800 + 200)}m`,
      pickupAddress: pickup,
      destTime: `${Math.floor(Math.random() * 15 + 8)}min`,
      destDist: `${distKm}km`,
      destAddress: dest,
      multiplier: `x${(Math.random() * 0.4 + 1.2).toFixed(1)}`,
      bonus: `R$ ${(Math.random() * 5 + 2).toFixed(2).replace('.', ',')}`,
      categoryName: CATEGORY_NAMES[profile.category]
    };
    setCurrentRideData(ride);
  }, [profile.category, profile.city, usedAddressHistory]);

  useEffect(() => {
    if (externalSearching && !showRideRequest) {
      const timer = setTimeout(() => {
        if (searchingRef.current) {
          generateRandomRide();
          setShowRideRequest(true);
        }
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [externalSearching, showRideRequest, generateRandomRide]);

  const handleConnectClick = () => {
    if (!externalSearching && !isConnecting) {
      setIsConnecting(true);
      setTimeout(() => {
        setIsConnecting(false);
        onConnect();
      }, 5000);
    }
  };

  const handleRecenterMap = () => {
    setMapResetKey(prev => prev + 1);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  const topBarVariants: Variants = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  const rightButtonsVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const rightButtonItemVariants: Variants = {
    hidden: { x: 20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative h-full w-full bg-[#f3f4f6] overflow-hidden font-sans"
    >
      <Sidebar 
        profile={profile}
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onProfileClick={() => { onOpenProfile(); }}
        onVehicleClick={() => { onOpenVehicle(); }}
        onEditClick={() => { onOpenEdit(); }}
        onCampaignsClick={() => { onOpenCampaigns?.(); }}
        onSaqueClick={() => { onOpenSaque?.(); }}
        onPreferencesClick={() => { onOpenPreferences?.(); }}
      />

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 5 }}
        className="absolute inset-0 z-0 bg-[#e5e7eb]"
      >
        <div className="absolute top-[-150px] left-[-20%] w-[140%] h-[calc(100%+300px)]">
          <iframe
            key={mapResetKey}
            title="Map"
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0, pointerEvents: 'auto', filter: 'grayscale(0.1) contrast(1.1)' }}
            src={googleMapsUrl}
            allowFullScreen
          ></iframe>
          <SurgeZones />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[5] pointer-events-none">
          <div className="relative">
            {/* Radar Effect */}
            <div className="absolute inset-0 rounded-full bg-[#3B82F6] animate-radar-short"></div>
            <div className="w-[42px] h-[42px] bg-white rounded-full border-[3px] border-[#3B82F6] flex items-center justify-center shadow-[0_4px_15px_rgba(59,130,246,0.5)] relative z-10">
              <svg className="w-[24px] h-[24px] text-[#3B82F6]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        variants={topBarVariants}
        className="absolute top-0 left-0 right-0 p-4 z-10 flex items-start justify-between bg-gradient-to-b from-black/20 to-transparent"
      >
        <button onClick={() => setIsSidebarOpen(true)} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform">
          <svg className="w-6 h-6 text-[#212121]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="bg-[#1D2126] text-white px-8 py-3 rounded-full shadow-2xl flex items-center justify-center border border-white/10">
          <span className="text-[22px] font-[900] tracking-tight">R$ 0,00</span>
        </div>
        <div className="w-12"></div>
      </motion.div>

      <motion.div 
        variants={rightButtonsVariants}
        className="absolute right-4 bottom-[170px] z-10 flex flex-col space-y-[10px]"
      >
        <motion.button 
          variants={rightButtonItemVariants}
          onClick={handleRecenterMap}
          className="w-[52px] h-[52px] bg-white rounded-[18px] shadow-lg flex items-center justify-center text-[#212121] active:scale-95 transition-transform border border-gray-100/50"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="7.5" stroke="#212121" strokeWidth="2.8"/>
            <circle cx="12" cy="12" r="2.2" fill="#212121"/>
            <rect x="10.8" y="0" width="2.4" height="4.5" rx="1" fill="#212121"/>
            <rect x="10.8" y="19.5" width="2.4" height="4.5" rx="1" fill="#212121"/>
            <rect x="0" y="10.8" width="4.5" height="2.4" rx="1" fill="#212121"/>
            <rect x="19.5" y="10.8" width="4.5" height="2.4" rx="1" fill="#212121"/>
          </svg>
        </motion.button>
        <motion.button 
          variants={rightButtonItemVariants}
          className="w-[52px] h-[52px] bg-white rounded-[18px] shadow-lg flex items-center justify-center text-[#212121] active:scale-95 transition-transform border border-gray-100/50"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 19H4V6.5C4 5.39543 4.89543 4.5 6 4.5H14C15.1046 4.5 16 5.39543 16 6.5V19Z" stroke="#212121" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 8H13" stroke="#212121" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M16 13L19.5 13C20.5 13 21 12.5 21 11.5V9C21 8.5 21.5 8 22 8C22.5 8 23 8.5 23 9V14.5C23 16 22 17 20.5 17C19 17 18.5 16 18.5 15" stroke="#212121" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
        <motion.button 
          variants={rightButtonItemVariants}
          className="w-[52px] h-[52px] bg-white rounded-[18px] shadow-lg flex items-center justify-center text-[#212121] active:scale-95 transition-transform border border-gray-100/50"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.8 4L2.5 19H15.5" stroke="#212121" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18.5 19L21.5 14" stroke="#212121" strokeWidth="2.8" strokeLinecap="round"/>
            <path d="M12 9V14" stroke="#212121" strokeWidth="2.8" strokeLinecap="round"/>
            <circle cx="12" cy="17.2" r="1.4" fill="#212121"/>
          </svg>
        </motion.button>
        <motion.button 
          variants={rightButtonItemVariants}
          className="w-[52px] h-[52px] bg-white rounded-[18px] shadow-lg flex items-center justify-center text-[#212121] active:scale-95 transition-transform border border-gray-100/50"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 8L12 11.5L20 8L12 4.5L4 8Z" stroke="#212121" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4 13L12 16.5L20 13" stroke="#212121" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 17.5L12 20.5L18 17.5" stroke="#212121" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showPromoBanner && !showRideRequest && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 0.7, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-[560px] bg-[#FFD100] rounded-[42px] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.5)] flex overflow-hidden"
            >
            <button 
              onClick={() => setShowPromoBanner(false)}
              className="absolute top-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform z-30"
            >
              <svg className="w-6 h-6 text-[#9E9E9E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative z-20 w-[65%] flex flex-col justify-center">
              <h2 className="text-[32px] font-[1000] text-[#1D2126] leading-[1.05] tracking-tighter mb-8">
                Ganhe <span className="font-black text-black">R$1.500</span> indicando um motora pra 99!
              </h2>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#FF5E1E] rounded-full flex items-center justify-center shadow-xl border border-white/10 shrink-0">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 9h3v10H5V9zm6-4h3v14h-3V5zm6 8h3v6h-3v-6z" />
                  </svg>
                </div>
                <div className="w-12 h-12 bg-[#FF5E1E] rounded-full flex items-center justify-center shadow-xl border border-white/10 shrink-0">
                  <span className="text-white font-[1000] text-[20px]">R$</span>
                </div>
                <button className="bg-[#FF5E1E] text-white px-7 py-4 rounded-full font-[1000] text-[20px] shadow-2xl active:scale-95 transition-transform ml-1 whitespace-nowrap">
                  Quero indicar
                </button>
              </div>
            </div>

            <div className="absolute right-0 bottom-0 top-0 w-[45%] pointer-events-none z-10">
               <div className="relative h-full w-full">
                  <img src="https://img.freepik.com/premium-photo/happy-young-black-man-using-smartphone-isolated-yellow_102671-5079.jpg?w=800" className="absolute left-[-25px] bottom-0 h-full w-auto object-cover z-0" alt="M1" />
                  <img src="https://img.freepik.com/premium-photo/portrait-mature-asian-man-isolated-yellow_102671-3315.jpg?w=800" className="absolute right-[-5px] bottom-0 h-[92%] w-auto object-cover z-10" alt="M2" />
                  <div className="absolute bottom-[28%] left-[-45px] bg-white/95 px-3 py-2.5 rounded-[18px] flex items-center space-x-2.5 shadow-2xl border border-white/70 backdrop-blur-md z-20 transform scale-[0.75]">
                    <img src="https://i.pravatar.cc/100?u=driver_marcio_99" className="w-9 h-9 rounded-full border-2 border-white shadow-sm" alt="M" />
                    <div className="flex flex-col pr-1">
                      <div className="flex items-center space-x-1">
                        <span className="text-[#1D2126] font-[1000] text-[12px] font-black leading-tight">Márcio Aguiar</span>
                      </div>
                      <span className="text-[8.5px] text-gray-400 font-bold uppercase mt-1 tracking-tight">5.92 ★ +6.000 • 2+ anos</span>
                    </div>
                  </div>
               </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!showRideRequest && (
          <motion.div 
            key="bottom-bar"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit={{ y: 100, opacity: 0 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[35px] shadow-[0_-10px_30px_rgba(0,0,0,0.1)] pb-10 pt-3 z-20 flex flex-col items-center border-t border-gray-100"
          >
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mb-6"></div>
          <div className="w-full px-6 flex items-center justify-between">
            <button onClick={onOpenPreferences} className="w-12 h-12 flex items-center justify-center text-gray-500 active:scale-90 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4v2m0-6V4" /></svg>
            </button>
            <button 
              onClick={handleConnectClick}
              style={{ fontFamily: "'Didi Sans', 'Inter', sans-serif" }}
              className={`flex-1 mx-6 h-16 rounded-full flex items-center justify-center text-[22px] font-[900] active:scale-[0.97] bg-[#FFD100] text-[#1D2126] ${
                externalSearching 
                  ? 'animate-search-pulse' 
                  : 'shadow-lg shadow-yellow-200/50 transition-all'
              }`}
            >
              {isConnecting ? (
                <div className="w-8 h-8 border-4 border-[#1D2126]/20 border-t-[#1D2126] rounded-full animate-spin"></div>
              ) : externalSearching ? (
                "Buscando"
              ) : (
                "Conectar"
              )}
            </button>
            <button className="w-12 h-12 flex items-center justify-center text-gray-500 active:scale-90 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </button>
          </div>
        </motion.div>
      )}
      </AnimatePresence>

      {showRideRequest && currentRideData && (
        <RideRequest 
          data={currentRideData}
          onAccept={() => { 
            setShowRideRequest(false); 
            onAcceptRide?.(currentRideData);
            setCurrentRideData(null); 
          }} 
          onReject={() => { 
            setShowRideRequest(false); 
            onRejectRide?.();
            setCurrentRideData(null); 
          }} 
        />
      )}

      <style>{`
        @keyframes radarShort {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .animate-radar-short { animation: radarShort 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes searchPulse {
          0%, 100% { 
            transform: scale(1); 
            filter: brightness(1);
            box-shadow: 0 10px 25px -5px rgba(255, 209, 0, 0.3);
          }
          50% { 
            transform: scale(1.06); 
            filter: brightness(1.35);
            box-shadow: 0 0 40px rgba(255, 209, 0, 0.7);
          }
        }
        .animate-search-pulse { animation: searchPulse 1.5s ease-in-out infinite; }
      `}</style>
    </motion.div>
  );
};

export default MainDashboard;
