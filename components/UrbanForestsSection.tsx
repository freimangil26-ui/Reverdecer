
import React from 'react';
import { Project } from '../types';
import { Building2, Trees, ArrowRight, CheckCircle2, Leaf, MapPin, Globe, Sparkles } from 'lucide-react';

interface UrbanForestsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const UrbanForestsSection: React.FC<UrbanForestsSectionProps> = ({ projects, onSelectProject }) => {
  const completedProjects = projects.filter(p => p.isCompleted);
  const activeProjects = projects.filter(p => p.category === 'Forestal' && !p.isCompleted);

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Header Corporativo Premium */}
      <div className="bg-gradient-to-br from-emerald-950 to-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
          <Trees className="w-48 h-48" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/30">
              Acción Climática
            </span>
          </div>
          <h2 className="text-3xl font-black mb-2 tracking-tight">Bosques Urbanos</h2>
          <p className="text-emerald-100/60 text-sm leading-relaxed max-w-[280px]">
            Invierta en sostenibilidad, restaure ecosistemas y reduzca su huella de carbono legalmente.
          </p>
        </div>
      </div>

      {/* NUEVA SECCIÓN: Módulo Empresarial Directo */}
      <section className="space-y-4">
        <div className="bg-white border-2 border-emerald-100 p-8 rounded-[3rem] custom-shadow relative overflow-hidden group hover:border-emerald-500 transition-all cursor-pointer"
             onClick={() => onSelectProject({...activeProjects[0], id: 'f1-corp'})}>
          <div className="absolute -right-6 -bottom-6 opacity-[0.05] group-hover:scale-110 transition-transform">
             <Building2 className="w-40 h-40 text-emerald-900" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 leading-none">Inversión Empresarial</h3>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-1">Módulo para Grandes Contribuyentes</p>
              </div>
            </div>
            
            <p className="text-sm font-medium text-slate-500 leading-relaxed">
              Plan de reforestación corporativa a gran escala. Incluye mantenimiento por 4 años y beneficios tributarios según Ley 1955.
            </p>

            <div className="flex items-center justify-between pt-2">
              <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase">Capacidad</p>
                <p className="text-sm font-black text-slate-800">100 - 10,000 Árboles</p>
              </div>
              <button className="bg-slate-900 text-white px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl">
                Simular Inversión <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Proyectos Activos */}
      <section className="space-y-4">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-xl font-black text-slate-800">Proyectos Disponibles</h3>
          <span className="text-[10px] font-black text-emerald-600 uppercase">Persona Natural</span>
        </div>
        
        {activeProjects.map(project => (
          <div 
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="bg-white p-6 rounded-[2.5rem] custom-shadow border border-slate-100 group cursor-pointer hover:border-emerald-300 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm">
                  <img src={project.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-black text-slate-800 text-lg leading-tight">{project.name}</h4>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase mt-1">
                    <MapPin className="w-3 h-3" /> {project.location}
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
            <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-tight">Participación desde 1 árbol disponible</p>
            </div>
          </div>
        ))}
      </section>

      {/* Casos de Éxito Corporativos */}
      <section className="space-y-6">
        <h3 className="text-xl font-black text-slate-800 px-2">Empresas con Propósito</h3>
        <div className="grid grid-cols-1 gap-4 px-2">
          {completedProjects.map(project => (
            <div key={project.id} className="bg-white border border-slate-100 p-5 rounded-3xl flex items-center gap-5 custom-shadow">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                 <Building2 className="w-7 h-7 text-slate-300" />
              </div>
              <div className="flex-grow">
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">{project.name}</h4>
                <p className="text-[9px] font-bold text-emerald-600 uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Bosque Establecido
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-black text-slate-800">Socio Diamante</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default UrbanForestsSection;
