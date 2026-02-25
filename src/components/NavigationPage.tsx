
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RideData } from './RideRequest';
import { X, MoreHorizontal, Navigation2, AlertTriangle, Map as MapIcon } from 'lucide-react';
import RideDetailsPage from './RideDetailsPage';
import CancellationSuccessPage from './CancellationSuccessPage';
import { UserProfile } from '../App';
import { MapContainer, TileLayer, Polyline, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
import 'leaflet/dist/leaflet.css';

interface NavigationPageProps {
  rideData: RideData;
  profile: UserProfile;
  onCancelRide?: () => void;
  onClose: (keepSearching?: boolean) => void;
}

const CITY_COORDINATES: Record<string, [number, number]> = {
  "Rio de Janeiro | Brazil": [-22.9068, -43.1729],
  "São Paulo | Brazil": [-23.5505, -46.6333],
  "Belo Horizonte | Brazil": [-19.9167, -43.9345],
  "Curitiba | Brazil": [-25.4284, -49.2733],
  "Brasília | Brazil": [-15.7942, -47.8822],
  "Fortaleza | Brazil": [-3.7172, -38.5433],
  "Salvador | Brazil": [-12.9714, -38.5014],
  "Manaus | Brazil": [-3.1190, -60.0217],
  "Recife | Brazil": [-8.0578, -34.8829],
  "Porto Alegre | Brazil": [-30.0346, -51.2177],
  "Belém | Brazil": [-1.4550, -48.4902],
  "Goiânia | Brazil": [-16.6869, -49.2648],
  "São Luís | Brazil": [-2.5307, -44.3068],
  "Maceió | Brazil": [-9.6658, -35.7353],
  "Natal | Brazil": [-5.7945, -35.2110],
  "Teresina | Brazil": [-5.0920, -42.8038],
  "João Pessoa | Brazil": [-7.1195, -34.8450],
  "Aracaju | Brazil": [-10.9472, -37.0731],
  "Cuiabá | Brazil": [-15.6014, -56.0979],
  "Porto Velho | Brazil": [-8.7612, -63.9039],
  "Macapá | Brazil": [0.0340, -51.0662],
  "Florianópolis | Brazil": [-27.5954, -48.5480],
  "Rio Branco | Brazil": [-9.9754, -67.8106],
  "Vitória | Brazil": [-20.3155, -40.3128],
  "Boa Vista | Brazil": [2.8235, -60.6758],
  "Palmas | Brazil": [-10.1844, -48.3336],
  "Campo Grande | Brazil": [-20.4697, -54.6201]
};

// Custom Destination Icon
const destIcon = L.divIcon({
  className: 'custom-dest-icon',
  html: `
    <div style="display: flex; flex-direction: column; align-items: center;">
      <div style="width: 32px; height: 32px; background: #FF5E1E; border-radius: 50%; border: 4px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
        <div style="width: 8px; height: 8px; background: white; border-radius: 50%;"></div>
      </div>
      <div style="width: 4px; height: 12px; background: #FF5E1E; margin-top: -4px; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>
    </div>
  `,
  iconSize: [32, 44],
  iconAnchor: [16, 44],
});

const MapController = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 16);
  }, [center, map]);
  return null;
};

