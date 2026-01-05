
import React from 'react';
import { Project } from '../types';
import { Construction, ArrowRight, MapPin, TrendingUp, Lightbulb, Zap, Fish } from 'lucide-react';

interface FutureProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const FutureProjectsSection: React.FC<FutureProjectsSectionProps> = ({ projects, onSelectProject }) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Header Industrial Gris */}
      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-20">
           <img 
             src="https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1200" 
             className="w-full h-full object-cover grayscale" 
             alt="Fondo planos" 
           />
        </div>
        <div className="relative z-10">
          <span className="bg-slate-500/30 text-slate-300 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-slate-500/30">
            Fase de Desarrollo Técnico
          </span>
          <h2 className="text-3xl font-black mt-4 mb-2 tracking-tight">Proyectos Futuros</h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-[250px] font-medium">
            Nuevas fronteras de inversión en movilidad eléctrica y acuicultura tecnificada.
          </p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-xl font-black text-slate-800 tracking-tight">Nuevos Proyectos en Desarrollo</h3>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">En Construcción</span>
        </div>
        
        <div className="grid gap-6">
          {projects.map(project => (
            <div key={project.id} onClick={() => onSelectProject(project)} className="bg-white rounded-[2.5rem] overflow-hidden custom-shadow border border-slate-100 group cursor-pointer hover:border-slate-300 transition-all active:scale-95 shadow-sm">
              <div className="relative h-44">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors"></div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm border border-slate-100">
                  {project.id === 'p1' ? <Zap className="w-3.5 h-3.5 text-slate-600" /> : <Fish className="w-3.5 h-3.5 text-slate-600" />}
                  <span className="text-[9px] font-black text-slate-800 uppercase tracking-widest">Fase de Maqueta</span>
                </div>
              </div>

              <div className="p-7">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-black text-slate-800 leading-tight">{project.name}</h4>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-tight">
                      <MapPin className="w-3 h-3" /> {project.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">ROI Proyectado</p>
                    <p className="text-lg font-black text-slate-900">{project.roi}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">{project.description}</p>
                <button className="w-full bg-slate-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors shadow-lg">
                  Ver Oportunidad <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-slate-100 p-8 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center text-center space-y-4">
         <Construction className="w-12 h-12 text-slate-400" />
         <div>
           <h4 className="text-sm font-black uppercase text-slate-800 tracking-tight">Próxima Apertura de Capital</h4>
           <p className="text-[11px] text-slate-400 font-medium mt-1 leading-relaxed">
             Suscríbase para recibir los planos técnicos y contratos de preventa exclusiva de estos proyectos.
           </p>
         </div>
         <button className="text-[10px] font-black text-slate-900 uppercase tracking-widest underline decoration-2 underline-offset-4">Notificarme Lanzamiento</button>
      </div>
    </div>
  );
};

export default FutureProjectsSection;
