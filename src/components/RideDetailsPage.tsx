
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Phone, CircleArrowUp, CircleArrowDown, ChevronRight, ShieldCheck, User } from 'lucide-react';
import { RideData } from './RideRequest';
import CancelReasonPage from './CancelReasonPage';
import ChatPage from './ChatPage';

interface RideDetailsPageProps {
  rideData: RideData;
  onClose: () => void;
  onCancelRide: () => void;
}

const RideDetailsPage: React.FC<RideDetailsPageProps> = ({ rideData, onClose, onCancelRide }) => {
  const [showCancelReasons, setShowCancelReasons] = useState(false);
  const [showChat, setShowChat] = useState(false);
  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 z-[200] bg-[#F8F9FA] flex flex-col font-sans"
    >
      {/* Header */}
      <div className="bg-white px-3 py-3 flex items-center border-b border-gray-100">
        <button onClick={onClose} className="p-1 active:scale-90 transition-transform">
          <ChevronLeft className="w-7 h-7 text-gray-700" />
        </button>
        <h1 className="ml-3 text-lg font-bold text-gray-800">Mais</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Category Tag */}
        <div className="inline-block bg-[#EDF0FF] text-[#4C5BB4] px-2.5 py-0.5 rounded text-xs font-bold">
          {rideData.categoryName || 'Pop'}
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-5">
          {/* User Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <User className="w-7 h-7 text-gray-300" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-blue-500 fill-blue-500 text-white" />
                </div>
              </div>
              <div>
                <div className="flex items-center">
                  <h2 className="text-lg font-bold text-gray-800">danielli</h2>
                  <ChevronRight className="w-4 h-4 text-gray-300 ml-0.5" />
                </div>
                <p className="text-gray-400 text-xs font-medium">4,86 ★ · 272 corridas</p>
              </div>
            </div>
            <button 
              onClick={() => setShowChat(true)}
              className="w-10 h-10 bg-[#F8F9FA] rounded-full flex items-center justify-center active:scale-90 transition-transform"
            >
              <Phone className="w-5 h-5 text-gray-700 fill-gray-700" />
            </button>
          </div>

          {/* Addresses */}
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="mt-0.5">
                <CircleArrowUp className="w-5 h-5 text-[#00C853] fill-[#00C853] text-white" />
              </div>
              <p className="text-gray-700 font-bold text-[14px] leading-tight flex-1">
                {rideData.pickupAddress}
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5">
                <CircleArrowDown className="w-5 h-5 text-[#FF5722] fill-[#FF5722] text-white" />
              </div>
              <p className="text-gray-700 font-bold text-[14px] leading-tight flex-1">
                {rideData.destAddress}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-1">
            <button 
              onClick={() => setShowCancelReasons(true)}
              className="flex-1 bg-[#F8F9FA] text-gray-700 py-3 rounded-lg text-sm font-bold active:scale-95 transition-transform"
            >
              Cancelar Corrida
            </button>
            <button className="flex-1 bg-[#F8F9FA] text-gray-700 py-3 rounded-lg text-sm font-bold active:scale-95 transition-transform">
              Central de Ajuda
            </button>
          </div>
        </div>

        {/* Bottom Action */}
        <div className="pt-2">
          <button className="w-full bg-white border border-gray-800 text-gray-800 py-3.5 rounded-lg font-bold text-base active:scale-[0.98] transition-transform">
            Recusar novas corridas
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showCancelReasons && (
          <CancelReasonPage 
            onClose={() => setShowCancelReasons(false)}
            onConfirmCancel={(reason) => {
              console.log('Cancelled with reason:', reason);
              setShowCancelReasons(false);
              onCancelRide();
            }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showChat && (
          <ChatPage 
            passengerName="danielli"
            onClose={() => setShowChat(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RideDetailsPage;
