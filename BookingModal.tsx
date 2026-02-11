
import React, { useState, useMemo } from 'react';
import { Room } from '../types';
import { POUSADA_CONFIG } from '../constants';

interface BookingModalProps {
  room: Room;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ room, isOpen, onClose }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const today = new Date().toISOString().split('T')[0];

  const bookingStats = useMemo(() => {
    if (!checkIn || !checkOut) return null;
    
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (nights <= 0) return null;
    
    const subtotal = nights * room.pricePerNight;
    const total = subtotal + room.cleaningFee;
    
    return {
      nights,
      subtotal,
      total
    };
  }, [checkIn, checkOut, room.pricePerNight, room.cleaningFee]);

  const handleWhatsAppBooking = () => {
    if (!bookingStats) return;

    const message = `✨ *SOLICITAÇÃO DE RESERVA - LUMOS EXPERIENCE* ✨

🏠 *Chalé:* ${room.name}
📅 *Entrada:* ${new Date(checkIn).toLocaleDateString('pt-BR')}
📅 *Saída:* ${new Date(checkOut).toLocaleDateString('pt-BR')}
🌙 *Estadia:* ${bookingStats.nights} noites
👥 *Hóspedes:* ${guests} pessoa(s)

---
💰 *RESUMO DE VALORES*
Diárias: ${POUSADA_CONFIG.currency} ${bookingStats.subtotal.toFixed(2)}
Limpeza: ${POUSADA_CONFIG.currency} ${room.cleaningFee.toFixed(2)}
*TOTAL ESTIMADO:* ${POUSADA_CONFIG.currency} ${bookingStats.total.toFixed(2)}

Gostaria de verificar a disponibilidade para estas datas!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${POUSADA_CONFIG.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[95vh] overflow-y-auto no-scrollbar">
        {/* Lado Esquerdo - Detalhes */}
        <div className="w-full md:w-5/12 bg-gray-50 border-r border-gray-100 flex flex-col">
          <img src={room.images[0]} alt={room.name} className="w-full h-48 md:h-64 object-cover" />
          <div className="p-6 overflow-y-auto">
            <h2 className="text-xl font-bold mb-2 text-gray-900">{room.name}</h2>
            <p className="text-gray-500 text-xs mb-6 leading-relaxed">{room.description}</p>
            
            <h4 className="font-bold text-[10px] text-purple-600 mb-3 uppercase tracking-widest">O que oferece:</h4>
            <div className="grid grid-cols-1 gap-2 mb-6">
              {room.amenities.map((item: string) => (
                <div key={item} className="flex items-center text-xs text-gray-600">
                  <svg className="w-3.5 h-3.5 mr-2 text-purple-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  {item}
                </div>
              ))}
            </div>

            <h4 className="font-bold text-[10px] text-purple-600 mb-3 uppercase tracking-widest">Regras da Casa:</h4>
            <ul className="space-y-1.5">
              {POUSADA_CONFIG.policies.map((policy: string, idx: number) => (
                <li key={idx} className="text-[11px] text-gray-400 flex items-start italic">
                  • {policy}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lado Direito - Reserva */}
        <div className="w-full md:w-7/12 p-8 flex flex-col bg-white">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-gray-900">{POUSADA_CONFIG.currency} {room.pricePerNight}</span>
              <span className="text-gray-500 text-sm">/ noite</span>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>

          <div className="space-y-4 mb-8">
            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-2 border-b border-gray-200">
                <div className="p-4 border-r border-gray-200">
                  <label className="block text-[9px] font-black uppercase text-gray-400 mb-1">Check-in</label>
                  <input 
                    type="date" 
                    min={today}
                    className="w-full text-sm font-semibold outline-none bg-transparent" 
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
                <div className="p-4">
                  <label className="block text-[9px] font-black uppercase text-gray-400 mb-1">Check-out</label>
                  <input 
                    type="date" 
                    min={checkIn || today}
                    className="w-full text-sm font-semibold outline-none bg-transparent" 
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>
              <div className="p-4">
                <label className="block text-[9px] font-black uppercase text-gray-400 mb-1">Hóspedes</label>
                <select 
                  className="w-full text-sm font-semibold outline-none bg-transparent"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                >
                  {[...Array(room.maxGuests)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'Hóspede' : 'Hóspedes'}</option>
                  ))}
                </select>
              </div>
            </div>

            {bookingStats ? (
              <div className="space-y-3 p-5 bg-purple-50 rounded-2xl border border-purple-100 animate-fade-in">
                <div className="flex justify-between text-gray-700 text-sm">
                  <span className="underline decoration-gray-300">{POUSADA_CONFIG.currency} {room.pricePerNight} x {bookingStats.nights} noites</span>
                  <span className="font-semibold">{POUSADA_CONFIG.currency} {bookingStats.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700 text-sm">
                  <span className="underline decoration-gray-300">Taxa de limpeza</span>
                  <span className="font-semibold">{POUSADA_CONFIG.currency} {room.cleaningFee.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-purple-200 flex justify-between font-bold text-purple-900 text-lg">
                  <span>Total</span>
                  <span>{POUSADA_CONFIG.currency} {bookingStats.total.toFixed(2)}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 px-4 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                <p className="text-gray-400 text-[11px] leading-relaxed">
                  Informe as datas para calcular o valor final da sua experiência Lumos.
                </p>
              </div>
            )}
          </div>

          <button 
            disabled={!bookingStats}
            onClick={handleWhatsAppBooking}
            className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-3 transition shadow-lg ${bookingStats ? 'bg-purple-700 hover:bg-purple-800 active:scale-95 shadow-purple-200' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
            <span>Confirmar Disponibilidade</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
          
          <p className="text-center text-[9px] font-bold text-gray-400 mt-6 uppercase tracking-widest">
            Você não será cobrado agora
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
