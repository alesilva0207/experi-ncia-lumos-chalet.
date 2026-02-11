
import React, { useState } from 'react';
import Header from './components/Header';
import RoomCard from './components/RoomCard';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import { ROOMS, POUSADA_CONFIG } from './constants';
import { Room } from './types';

const App: React.FC = () => {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleOpenBooking = (room: Room) => {
    setSelectedRoom(room);
    setIsBookingModalOpen(true);
  };

  const scrollToRooms = () => {
    const element = document.getElementById('acomodacoes');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header title={POUSADA_CONFIG.name} onReserveClick={scrollToRooms} />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1920&q=80" 
            alt="Fundo Mágico" 
            className="w-full h-full object-cover brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl animate-fade-in">
          <img 
            src={POUSADA_CONFIG.logoUrl} 
            alt="Lumos Logo" 
            className="h-32 md:h-44 mx-auto mb-8 drop-shadow-2xl"
          />
          <h2 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
            Viva o extraordinário.
          </h2>
          <p className="text-xl md:text-2xl text-white/95 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
            {POUSADA_CONFIG.slogan}
          </p>
          
          <button 
            onClick={scrollToRooms}
            className="inline-flex items-center bg-white rounded-full p-2 pl-8 shadow-2xl cursor-pointer hover:scale-105 transition-all group max-w-full"
          >
            <div className="text-left mr-8 hidden md:block">
              <p className="text-[10px] font-bold uppercase text-gray-400">Destino</p>
              <p className="text-sm font-semibold text-gray-800">Guaratuba - PR</p>
            </div>
            <div className="h-8 w-[1px] bg-gray-200 mr-8 hidden md:block"></div>
            <div className="text-left mr-8">
              <p className="text-[10px] font-bold uppercase text-gray-400">Estadia</p>
              <p className="text-sm font-semibold text-gray-800">Ver Disponibilidade</p>
            </div>
            <div className="bg-purple-600 p-4 rounded-full text-white group-hover:bg-purple-700 transition shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
          </button>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
              </div>
              <h4 className="text-xl font-bold mb-3">Ambiente Mágico</h4>
              <p className="text-gray-500 text-sm">Decoração temática e iluminação pensada para criar uma atmosfera única.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
              </div>
              <h4 className="text-xl font-bold mb-3">Privacidade Total</h4>
              <p className="text-gray-500 text-sm">Chalés isolados que garantem o seu descanso sem interrupções.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <h4 className="text-xl font-bold mb-3">Suporte 24h</h4>
              <p className="text-gray-500 text-sm">Estamos a um WhatsApp de distância para qualquer necessidade.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Listagem de Acomodações */}
      <main id="acomodacoes" className="container mx-auto px-6 py-20">
        <header className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Descubra sua próxima estadia</h2>
          <div className="w-16 h-1 bg-purple-600 mb-4 rounded-full"></div>
          <p className="text-gray-500">Escolha o chalé que mais combina com a sua história.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {ROOMS.map(room => (
            <RoomCard 
              key={room.id} 
              room={room} 
              onBookingClick={() => handleOpenBooking(room)} 
            />
          ))}
        </div>
      </main>

      {/* Localização */}
      <section className="py-20 bg-slate-50 border-y border-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Onde estamos</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-xl h-[400px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3588.66531393666!2d-48.5833!3d-25.8833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94db900000000001%3A0x0!2sGuaratuba%2C%20PR!5e0!3m2!1spt-BR!2sbr!4v1700000000000" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <h4 className="text-xl font-bold text-purple-900 mb-4">Endereço</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {POUSADA_CONFIG.address}
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <span className="text-sm font-medium">Bairro tranquilo e seguro</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
                  </div>
                  <span className="text-sm font-medium">Próximo aos melhores pontos</span>
                </div>
              </div>
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(POUSADA_CONFIG.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block text-center bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition"
              >
                Como Chegar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h3 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">Pronto para sua próxima aventura?</h3>
            <p className="text-lg text-gray-600 mb-8">Nossa equipe está preparada para tornar sua estadia no Chalé Lumos algo inesquecível.</p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={scrollToRooms}
                className="inline-flex items-center gap-2 bg-purple-700 hover:bg-purple-800 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg active:scale-95"
              >
                Escolher Datas
              </button>
              <a 
                href={POUSADA_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-purple-300 text-gray-800 px-8 py-4 rounded-xl font-bold transition-all shadow-sm"
              >
                Ver Galeria no Instagram
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-square rounded-3xl overflow-hidden shadow-2xl">
             <img src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80" alt="Ambiente Lumos" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <Footer />

      {selectedRoom && (
        <BookingModal 
          room={selectedRoom} 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
