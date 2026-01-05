
import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { 
  ArrowLeft, 
  MapPin, 
  Zap, 
  Trees, 
  Sprout, 
  TrendingUp, 
  Leaf, 
  Users, 
  Info,
  ChevronRight,
  X,
  Building2,
  User,
  ShieldCheck
} from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onConfirmInvestment: (amount: number) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, onConfirmInvestment }) => {
  const isForest = project.category === 'Forestal';
  const isDirectCorp = project.id.includes('corp');
  
  const [isCompany, setIsCompany] = useState(isDirectCorp);
  const [treeCount, setTreeCount] = useState(isDirectCorp ? 100 : 1);
  
  const Icon = project.category === 'Solar' ? Zap : isForest ? Trees : Sprout;
  
  const treeCost = isCompany ? 300000 : 100000;
  const investAmount = treeCount * treeCost;
  const co2Saved = (treeCount * 22).toFixed(0); 

  // Configuración de límites del contador
  const minVal = isCompany ? 100 : 1;
  const maxVal = isCompany ? 10000 : 100;

  useEffect(() => {
    if (isCompany && treeCount < 100) setTreeCount(100);
    if (!isCompany && treeCount > 100) setTreeCount(1);
  }, [isCompany]);

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto animate-in slide-in-from-right duration-500">
      <div className="relative h-80">
        <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white z-20"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="absolute bottom-8 left-8 right-8 text-white">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-emerald-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg">
              <Icon className="w-3 h-3" /> {project.category}
            </span>
          </div>
          <h1 className="text-3xl font-black tracking-tighter mb-1">{project.name}</h1>
          <div className="flex items-center gap-1 text-sm opacity-80 font-medium">
            <MapPin className="w-4 h-4 text-emerald-400" /> {project.location}
          </div>
        </div>
      </div>

      <div className="p-8 space-y-10">
        {/* Selector de Tipo de Inversión */}
        {isForest && (
          <div className="flex bg-slate-100 p-2 rounded-[2rem] gap-2">
            <button 
              onClick={() => setIsCompany(false)}
              className={`flex-1 py-4 rounded-[1.5rem] flex items-center justify-center gap-2 transition-all ${!isCompany ? 'bg-white text-slate-900 shadow-md font-black' : 'text-slate-400 font-bold'}`}
            >
              <User className="w-4 h-4" /> <span className="text-[10px] uppercase">Particular</span>
            </button>
            <button 
              onClick={() => setIsCompany(true)}
              className={`flex-1 py-4 rounded-[1.5rem] flex items-center justify-center gap-2 transition-all ${isCompany ? 'bg-emerald-600 text-white shadow-lg font-black' : 'text-slate-400 font-bold'}`}
            >
              <Building2 className="w-4 h-4" /> <span className="text-[10px] uppercase">Empresa</span>
            </button>
          </div>
        )}

        {/* Investment Simulator */}
        <section className={`p-8 rounded-[3rem] text-white relative overflow-hidden shadow-2xl transition-colors duration-500 ${isCompany ? 'bg-emerald-950' : 'bg-slate-900'}`}>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
          
          <div className="flex justify-between items-center mb-10">
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
               <Info className="w-4 h-4 text-emerald-500" /> Simulador {isCompany ? 'Corporativo' : 'Individual'}
             </h3>
             <span className="text-[10px] font-black bg-white/10 px-3 py-1 rounded-full text-emerald-400">
               ${treeCost.toLocaleString()} c/u
             </span>
          </div>
          
          <div className="space-y-10">
            <div className="flex flex-col items-center gap-2">
               <div className="flex items-baseline gap-2">
                 <span className="text-6xl font-black text-white tracking-tighter transition-all">{treeCount.toLocaleString()}</span>
                 <span className="text-xs font-black text-emerald-500 uppercase">Árboles</span>
               </div>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Inversión {isCompany ? 'de gran escala' : 'personal'}</p>
            </div>

            <div className="space-y-4">
              <input 
                type="range" 
                min={minVal} 
                max={maxVal} 
                step={isCompany ? 10 : 1}
                value={treeCount}
                onChange={(e) => setTreeCount(parseInt(e.target.value))}
                className={`w-full h-3 rounded-lg appearance-none cursor-pointer ${isCompany ? 'accent-emerald-400' : 'accent-emerald-600'} bg-white/10`}
              />
              <div className="flex justify-between px-2">
                <span className="text-[9px] font-black text-slate-500 uppercase">{minVal.toLocaleString()}</span>
                <span className="text-[9px] font-black text-slate-500 uppercase">{maxVal.toLocaleString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10">
              <div className="bg-white/5 p-5 rounded-[2rem] border border-white/5">
                <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Total Inversión</p>
                <p className="text-xl font-black text-white">${investAmount.toLocaleString()}</p>
              </div>
              <div className="bg-white/5 p-5 rounded-[2rem] border border-white/5">
                <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Impacto CO2/año</p>
                <p className="text-xl font-black text-emerald-400">{co2Saved.toLocaleString()} <span className="text-[10px]">KG</span></p>
              </div>
            </div>

            {isCompany && (
              <div className="bg-emerald-500/10 p-5 rounded-[2rem] border border-emerald-500/20 flex items-center gap-4">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <div>
                  <p className="text-[10px] font-black text-emerald-400 uppercase">Beneficio Tributario Est.</p>
                  <p className="text-sm font-bold text-white">Deducción de ${(investAmount * 0.25).toLocaleString()} en Renta</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Action Buttons */}
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-lg border-t border-slate-100 space-y-3 max-w-md mx-auto z-50">
          <button 
            className="w-full bg-slate-900 text-white py-5 rounded-[2.5rem] font-black text-sm flex items-center justify-center gap-3 shadow-xl hover:bg-emerald-600 transition-all active:scale-95"
            onClick={() => onConfirmInvestment(investAmount)}
          >
            CONFIRMAR PARTICIPACIÓN <ChevronRight className="w-5 h-5" />
          </button>
          <button 
            onClick={onBack}
            className="w-full bg-white text-slate-400 py-2 rounded-[2.5rem] font-black text-[10px] uppercase flex items-center justify-center gap-2 hover:text-slate-600 transition-all"
          >
            Explorar otros proyectos
          </button>
        </div>
        
        <div className="h-40"></div>
      </div>
    </div>
  );
};

export default ProjectDetail;