const NavigationPage: React.FC<NavigationPageProps> = ({ rideData, profile, onCancelRide, onClose }) => {
  const [currentTime, setCurrentTime] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showCancellationSuccess, setShowCancellationSuccess] = useState(false);
  const [routePoints, setRoutePoints] = useState<[number, number][]>([]);
  const [driverRotation, setDriverRotation] = useState(0);

  const cityCoords = useMemo<[number, number]>(() => {
    return (CITY_COORDINATES[profile.city] || [-23.5505, -46.6333]) as [number, number];
  }, [profile.city]);

  const destCoords = useMemo(() => {
    // Generate a point about 1-2km away for a real route
    return [
      cityCoords[0] + (Math.random() * 0.02 - 0.01),
      cityCoords[1] + (Math.random() * 0.02 - 0.01)
    ] as [number, number];
  }, [cityCoords]);

  useEffect(() => {
    const now = new Date();
    const arrivalTime = new Date(now.getTime() + 8 * 60000);
    const hours = arrivalTime.getHours().toString().padStart(2, '0');
    const minutes = arrivalTime.getMinutes().toString().padStart(2, '0');
    setCurrentTime(`${hours}:${minutes}`);

    const fetchRoute = async () => {
      try {
        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${cityCoords[1]},${cityCoords[0]};${destCoords[1]},${destCoords[0]}?overview=full&geometries=geojson`
        );
        const data = await response.json();
        if (data.routes && data.routes[0]) {
          const coords = data.routes[0].geometry.coordinates.map((c: any) => [c[1], c[0]] as [number, number]);
          setRoutePoints(coords);
          
          // Calculate rotation to face the first segment of the route
          if (coords.length >= 2) {
            const p1 = coords[0];
            const p2 = coords[1];
            // atan2(deltaLon, deltaLat) gives bearing from North clockwise
            const angle = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180 / Math.PI;
            setDriverRotation(angle);
          }
        }
      } catch (error) {
        console.error("OSRM Error:", error);
        setRoutePoints([cityCoords, destCoords]);
        const angle = Math.atan2(destCoords[1] - cityCoords[1], destCoords[0] - cityCoords[0]) * 180 / Math.PI;
        setDriverRotation(angle);
      } finally {
        setIsLoaded(true);
      }
    };

    fetchRoute();
  }, [cityCoords, destCoords]);

  // Dynamic Driver Icon with rotation
  const dynamicDriverIcon = useMemo(() => {
    return L.divIcon({
      className: 'custom-driver-icon',
      html: `
        <div style="transform: rotate(${driverRotation}deg); transition: transform 0.5s ease-out;">
          <div style="width: 42px; height: 42px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3); border: 3px solid white;">
            <div style="width: 32px; height: 32px; background: #3B82F6; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
              </svg>
            </div>
          </div>
        </div>
      `,
      iconSize: [42, 42],
      iconAnchor: [21, 21],
    });
  }, [driverRotation]);

  return (
    <div className="h-full w-full bg-[#f3f4f6] flex flex-col font-sans overflow-hidden relative">
      {/* Real Map Background with 3D Perspective */}
      <div className="absolute inset-0 z-0 bg-[#f3f4f6] overflow-hidden">
        <motion.div
          initial={{ rotateX: 0, scale: 1, y: 0 }}
          animate={isLoaded ? { rotateX: 55, scale: 1.6, y: -60 } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full origin-bottom"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <MapContainer 
            center={cityCoords} 
            zoom={16} 
            zoomControl={false}
            style={{ height: '100%', width: '100%', background: '#f3f4f6' }}
            dragging={false}
            scrollWheelZoom={false}
            doubleClickZoom={false}
            touchZoom={false}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OpenStreetMap'
            />
            
            <MapController center={cityCoords} />

            {routePoints.length > 0 && (
              <>
                <Polyline 
                  positions={routePoints} 
                  pathOptions={{ 
                    color: '#00E676', 
                    weight: 10, 
                    lineCap: 'round', 
                    lineJoin: 'round',
                    opacity: 0.9
                  }} 
                />
                <Marker position={cityCoords} icon={dynamicDriverIcon} />
                <Marker position={routePoints[routePoints.length - 1]} icon={destIcon} />
              </>
            )}
          </MapContainer>
        </motion.div>
      </div>

      {/* Top Navigation Panel */}
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={isLoaded ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
        className="absolute top-3 left-3 right-3 z-10"
      >
        <div className="bg-[#1C1F22] rounded-[20px] p-4 shadow-2xl border border-white/5">
          <div className="flex items-start space-x-3">
            <div className="mt-1">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 14l-4-4 4-4" />
                <path d="M5 10h11a4 4 0 1 1 0 8h-1" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-baseline space-x-1">
                <span className="text-white text-[28px] font-black leading-none">{rideData.pickupDist.split(' ')[0]}</span>
                <span className="text-white text-lg font-black leading-none">{rideData.pickupDist.split(' ')[1]}</span>
              </div>
              <p className="text-white text-lg font-bold mt-0.5 truncate">{rideData.pickupAddress}</p>
            </div>
          </div>
          
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#FF5722] rounded-full"></div>
            <p className="text-gray-300 text-xs font-medium truncate">
              Destino: {rideData.destAddress}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Speedometer (Bottom Left) */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={isLoaded ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut", delay: 1.2 }}
        className="absolute left-4 bottom-[140px] z-10"
      >
        <div className="w-20 h-20 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center border border-gray-100">
          <span className="text-gray-900 text-3xl font-black leading-none">0</span>
          <span className="text-gray-400 text-[12px] font-bold uppercase mt-1">km/h</span>
        </div>
      </motion.div>

      {/* Right Side Controls */}
      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        animate={isLoaded ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut", delay: 1.4 }}
        className="absolute right-4 bottom-32 z-10"
      >
        <div className="bg-white rounded-full shadow-xl flex flex-col items-center py-4 space-y-6 border border-gray-100 w-12">
          <button className="text-gray-400 active:scale-90 transition-transform">
            <Navigation2 className="w-6 h-6" fill="currentColor" />
          </button>
          <button className="text-gray-800 active:scale-90 transition-transform">
            <AlertTriangle className="w-6 h-6" />
          </button>
          <button className="text-gray-800 active:scale-90 transition-transform">
            <MapIcon className="w-6 h-6" />
          </button>
        </div>
      </motion.div>

      {/* Bottom Panel */}
      <motion.div 
        initial={{ y: 200, opacity: 0 }}
        animate={isLoaded ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 z-20 bg-white rounded-t-[28px] shadow-[0_-10px_30px_rgba(0,0,0,0.1)] p-5 pb-8 border-t border-gray-100"
      >
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4"></div>
        
        <div className="flex items-center justify-between">
          <button onClick={() => onClose()} className="w-10 h-10 flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
            <X className="w-7 h-7" strokeWidth={3} />
          </button>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-gray-900 text-xl font-black">{rideData.pickupTime}</span>
              <span className="text-gray-300 text-xl font-black">·</span>
              <span className="text-gray-500 text-xl font-black">{rideData.pickupDist}</span>
            </div>
            <p className="text-gray-400 font-bold text-xs mt-0.5">
              Chegue antes de <span className="text-[#FF5E1E]">{currentTime}</span>
            </p>
          </div>
          
          <button 
            onClick={() => setShowDetails(true)}
            className="w-10 h-10 flex items-center justify-center text-gray-400 active:scale-90 transition-transform"
          >
            <MoreHorizontal className="w-7 h-7" strokeWidth={3} />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showDetails && (
          <RideDetailsPage 
            rideData={rideData}
            onClose={() => setShowDetails(false)}
            onCancelRide={() => {
              setShowDetails(false);
              onCancelRide?.();
              setShowCancellationSuccess(true);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCancellationSuccess && (
          <CancellationSuccessPage 
            onContinue={() => {
              setShowCancellationSuccess(false);
              onClose(true);
            }}
            onDisconnect={() => {
              setShowCancellationSuccess(false);
              onClose(false);
            }}
          />
        )}
      </AnimatePresence>

      <style>{`
        .leaflet-container {
          background: #f3f4f6 !important;
        }
        .custom-driver-icon, .custom-dest-icon {
          background: none !important;
          border: none !important;
        }
      `}</style>
    </div>
  );
};

export default NavigationPage;
