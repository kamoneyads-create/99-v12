
import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Splash from './components/Splash';
import MainDashboard from './components/MainDashboard';
import ProfilePage from './components/ProfilePage';
import PublicProfile from './components/PublicProfile';
import VehiclePage from './components/VehiclePage';
import EditProfilePage from './components/EditProfilePage';
import FacialRecognitionPage from './components/FacialRecognitionPage';
import FacialScanPage from './components/FacialScanPage';
import PreferencesPage from './components/PreferencesPage';
import StatusTestPage from './components/StatusTestPage';
import CampaignsPage from './components/CampaignsPage';
import Conta99Page from './components/Conta99Page';
import PixTransferPage from './components/PixTransferPage';
import NavigationPage from './components/NavigationPage';
import { RideData } from './components/RideRequest';

export type CategoryType = 'POP' | 'MOTO' | 'PLUS' | 'BLACK' | 'BICICLETA' | 'COMFORT' | 'ENTREGA' | 'COMPARTILHADO';

export interface Vehicle {
  id: string;
  plate: string;
  description: string;
  color: string;
  category: CategoryType;
  photo: string;
}

export interface UserProfile {
  name: string;
  photo: string;
  city: string;
  vehicles: Vehicle[];
  activeVehicleId: string;
  rideType: CategoryType;
  acceptanceRate: number;
  completionRate: number;
  // Legacy fields for compatibility
  vehiclePlate?: string;
  vehicleDesc?: string;
  vehicleColor?: string;
  category?: CategoryType;
  vehiclePhoto?: string;
}

const STORAGE_KEY = '99_driver_profile_v5_full_categories';

const WHITE_PLACEHOLDER = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

const INITIAL_VEHICLE: Vehicle = {
  id: 'v1',
  plate: "MOT9999",
  description: "Honda CB 500",
  color: "PRETA",
  category: 'MOTO',
  photo: WHITE_PLACEHOLDER 
};

