
import React, { useState } from 'react';
import { Project, InvestmentTier } from '../types';
import { 
  ArrowLeft, 
  Play, 
  Zap, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck,
  Cpu,
  Sun,
  X,
  Database
} from 'lucide-react';

interface SolarProjectDetailProps {
  project: Project;
  onBack: () => void;
  onInvest: (amount: number) => void;
}

const SolarProjectDetail: React.FC<SolarProjectDetailProps> = ({ project, onBack, onInvest }) => {
  const [selectedTier, setSelectedTier] = useState<InvestmentTier | null>(null);

  return (
    <div className="fixed inset-0 bg-white z-[70] overflow-y-auto animate-in slide-in-from-right duration-500 pb-40">
      {/* Header Tecnológico Amarillo */}
      <section className="relative h-[48vh] bg-amber-500">
        <div className="absolute inset-0">
           <img src={project.image} className="w-full h-full object-cover opacity-40" alt="" />
           <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>
        
        <button 
          onClick={onBack}
          className="absolute top-8 left-8 w-12 h-12 bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-slate-900 z-20 hover:bg-white/60 active:scale-90 transition-all border border-white/30 shadow-lg"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-28 h-28 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl shadow-amber-900/50 hover:scale-110 transition-transform group z-10">
            <Play className="w-10 h-10 text-amber-600 fill-current ml-1" />
          </button>
        </div>

        <div className="absolute bottom-10 left-8 right-8 text-slate-900">
          <div className="bg-slate-900 text-amber-500 px-3 py-1 rounded-full w-fit text-[10px] font-black uppercase tracking-widest mb-3 flex items-center gap-2 shadow-lg">
            <Cpu className="w-3 h-3" /> Smart Infrastructure
          </div>
          <h1 className="text-4xl font-black tracking-tighter leading-none mb-2">{project.name}</h1>
          <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1"><Sun className="w-3 h-3 text-amber-500" /> Irradiación Óptima</span>
            <span className="flex items-center gap-1 font-black text-amber-600 uppercase">ROI: {project.roi}</span>
          </div>
        </div>
      </section>

      {/* Stats Técnicos */}
      <div className="px-8 mt-12 grid grid-cols-2 gap-4">
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Capacidad Instalada</p>
          <p className="text-xl font-black text-slate-900">{project.capacityKwp} kWp</p>
        </div>
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Paneles</p>
          <p className="text-xl font-black text-slate-900">{project.panelsCount}</p>
        </div>
      </div>

      <div className="px-8 pt-10 space-y-12">
        <section className="space-y-4">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Resumen del Proyecto</h3>
          <p className="text-slate-600 text-sm leading-relaxed font-medium">
            {project.description}
          </p>
        </section>

        {/* Módulos de Paneles */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Opciones de Inversión</h3>
            <span className="text-[9px] font-bold text-slate-400 uppercase">Valor por Paquete</span>
          </div>

          <div className="grid gap-5">
            {project.tiers?.map(tier => (
              <div 
                key={tier.id}
                onClick={() => setSelectedTier(tier)}
                className={`p-7 rounded-[2.5rem] border-2 transition-all cursor-pointer relative overflow-hidden ${
                  selectedTier?.id === tier.id 
                    ? 'border-amber-500 bg-amber-50/50 ring-8 ring-amber-100 shadow-2xl' 
                    : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
              >
                {selectedTier?.id === tier.id && (
                  <div className="absolute top-6 right-6 text-amber-600 animate-in zoom-in duration-300">
                    <CheckCircle2 className="w-7 h-7 fill-amber-100" />
                  </div>
                )}
                
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{tier.name}</p>
                    <p className="text-3xl font-black text-slate-900">${tier.amount.toLocaleString()}</p>
                  </div>
                  
                  <div className="bg-white/60 rounded-3xl p-5 border border-slate-100/50 grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Generación Est.</p>
                      <p className="text-lg font-black text-amber-600">{tier.energyYield}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Utilidad Est.</p>
                      <p className="text-lg font-black text-slate-800">+${tier.estimatedReturn.toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <p className="text-[11px] text-slate-500 font-medium leading-tight opacity-80">{tier.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Garantías de Infraestructura */}
        <section className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <h3 className="text-xs font-black text-amber-400 uppercase tracking-widest mb-8">Respaldo Tecnológico</h3>
          <div className="space-y-8">
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Database className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-black uppercase">Monitoreo Real-Time</p>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">Acceso a dashboard de generación 24/7 para auditar su producción.</p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-black uppercase">Seguro de Activos</p>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">Póliza contra daños, granizo y robo sobre la infraestructura solar.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer de Acción */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-white/95 backdrop-blur-xl border-t border-slate-100 flex flex-col gap-3 max-w-md mx-auto z-[80] shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
        <button 
          onClick={() => selectedTier && onInvest(selectedTier.amount)}
          disabled={!selectedTier}
          className={`w-full py-5 rounded-[2.5rem] font-black text-sm flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 ${
            selectedTier 
              ? 'bg-amber-500 text-slate-900 shadow-amber-200 hover:bg-slate-900 hover:text-white' 
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          CONFIRMAR INVERSIÓN SOLAR <ChevronRight className="w-5 h-5" />
        </button>
        <button 
          onClick={onBack}
          className="w-full bg-white text-slate-400 py-3 rounded-[2.5rem] font-black text-[10px] uppercase flex items-center justify-center gap-2 hover:text-slate-600 transition-colors"
        >
          Explorar otras granjas
        </button>
      </div>
    </div>
  );
};

export default SolarProjectDetail;
