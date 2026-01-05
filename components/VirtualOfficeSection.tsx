
import React, { useState, useEffect } from 'react';
import { 
  Trees, Sprout, Zap, MapPin, TrendingUp, ArrowUpRight, ChevronRight, 
  DollarSign, Activity, BadgeCheck, Users, Share2, Wallet, Calendar, 
  Eye, Sparkles, BrainCircuit, BarChart3, Calculator
} from 'lucide-react';
import { UserProfile, ActiveInvestment } from '../types';
import { getPortfolioInsights } from '../services/geminiService';

interface VirtualOfficeSectionProps {
  user: UserProfile;
  investments: ActiveInvestment[];
}

const VirtualOfficeSection: React.FC<VirtualOfficeSectionProps> = ({ user, investments }) => {
  const [activeTab, setActiveTab] = useState<'Inversiones' | 'Distribuidor'>('Inversiones');
  const [aiInsight, setAiInsight] = useState<string>("Analizando tu impacto...");
  const [calcSales, setCalcSales] = useState<number>(100);

  useEffect(() => {
    getPortfolioInsights(investments).then(setAiInsight);
  }, [investments]);

  const totalEarnings = investments.reduce((acc, inv) => acc + (inv.earningsThisMonth || 0), 0);

  const getHarvestStage = (progress: number) => {
    if (progress < 25) return "Siembra";
    if (progress < 50) return "Crecimiento";
    if (progress < 85) return "Floración";
    return "Maduración";
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-32">
      {/* Perfil Header Premium */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl border border-white/10">
        <div className="absolute top-0 right-0 p-4 opacity-[0.03] rotate-12">
          <Wallet className="w-64 h-64 text-white" />
        </div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-xl border-2 border-white/20">
              <span className="text-xl font-black">{user.name.charAt(0)}</span>
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">{user.name}</h2>
              <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">ID: {user.idNumber}</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
            <BadgeCheck className="w-6 h-6 text-emerald-400" />
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="mt-8 bg-gradient-to-r from-emerald-500/20 to-indigo-500/20 backdrop-blur-xl p-5 rounded-[2rem] border border-white/10 flex gap-4 items-center">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse">
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-[10px] font-bold text-slate-200 leading-relaxed italic">
            "IA Insight: {aiInsight}"
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-white/5 border border-white/10 p-5 rounded-[2rem]">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Réditos Mes</p>
            <p className="text-2xl font-black text-emerald-400">${(totalEarnings/1000).toFixed(1)}k</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-5 rounded-[2rem]">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Token RVC</p>
            <p className="text-2xl font-black text-white">450k</p>
          </div>
        </div>
      </section>

      {/* Tabs Switch */}
      <div className="flex bg-slate-200/50 backdrop-blur-sm p-1.5 rounded-full max-w-xs mx-auto border border-white">
        <button 
          onClick={() => setActiveTab('Inversiones')}
          className={`flex-1 py-3 rounded-full text-[10px] font-black uppercase transition-all flex items-center justify-center gap-2 ${activeTab === 'Inversiones' ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-400'}`}
        >
          <BarChart3 className="w-4 h-4" /> Portafolio
        </button>
        <button 
          onClick={() => setActiveTab('Distribuidor')}
          className={`flex-1 py-3 rounded-full text-[10px] font-black uppercase transition-all flex items-center justify-center gap-2 ${activeTab === 'Distribuidor' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200' : 'text-slate-400'}`}
        >
          <BadgeCheck className="w-4 h-4" /> Partner
        </button>
      </div>

      {activeTab === 'Inversiones' ? (
        <div className="space-y-6">
          {investments.map(inv => (
            <div key={inv.id} className="bg-white rounded-[2.5rem] p-7 custom-shadow border border-slate-100 group">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${
                    inv.category === 'Forestal' ? 'bg-green-600 text-white' : 
                    inv.category === 'Solar' ? 'bg-amber-500 text-slate-900' : 
                    'bg-emerald-500 text-white'
                  }`}>
                    {inv.category === 'Forestal' ? <Trees /> : inv.category === 'Solar' ? <Zap /> : <Sprout />}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 uppercase tracking-tight">{inv.projectName}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Activo desde {inv.startDate}</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                </div>
              </div>

              {inv.category === 'Agro' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fase Actual</p>
                      <p className="text-lg font-black text-slate-800">{getHarvestStage(inv.harvestProgress || 0)}</p>
                    </div>
                    <p className="text-2xl font-black text-emerald-600">{inv.harvestProgress}%</p>
                  </div>
                  <div className="h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-50 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-emerald-500 animate-pulse"></div>
                    <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{ width: `${inv.harvestProgress}%` }}></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <p className="text-[8px] font-black text-slate-400 uppercase">Proyectado</p>
                      <p className="text-sm font-black text-slate-800">${inv.pendingReturn?.toLocaleString()}</p>
                    </div>
                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                      <p className="text-[8px] font-black text-emerald-600 uppercase">Estado</p>
                      <p className="text-sm font-black text-emerald-800">Saludable</p>
                    </div>
                  </div>
                </div>
              )}

              {inv.category === 'Solar' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100">
                    <div className="flex items-center gap-2 mb-2">
                       <Activity className="w-4 h-4 text-amber-600" />
                       <span className="text-[9px] font-black text-amber-900/40 uppercase">Generación</span>
                    </div>
                    <p className="text-2xl font-black text-amber-900">{inv.monthlyGenerationKwh}<span className="text-xs ml-1">kWh</span></p>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-[2rem] text-white">
                    <div className="flex items-center gap-2 mb-2">
                       <DollarSign className="w-4 h-4 text-emerald-400" />
                       <span className="text-[9px] font-bold text-slate-500 uppercase">Ganancia</span>
                    </div>
                    <p className="text-2xl font-black text-white">${inv.earningsThisMonth?.toLocaleString()}</p>
                  </div>
                </div>
              )}

              {inv.category === 'Forestal' && (
                <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase">Ubicación Activa</p>
                      <p className="text-sm font-bold text-slate-800">{inv.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Árboles</p>
                    <p className="text-3xl font-black text-slate-900">{inv.treesCount}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
          {/* Dashboard de Ventas */}
          <section className="bg-indigo-900 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Users className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                  <Calculator className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black">Simulador Partner</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-[10px] font-black text-indigo-300 uppercase">Unidades a vender/mes</span>
                    <span className="text-lg font-black">{calcSales}</span>
                  </div>
                  <input 
                    type="range" min="1" max="1000" value={calcSales} 
                    onChange={(e) => setCalcSales(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-indigo-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                </div>
                
                <div className="bg-white/10 p-6 rounded-[2rem] border border-white/10 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-indigo-300 uppercase">Comisión Estimada</p>
                    <p className="text-3xl font-black text-emerald-400">${(calcSales * 15000).toLocaleString()}</p>
                  </div>
                  <ArrowUpRight className="w-8 h-8 text-emerald-400" />
                </div>
              </div>
            </div>
          </section>

          {/* Links de Promoción Rápidos */}
          <div className="grid gap-4">
            <button className="bg-white p-7 rounded-[2.5rem] custom-shadow border border-slate-100 flex items-center justify-between group">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                  <Share2 className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-slate-800 uppercase tracking-tight">Kit de Marketing</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Imágenes y Videos para Redes</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600" />
            </button>
            
            <button className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <BrainCircuit className="w-24 h-24" />
              </div>
              <div className="relative z-10 flex flex-col gap-4">
                <BadgeCheck className="w-10 h-10 text-emerald-400" />
                <div>
                  <p className="text-2xl font-black leading-tight">Tu Negocio Verde</p>
                  <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mt-1">Nivel: Diamante • 25% Com.</p>
                </div>
                <div className="mt-4 bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                   <code className="text-[10px] font-bold">ref_{user.idNumber}_rev</code>
                   <button className="bg-emerald-500 text-slate-900 p-2 rounded-lg"><Share2 className="w-4 h-4" /></button>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VirtualOfficeSection;