const DEFAULT_PROFILE: UserProfile = {
  name: "Motorista Parceiro",
  photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop",
  city: "São Paulo | Brazil",
  vehicles: [INITIAL_VEHICLE],
  activeVehicleId: 'v1',
  rideType: 'MOTO',
  acceptanceRate: 98,
  completionRate: 100,
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'profile' | 'public_profile' | 'vehicle' | 'edit' | 'facial_intro' | 'facial_scan' | 'preferences' | 'status_test' | 'campaigns' | 'conta99' | 'pix_transfer' | 'navigation'>('dashboard');
  const [acceptedRide, setAcceptedRide] = useState<RideData | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isVerifiedInSession, setIsVerifiedInSession] = useState(false);
  
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_PROFILE, ...parsed };
      }
    } catch (e) {
      console.error("Erro crítico ao carregar perfil:", e);
    }
    return DEFAULT_PROFILE;
  });

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.error("Falha ao persistir perfil:", e);
    }
  }, [profile]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  const handleConnect = () => {
    if (isVerifiedInSession) {
      startSearching();
    } else {
      setCurrentPage('facial_intro');
    }
  };

  const handleRejectRide = () => {
    setProfile(prev => ({
      ...prev,
      acceptanceRate: Math.max(0, prev.acceptanceRate - 2)
    }));
  };

  const handleCancelRide = () => {
    setProfile(prev => ({
      ...prev,
      completionRate: Math.max(0, prev.completionRate - 5)
    }));
  };

  const startSearching = () => {
    setIsSearching(true);
    setCurrentPage('dashboard');
    setIsVerifiedInSession(true);
  };

  const saveProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    setIsSidebarOpen(true);
    setCurrentPage('dashboard');
  };

  const activeVehicle = profile.vehicles.find(v => v.id === profile.activeVehicleId) || INITIAL_VEHICLE;
  
  const legacyCompatibleProfile = {
    ...profile,
    vehiclePlate: activeVehicle.plate,
    vehicleDesc: activeVehicle.description,
    vehicleColor: activeVehicle.color,
    category: activeVehicle.category,
    vehiclePhoto: activeVehicle.photo
  };

  if (showSplash) {
    return <Splash />;
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-white flex flex-col relative">
      <div className="absolute inset-0 z-10">
        <MainDashboard 
          profile={legacyCompatibleProfile as any}
          isSearching={isSearching}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          onOpenProfile={() => setCurrentPage('profile')}
          onOpenVehicle={() => setCurrentPage('vehicle')}
          onOpenEdit={() => setCurrentPage('edit')}
          onConnect={handleConnect}
          onOpenPreferences={() => setCurrentPage('preferences')}
          onOpenCampaigns={() => setCurrentPage('campaigns')}
          onOpenSaque={() => setCurrentPage('conta99')}
          onRejectRide={handleRejectRide}
          onAcceptRide={(ride) => {
            setAcceptedRide(ride);
            setCurrentPage('navigation');
            setIsSearching(false);
          }}
        />
      </div>

      <AnimatePresence>
        {currentPage === 'profile' && (
          <div className="absolute inset-0 z-[100]">
            <ProfilePage 
              profile={legacyCompatibleProfile as any}
              onClose={() => {
                setCurrentPage('dashboard');
              }}
              onOpenPublicProfile={() => setCurrentPage('public_profile')}
            />
          </div>
        )}

        {currentPage === 'public_profile' && (
          <div className="absolute inset-0 z-[110]">
            <PublicProfile 
              profile={legacyCompatibleProfile as any}
              onClose={() => setCurrentPage('profile')}
            />
          </div>
        )}

        {currentPage === 'vehicle' && (
          <div className="absolute inset-0 z-[100]">
            <VehiclePage 
              profile={profile}
              onSetActive={(id) => setProfile(prev => ({ ...prev, activeVehicleId: id }))}
              onClose={() => {
                setCurrentPage('dashboard');
              }}
              onAdd={() => setCurrentPage('edit')}
            />
          </div>
        )}

        {currentPage === 'edit' && (
          <div className="fixed inset-0 z-[100] overflow-hidden bg-[#F3F4F6]">
            <EditProfilePage 
              profile={profile}
              onSave={saveProfile}
              onClose={() => {
                setCurrentPage('dashboard');
              }}
            />
          </div>
        )}

        {currentPage === 'facial_intro' && (
          <div className="absolute inset-0 z-[100]">
            <FacialRecognitionPage 
              onClose={() => setCurrentPage('dashboard')}
              onVerify={() => setCurrentPage('facial_scan')}
            />
          </div>
        )}

        {currentPage === 'facial_scan' && (
          <div className="absolute inset-0 z-[100]">
            <FacialScanPage 
              profilePhoto={profile.photo}
              onClose={() => setCurrentPage('facial_intro')}
              onComplete={startSearching}
            />
          </div>
        )}

        {currentPage === 'preferences' && (
          <div className="absolute inset-0 z-[100]">
            <PreferencesPage 
              isOnline={isSearching}
              onClose={() => {
                setCurrentPage('dashboard');
              }}
              onDisconnect={() => {
                setIsSearching(false);
                setCurrentPage('dashboard');
              }}
              onOpenStatusTest={() => setCurrentPage('status_test')}
            />
          </div>
        )}

        {currentPage === 'status_test' && (
          <div className="absolute inset-0 z-[110]">
            <StatusTestPage 
              onClose={() => setCurrentPage('preferences')}
            />
          </div>
        )}

        {currentPage === 'campaigns' && (
          <div className="absolute inset-0 z-[100]">
            <CampaignsPage 
              onClose={() => {
                setCurrentPage('dashboard');
              }}
            />
          </div>
        )}

        {currentPage === 'conta99' && (
          <div className="absolute inset-0 z-[100]">
            <Conta99Page 
              onClose={() => {
                setCurrentPage('dashboard');
              }}
              onOpenPixTransfer={() => setCurrentPage('pix_transfer')}
            />
          </div>
        )}

        {currentPage === 'pix_transfer' && (
          <div className="absolute inset-0 z-[110]">
            <PixTransferPage 
              onClose={() => setCurrentPage('conta99')}
            />
          </div>
        )}

        {currentPage === 'navigation' && acceptedRide && (
          <div className="absolute inset-0 z-[200]">
            <NavigationPage 
              rideData={acceptedRide}
              profile={profile}
              onCancelRide={handleCancelRide}
              onClose={(keepSearching) => {
                setCurrentPage('dashboard');
                setAcceptedRide(null);
                if (keepSearching !== undefined) {
                  setIsSearching(keepSearching);
                }
              }}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
