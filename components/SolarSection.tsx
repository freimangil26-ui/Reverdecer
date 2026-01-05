
import React from 'react';
import { Project } from '../types';
import { Play, Zap, TrendingUp, ChevronRight, Activity, Globe } from 'lucide-react';

interface SolarSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const SolarSection: React.FC<SolarSectionProps> = ({ projects, onSelectProject }) => {
  const solarProjects = projects.filter(p => p.category === 'Solar');

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Video de Energía del Futuro - Amarillo */}
      <section className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] bg-amber-600 shadow-2xl shadow-amber-900/20">
        <div className="aspect-video w-full bg-slate-800 relative">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-24 h-24 bg-amber-500/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform z-10">
                <Play className="w-10 h-10 text-white fill-current ml-1" />
             </div>
             <img 
               src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=1200" 
               className="w-full h-full object-cover opacity-60"
               alt="Aérea Granja Solar"
             />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-amber-950 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
            <span className="text-[10px] font-black text-amber-400 uppercase tracking-[0.3em] mb-2 block">Energía Limpia</span>
            <h2 className="text-4xl font-black text-white tracking-tighter">Granja Solar Comunitaria</h2>
            <p className="text-amber-200/60 text-xs mt-1 font-medium">Rentabilice la luz solar del país</p>
          </div>
        </div>
      </section>

      {/* Grid de Stats Eléctricas */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-900 p-6 rounded-[2rem] text-white border border-white/5">
          <Activity className="w-5 h-5 text-amber-500 mb-3" />
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Capacidad Total</p>
          <p className="text-2xl font-black">2.4 <span className="text-xs text-amber-400">MWp</span></p>
        </div>
        <div className="bg-slate-900 p-6 rounded-[2rem] text-white border border-white/5">
          <Globe className="w-5 h-5 text-amber-500 mb-3" />
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Inversores</p>
          <p className="text-2xl font-black">450+</p>
        </div>
      </div>

      {/* Catálogo de Granjas Disponibles */}
      <section className="space-y-6">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Granjas Activas</h3>
          <span className="text-[10px] font-black text-amber-600 uppercase">Seleccione Proyecto</span>
        </div>
        
        <div className="grid gap-6">
          {solarProjects.map(project => (
            <div 
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-white rounded-[2.5rem] p-6 custom-shadow border border-slate-100 flex items-center gap-6 group hover:border-amber-300 transition-all cursor-pointer active:scale-95"
            >
              <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-lg shadow-slate-200 ring-4 ring-slate-50 flex-shrink-0">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                   <Zap className="w-3 h-3 text-amber-500" />
                   <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{project.location}</span>
                </div>
                <h4 className="text-lg font-black text-slate-800 leading-tight mb-1">{project.name}</h4>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-green-600" />
                    <span className="text-xs font-black text-green-600">{project.roi}</span>
                  </div>
                  <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">Generación inmediata</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-900 transition-all shadow-sm">
                <ChevronRight className="w-6 h-6" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SolarSection;
