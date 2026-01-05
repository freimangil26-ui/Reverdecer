
import React from 'react';
import { 
  ShoppingBag, 
  BadgeCheck, 
  Truck, 
  TrendingUp, 
  ChevronRight, 
  Calendar,
  Box,
  Store,
  DollarSign
} from 'lucide-react';

const NEXT_HARVESTS = [
  {
    id: 'h1',
    name: 'Granadilla Huila',
    product: 'Fruta Fresca & Pulpa',
    date: 'En 45 días',
    commission: '15% - 20%',
    volume: '2.5 Toneladas',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400',
    color: 'bg-orange-500'
  },
  {
    id: 'h2',
    name: 'Aguacate Hass',
    product: 'Exportación Directa',
    date: 'En 90 días',
    commission: '12% - 18%',
    volume: '5 Toneladas',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=400',
    color: 'bg-emerald-600'
  },
  {
    id: 'h3',
    name: 'Piña Gold MD2',
    product: 'Pulpa Concentrada',
    date: 'En 20 días',
    commission: '18% - 25%',
    volume: '1.8 Toneladas',
    image: 'https://images.unsplash.com/photo-1550258114-68bd2950ec0d?auto=format&fit=crop&q=80&w=400',
    color: 'bg-amber-500'
  }
];

const DistributorSection: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700 pb-20">
      {/* Hero Section */}
      <section className="bg-indigo-950 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
          <Store className="w-48 h-48" />
        </div>
        <div className="relative z-10">
          <div className="bg-indigo-500/20 text-indigo-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-indigo-500/30 w-fit mb-6 flex items-center gap-2">
            <BadgeCheck className="w-3 h-3" /> Programa de Partners
          </div>
          <h2 className="text-3xl font-black tracking-tight leading-none mb-4">Distribuidor Certificado</h2>
          <p className="text-indigo-200/60 text-sm leading-relaxed max-w-[280px] font-medium">
            Vende lo que sembramos. Conviértete en el puente entre nuestros cultivos y el consumidor final.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-[2rem] custom-shadow border border-slate-100">
          <TrendingUp className="w-6 h-6 text-indigo-600 mb-3" />
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tu Comisión</p>
          <p className="text-xl font-black text-slate-900">Hasta 25%</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] custom-shadow border border-slate-100">
          <Truck className="w-6 h-6 text-indigo-600 mb-3" />
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Logística</p>
          <p className="text-xl font-black text-slate-900">Incluida</p>
        </div>
      </div>

      {/* Próximas Cosechas */}
      <section className="space-y-6">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Próximas Cosechas</h3>
          <span className="text-[10px] font-black text-indigo-600 uppercase">Reserva Volumen</span>
        </div>

        <div className="grid gap-6">
          {NEXT_HARVESTS.map((harvest) => (
            <div 
              key={harvest.id}
              className="bg-white rounded-[2.5rem] p-6 custom-shadow border border-slate-100 group transition-all hover:border-indigo-300 active:scale-95 cursor-pointer"
            >
              <div className="flex gap-5">
                <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-lg ring-4 ring-slate-50 flex-shrink-0">
                  <img src={harvest.image} alt={harvest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-grow py-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2 h-2 rounded-full ${harvest.color}`}></span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{harvest.name}</span>
                  </div>
                  <h4 className="text-lg font-black text-slate-800 leading-tight mb-1">{harvest.product}</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-indigo-600" />
                      <span className="text-[10px] font-bold text-slate-600">{harvest.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3 text-green-600" />
                      <span className="text-[10px] font-black text-green-600">{harvest.commission} Com.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Box className="w-4 h-4 text-slate-400" />
                  <span className="text-[10px] font-black text-slate-400 uppercase">Stock Est: <span className="text-slate-900">{harvest.volume}</span></span>
                </div>
                <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-colors flex items-center gap-2 shadow-lg shadow-slate-200">
                  RESERVAR <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-indigo-50 p-8 rounded-[3rem] border border-indigo-100">
        <h4 className="text-xs font-black text-indigo-900 uppercase tracking-[0.2em] mb-6 text-center">Ruta del Distribuidor</h4>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-black text-xs flex-shrink-0">1</div>
            <div>
              <p className="text-xs font-black text-indigo-950 uppercase mb-1">Reserva Volumen</p>
              <p className="text-[11px] text-indigo-600/70 font-medium leading-relaxed">Asegura stock antes de la cosecha a precio preferencial de inversor.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-black text-xs flex-shrink-0">2</div>
            <div>
              <p className="text-xs font-black text-indigo-950 uppercase mb-1">Recibe o Despacha</p>
              <p className="text-[11px] text-indigo-600/70 font-medium leading-relaxed">Nosotros entregamos en tu local o enviamos directamente a tus clientes.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-black text-xs flex-shrink-0">3</div>
            <div>
              <p className="text-xs font-black text-indigo-950 uppercase mb-1">Gana Comisiones</p>
              <p className="text-[11px] text-indigo-600/70 font-medium leading-relaxed">Recibe liquidaciones semanales por cada kilogramo o unidad vendida.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DistributorSection;
