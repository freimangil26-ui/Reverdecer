
import React, { useState } from 'react';
import { Project, InvestmentTier } from '../types';
import { 
  ArrowLeft, 
  Play, 
  Sprout, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck,
  TrendingUp,
  Landmark,
  X,
  PlayCircle
} from 'lucide-react';

interface AgroProjectDetailProps {
  project: Project;
  onBack: () => void;
  onInvest: (amount: number) => void;
}

const AgroProjectDetail: React.FC<AgroProjectDetailProps> = ({ project, onBack, onInvest }) => {
  const [selectedTier, setSelectedTier] = useState<InvestmentTier | null>(null);

  return (
    <div className="fixed inset-0 bg-white z-[70] overflow-y-auto animate-in slide-in-from-right duration-500 pb-40">
      {/* Header Cinematográfico con Video Prioritario */}
      <section className="relative h-[55vh] bg-slate-900">
        <div className="absolute inset-0">
           <img src={project.image} className="w-full h-full object-cover opacity-40 blur-[2px]" alt="" />
           <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>
        
        <button 
          onClick={onBack}
          className="absolute top-8 left-8 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white z-20 hover:bg-white/40 active:scale-90 transition-all border border-white/30"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
          <button className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group border border-white/20 mb-6">
            <Play className="w-10 h-10 text-white fill-current ml-1" />
          </button>
          <h2 className="text-xl font-black uppercase tracking-widest mb-2">Video Explicativo</h2>
          <p className="text-sm font-bold opacity-80 max-w-[280px]">Pulsa para ver cómo gestionamos tu inversión en {project.name}</p>
        </div>

        <div className="absolute bottom-10 left-8 right-8 text-slate-900">
          <div className="bg-emerald-600 text-white px-3 py-1 rounded-full w-fit text-[10px] font-black uppercase tracking-widest mb-3 flex items-center gap-2">
            <Sprout className="w-3 h-3" /> Cultivo: {project.name}
          </div>
          <h1 className="text-4xl font-black tracking-tighter leading-none mb-2">{project.name}</h1>
          <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1 font-black text-emerald-600">ROI Proyectado: {project.roi}</span>
          </div>
        </div>
      </section>

      {/* Cuerpo del Detalle - 5 Opciones de Inversión */}
      <div className="px-8 pt-12 space-y-12">
        <section className="space-y-4">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Estrategia de Inversión</h3>
          <p className="text-slate-600 text-sm leading-relaxed font-medium">
            {project.description} Nuestro modelo garantiza la trazabilidad total desde la siembra hasta la comercialización final.
          </p>
        </section>

        {/* Tiers de Inversión - 5 Niveles */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Opciones Disponibles</h3>
            <span className="text-[9px] font-bold text-slate-400 uppercase">Valores en Pesos (COP)</span>
          </div>

          <div className="grid gap-4">
            {project.tiers?.map((tier, index) => (
              <div 
                key={tier.id}
                onClick={() => setSelectedTier(tier)}
                className={`p-6 rounded-[2rem] border-2 transition-all cursor-pointer relative overflow-hidden ${
                  selectedTier?.id === tier.id 
                    ? 'border-emerald-500 bg-emerald-50/50 ring-4 ring-emerald-100' 
                    : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nivel {index + 1}: {tier.name}</p>
                    <p className="text-2xl font-black text-slate-900">${tier.amount.toLocaleString()}</p>
                  </div>
                  {selectedTier?.id === tier.id && (
                    <div className="text-emerald-600 animate-in zoom-in">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-100/50 flex justify-between items-center">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Rédito Est.</p>
                    <p className="text-sm font-black text-emerald-600">+${tier.estimatedReturn.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Ciclo</p>
                    <p className="text-sm font-black text-slate-800">{tier.cycleMonths} Meses</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Respaldo y Garantías */}
        <section className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-8">Respaldo REVERDECER</h3>
          <div className="space-y-8">
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-black uppercase">Póliza Agropecuaria</p>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">Cobertura total contra plagas, granizo y eventos climáticos extremos.</p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Landmark className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-black uppercase">Garantía en Activo Fijo</p>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">Su inversión está respaldada por la propiedad del cultivo y la infraestructura técnica.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer de Acción Fijo */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-white/95 backdrop-blur-xl border-t border-slate-100 flex flex-col gap-3 max-w-md mx-auto z-[80] shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
        <button 
          onClick={() => selectedTier && onInvest(selectedTier.amount)}
          disabled={!selectedTier}
          className={`w-full py-5 rounded-[2.5rem] font-black text-sm flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 ${
            selectedTier 
              ? 'bg-slate-900 text-white shadow-slate-200 hover:bg-emerald-600' 
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          PROCEDER A LA INVERSIÓN <ChevronRight className="w-5 h-5" />
        </button>
        <button 
          onClick={onBack}
          className="w-full bg-white text-slate-400 py-3 rounded-[2.5rem] font-black text-[10px] uppercase flex items-center justify-center gap-2 hover:text-slate-600 transition-colors"
        >
          Regresar al Portafolio
        </button>
      </div>
    </div>
  );
};

export default AgroProjectDetail;
