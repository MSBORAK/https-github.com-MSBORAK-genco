import React from 'react';
import { Search, MapPin, Bus, Clock } from 'lucide-react';

export const TransportView: React.FC = () => {
  return (
    <div className="pb-32 pt-10 px-6 animate-fade-in min-h-screen bg-gray-50">
      <div className="flex items-center justify-between mb-6">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Ulaşım Rehberi</h2>
            <p className="text-gray-400 text-sm">Otobüsüm nerede?</p>
        </div>
        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
            <Bus size={20} />
        </div>
      </div>
      
      {/* Search */}
      <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center">
          <Search size={20} className="text-gray-400 mr-3" />
          <input 
            type="text"
            placeholder="Hat no veya durak adı ara..." 
            className="flex-1 outline-none text-gray-700 font-medium placeholder:text-gray-400"
          />
      </div>

      {/* Live Buses */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Yaklaşan Otobüsler</h3>
        
        {[
            { line: '90', dest: 'Osmanbey Kampüsü', time: '3 dk', status: 'Hızlı', color: 'bg-purple-50 text-purple-600 border-purple-200' },
            { line: '63', dest: 'Balıklıgöl - Çarşı', time: '8 dk', status: 'Yoğun', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
            { line: '73', dest: 'Karaköprü', time: '12 dk', status: 'Normal', color: 'bg-blue-50 text-blue-600 border-blue-200' },
          ].map((bus, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl flex items-center justify-between border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 border ${bus.color.split(' ').pop()} ${bus.color.split(' ')[0]} ${bus.color.split(' ')[1]}`}>
                  <span className="font-bold text-lg">{bus.line}</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">{bus.dest}</h4>
                  <div className="flex items-center mt-1 text-gray-400">
                      <Clock size={12} className="mr-1" />
                      <span className="text-xs font-medium">Tarife: {bus.status}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="block font-bold text-gray-800 text-lg leading-none">{bus.time}</span>
                <span className="text-[10px] text-gray-400">kaldı</span>
              </div>
            </div>
        ))}
      </div>
    </div>
  );
};