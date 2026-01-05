
import React from 'react';
import { Project } from '../types';
import { Play, Sprout, TrendingUp, ChevronRight, ShieldCheck, Globe, MapPin } from 'lucide-react';

interface AgroSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const AgroSection: React.FC<AgroSectionProps> = ({ projects, onSelectProject }) => {
  const agroProjects = projects.filter(p => p.category === 'Agro');

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Video General de Inversión Agro */}
      <section className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] bg-slate-900 shadow-2xl shadow-emerald-900/20">
        <div className="aspect-video w-full bg-slate-800 relative">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-24 h-24 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform z-10">
                <Play className="w-10 h-10 text-white fill-current ml-1" />
             </div>
             <img 
               src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=1200" 
               className="w-full h-full object-cover opacity-60"
               alt="Aérea drone cultivos tecnificados"
             />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
            <span className="text-[10px] font-black text-green-400 uppercase tracking-[0.3em] mb-2 block">Presentación Institucional</span>
            <h2 className="text-4xl font-black text-white tracking-tighter">Cómo Invertir en el Campo</h2>
            <p className="text-white/60 text-xs mt-1 font-medium italic">Vea nuestro video explicativo general</p>
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex items-center gap-6 border border-white/5">
        <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-900/40">
          <Globe className="w-7 h-7 text-slate-900" />
        </div>
        <div>
          <h4 className="text-sm font-black uppercase tracking-tight">Portafolio Agro-Exportador</h4>
          <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
            Gestión integral desde la siembra hasta el puerto. Rentabilidad basada en activos reales y ciclos biológicos de cultivos certificados.
          </p>
        </div>
      </div>

      {/* Catálogo de Cultivos Activos */}
      <section className="space-y-6">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Cultivos Activos</h3>
          <span className="text-[10px] font-black text-green-600 uppercase">Seleccione un cultivo</span>
        </div>
        
        <div className="grid gap-6">
          {agroProjects.map(project => (
            <div 
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-white rounded-[2.5rem] p-6 custom-shadow border border-slate-100 flex items-center gap-6 group hover:border-green-300 transition-all cursor-pointer active:scale-95"
            >
              <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-lg shadow-slate-200 ring-4 ring-slate-50 flex-shrink-0">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                   <Sprout className="w-3 h-3 text-green-600" />
                   <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{project.location}</span>
                </div>
                <h4 className="text-lg font-black text-slate-800 leading-tight mb-1">{project.name}</h4>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-green-600" />
                    <span className="text-xs font-black text-green-600">{project.roi}</span>
                  </div>
                  <span className="text-[9px] font-bold text-slate-300 uppercase">Gestión de Exportación</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                <ChevronRight className="w-6 h-6" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AgroSection;
