
import React from 'react';
import { Project } from '../types';
// Fixed missing ArrowRight import
import { MapPin, TrendingUp, ShieldCheck, Zap, Trees, Sprout, ChevronRight, Globe, Construction, ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onInvest: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onInvest }) => {
  const isAgro = project.category === 'Agro';
  const isSolar = project.category === 'Solar';
  const isForest = project.category === 'Forestal';
  const isFuture = project.category === 'Future';
  
  const Icon = isSolar ? Zap : isForest ? Trees : isFuture ? Construction : Sprout;

  const getGradient = () => {
    if (isSolar) return 'from-amber-500/10 to-transparent';
    if (isForest) return 'from-emerald-500/10 to-transparent';
    if (isAgro) return 'from-green-500/10 to-transparent';
    return 'from-slate-500/10 to-transparent';
  };

  return (
    <div className="bg-white rounded-[3rem] overflow-hidden custom-shadow border border-slate-100 transition-all hover:scale-[1.02] active:scale-[0.98] group">
      <div className="relative h-56 bg-slate-200">
        <img src={project.image} alt={project.name} className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isFuture ? 'grayscale group-hover:grayscale-0' : ''}`} />
        <div className={`absolute inset-0 bg-gradient-to-t ${getGradient()}`}></div>
        
        <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-xl px-4 py-2 rounded-full flex items-center gap-2 shadow-xl border border-white/20">
          <Icon className={`w-4 h-4 ${isSolar ? 'text-amber-500' : isFuture ? 'text-slate-600' : 'text-emerald-600'}`} />
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-[0.1em]">
            {isFuture ? 'Próximamente' : isForest ? 'Santuario Forestal' : project.category}
          </span>
        </div>

        {!isAgro && !isFuture && (
          <div className="absolute bottom-5 left-5 flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-[10px] font-black uppercase tracking-widest border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            {project.location}
          </div>
        )}
      </div>
      
      <div className="p-8">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-black text-2xl text-slate-900 tracking-tighter leading-none group-hover:text-emerald-600 transition-colors">
              {project.name}
            </h3>
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${isSolar ? 'text-amber-500' : 'text-emerald-500'}`}>
              {isAgro ? 'Activos de Exportación' : isSolar ? 'Soberanía Energética' : isForest ? 'Reforestación Activa' : 'Fase de Planeación'}
            </p>
          </div>
          <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100 text-center">
            <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">ROI</span>
            <span className={`font-black text-lg ${isSolar ? 'text-amber-600' : 'text-emerald-600'}`}>{project.roi}</span>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className={`p-6 rounded-[2rem] border-2 border-dashed flex items-center justify-between ${
            isSolar ? 'bg-amber-50 border-amber-200' : 
            isForest ? 'bg-emerald-50 border-emerald-200' : 
            isFuture ? 'bg-slate-50 border-slate-200' : 
            'bg-green-50 border-green-200'
          }`}>
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSolar ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'}`}>
                {isSolar ? <Zap className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Inversión Mínima</p>
                <p className="text-sm font-black text-slate-900">${project.minInvestment.toLocaleString()}</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
          </div>
          
          <button 
            onClick={() => onInvest(project.id)}
            className={`w-full py-5 rounded-[2.5rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-2xl ${
              isSolar ? 'bg-amber-500 text-slate-900 shadow-amber-900/10' : 
              isForest ? 'bg-emerald-600 text-white shadow-emerald-900/10' : 
              'bg-slate-900 text-white shadow-slate-900/10'
            } hover:scale-[1.02] active:scale-95`}
          >
            Analizar Oportunidad <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
