
import React, { useState, useEffect } from 'react';
import { ImpactData, NavItem, Project, UserProfile, ActiveInvestment } from './types';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import UrbanForestsSection from './components/UrbanForestsSection';
import DocumentsSection from './components/DocumentsSection';
import AgroSection from './components/AgroSection';
import SolarSection from './components/SolarSection';
import FutureProjectsSection from './components/FutureProjectsSection';
import DistributorSection from './components/DistributorSection';
import VirtualOfficeSection from './components/VirtualOfficeSection';
import AgroProjectDetail from './components/AgroProjectDetail';
import SolarProjectDetail from './components/SolarProjectDetail';
import InvestmentPaymentModal from './components/ForestryInvestmentModal';
import ProfileModal from './components/ProfileModal';
import BottomNav from './components/BottomNav';
import { 
  ArrowUpRight,
  Trees,
  Building2,
  Leaf,
  ChevronLeft,
  Sprout,
  Zap,
  ChevronRight,
  Construction,
  BadgeCheck,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';

const MOCK_PROJECTS: Project[] = [
  {
    id: 'f1',
    name: 'Bosques Urbanos',
    category: 'Forestal',
    roi: 'Beneficio Fiscal',
    location: 'Cota, Cundinamarca',
    goal: 100000000,
    raised: 60000000,
    minInvestment: 5000000,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
    description: 'Restaura el pulmón de la zona industrial. Incluye 3,000 árboles, senderos polinizadores y señalética educativa.'
  },
  {
    id: 's1',
    name: 'Granja Solar Comunitaria',
    category: 'Solar',
    roi: '14% - 18% E.A.',
    location: 'Riohacha, Colombia',
    goal: 2000000000,
    raised: 1200000000,
    minInvestment: 15000000,
    capacityKwp: 500,
    panelsCount: 1200,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800',
    description: 'Proyecto de generación fotovoltaica a gran escala en una de las zonas con mayor irradiación del continente.',
    tiers: [
      { id: 's-t1', name: 'Módulo de 10 Paneles', amount: 15000000, estimatedReturn: 17500000, cycleMonths: 12, energyYield: '8,500 KWh/año', description: 'Ideal para diversificación personal de activos.' }
    ]
  },
  {
    id: 'a1',
    name: 'Granadilla de Exportación',
    category: 'Agro',
    roi: '18% - 22% E.A.',
    location: 'Huila, Colombia',
    goal: 500000000,
    raised: 150000000,
    minInvestment: 2000000,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800', 
    description: 'Inversión en cultivo tecnificado de Granadilla bajo estándares Global GAP para el mercado europeo.',
    tiers: [
      { id: 'a1-t1', name: 'Kit de Siembra', amount: 2000000, estimatedReturn: 2450000, cycleMonths: 14, description: 'Inversión inicial en insumos y plántulas.' },
      { id: 'a1-t2', name: 'Módulo de Cultivo', amount: 5000000, estimatedReturn: 6200000, cycleMonths: 14, description: 'Participación en media hectárea tecnificada.' },
      { id: 'a1-t3', name: 'Lote Productivo', amount: 15000000, estimatedReturn: 18800000, cycleMonths: 12, description: 'Inversión en fase de primera cosecha.' },
      { id: 'a1-t4', name: 'Carga de Exportación', amount: 40000000, estimatedReturn: 51200000, cycleMonths: 12, description: 'Financiamiento de logística internacional.' },
      { id: 'a1-t5', name: 'Socio de Operación', amount: 100000000, estimatedReturn: 132000000, cycleMonths: 10, description: 'Inversión en cadena de frío y empaque.' }
    ]
  },
  {
    id: 'a2',
    name: 'Aguacate Hass Premium',
    category: 'Agro',
    roi: '20% - 25% E.A.',
    location: 'Antioquia, Colombia',
    goal: 800000000,
    raised: 400000000,
    minInvestment: 5000000,
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800', 
    description: 'Proyecto de reforestación frutal con Aguacate Hass de alta densidad para mercados de USA y Asia.',
    tiers: [
      { id: 'a2-t1', name: 'Kit de Injerto', amount: 5000000, estimatedReturn: 6300000, cycleMonths: 18, description: 'Inicio en vivero certificado.' },
      { id: 'a2-t2', name: 'Árbol en Producción', amount: 10000000, estimatedReturn: 12800000, cycleMonths: 18, description: 'Mantenimiento de árboles en fase 2.' },
      { id: 'a2-t3', name: 'Módulo Agroindustrial', amount: 30000000, estimatedReturn: 39500000, cycleMonths: 16, description: 'Tecnología de riego y monitoreo.' },
      { id: 'a2-t4', name: 'Contenedor Exportador', amount: 80000000, estimatedReturn: 108000000, cycleMonths: 14, description: 'Derechos de comercialización externa.' },
      { id: 'a2-t5', name: 'Finca Estratégica', amount: 250000000, estimatedReturn: 350000000, cycleMonths: 12, description: 'Inversión en infraestructura de post-cosecha.' }
    ]
  },
  {
    id: 'p1',
    name: 'Estación de Carga Eléctrica',
    category: 'Future',
    roi: '20% - 24% E.A.',
    location: 'Medellín, Colombia',
    goal: 1500000000,
    raised: 0,
    minInvestment: 50000000,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800',
    description: 'Infraestructura de carga ultra-rápida para vehículos eléctricos en corredores viales estratégicos.'
  },
  {
    id: 'p2',
    name: 'Piscicultura Tecnificada',
    category: 'Future',
    roi: '25% - 30% E.A.',
    location: 'Tolima, Colombia',
    goal: 1200000000,
    raised: 0,
    minInvestment: 30000000,
    image: 'https://images.unsplash.com/photo-1524147023055-59492233cec4?auto=format&fit=crop&q=80&w=800',
    description: 'Producción circular de Tilapia y Trucha con sistemas de recirculación de agua (RAS) de alta eficiencia.'
  },
  {
    id: 'fut-main',
    name: 'Proyectos Futuros',
    category: 'Future',
    roi: 'Variable',
    location: 'Múltiples Sedes',
    goal: 0,
    raised: 0,
    minInvestment: 0,
    image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800', 
    description: 'Nuevos proyectos en desarrollo: Movilidad eléctrica y Acuicultura sostenible.'
  }
];

const MOCK_INVESTMENTS: ActiveInvestment[] = [
  {
    id: 'inv1',
    projectId: 'a1',
    projectName: 'Granadilla de Exportación',
    category: 'Agro',
    amount: 15000000,
    startDate: '12 Ene 2024',
    harvestProgress: 65,
    pendingReturn: 3800000,
    earningsThisMonth: 0
  },
  {
    id: 'inv2',
    projectId: 's1',
    projectName: 'Granja Solar Riohacha',
    category: 'Solar',
    amount: 25000000,
    startDate: '05 Feb 2024',
    monthlyGenerationKwh: 450,
    earningsThisMonth: 1250000
  },
  {
    id: 'inv3',
    projectId: 'f1',
    projectName: 'Bosque Noroccidente',
    category: 'Forestal',
    amount: 5000000,
    startDate: '20 Mar 2024',
    treesCount: 50,
    location: 'Cota, Cundinamarca'
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>(NavItem.Home);
  const [viewMode, setViewMode] = useState<'General' | 'Forestry' | 'Agro' | 'Solar' | 'Future' | 'Distributor' | 'Office'>('General');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [data, setData] = useState<ImpactData>({
    treesDonated: 1200,
    solarKwh: 125000,
    agroProgress: 85,
    rvcBalance: 450000000,
    balanceChange: 15.2
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingAmount, setPendingAmount] = useState<number>(0);

  const canGoBack = activeTab !== NavItem.Home || (activeTab === NavItem.Home && viewMode !== 'General');

  const handleBack = () => {
    if (activeTab !== NavItem.Home) {
      setActiveTab(NavItem.Home);
    } else if (viewMode !== 'General') {
      setViewMode('General');
    }
  };

  const startInvestmentFlow = (project: Project, amount: number) => {
    setPendingAmount(amount);
    if (!userProfile) {
      setShowProfileModal(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  const handleProjectSelect = (project: Project) => {
    if (project.id === 'fut-main' || project.id === 'p1' || project.id === 'p2') {
      setViewMode('Future');
    } else if (project.category === 'Agro' && viewMode !== 'Agro') {
      setViewMode('Agro');
    } else if (project.category === 'Forestal' && !project.isCompleted) {
      setSelectedProject(project);
    } else {
      setSelectedProject(project);
    }
  };

  const renderContent = () => {
    if (activeTab === NavItem.Documents) return <DocumentsSection />;
    if (activeTab === NavItem.Profile) {
      if (userProfile) return <VirtualOfficeSection user={userProfile} investments={MOCK_INVESTMENTS} />;
      return <div className="text-center p-10"><button onClick={() => setShowProfileModal(true)} className="bg-slate-900 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest">Ingresar a Oficina</button></div>;
    }
    if (activeTab === NavItem.Projects) {
      return (
        <div className="space-y-6">
          <h2 className="text-2xl font-black px-2 tracking-tight">Oportunidades Globales</h2>
          <div className="grid gap-8">
            {MOCK_PROJECTS.filter(p => p.id !== 'fut-main').map(p => (
              <ProjectCard key={p.id} project={p} onInvest={() => handleProjectSelect(p)} />
            ))}
          </div>
        </div>
      );
    }

    if (viewMode === 'Forestry') return <UrbanForestsSection projects={MOCK_PROJECTS} onSelectProject={handleProjectSelect} />;
    if (viewMode === 'Agro') return <AgroSection projects={MOCK_PROJECTS} onSelectProject={handleProjectSelect} />;
    if (viewMode === 'Solar') return <SolarSection projects={MOCK_PROJECTS} onSelectProject={handleProjectSelect} />;
    if (viewMode === 'Future') return <FutureProjectsSection projects={MOCK_PROJECTS.filter(p => p.id.startsWith('p'))} onSelectProject={handleProjectSelect} />;
    if (viewMode === 'Distributor') return <DistributorSection />;

    return (
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <section className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
           <div className="flex justify-between items-start mb-10">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Capital para Impacto</p>
                <h2 className="text-4xl font-black tracking-tight">${(data.rvcBalance / 1000000).toFixed(0)} <span className="text-green-400 text-lg font-bold uppercase">M</span></h2>
              </div>
              <div className="bg-green-500/20 px-4 py-1.5 rounded-full text-green-400 text-xs font-black flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                {data.balanceChange}%
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 text-center">Ecosistemas Reverdecer</p>
              <div className="grid grid-cols-1 gap-3">
                <button onClick={() => setViewMode('Forestry')} className="bg-white/5 hover:bg-white/10 p-5 rounded-[2rem] flex items-center justify-between group transition-all border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-900/40"><Trees className="w-6 h-6" /></div>
                    <div className="text-left"><p className="text-sm font-black uppercase">Bosques Urbanos</p><p className="text-[10px] text-slate-400 font-bold uppercase">Restaura el Pulmón del Mundo</p></div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-green-400" />
                </button>
                <button onClick={() => setViewMode('Agro')} className="bg-white/5 hover:bg-white/10 p-5 rounded-[2rem] flex items-center justify-between group transition-all border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg shadow-emerald-900/40"><Sprout className="w-6 h-6" /></div>
                    <div className="text-left"><p className="text-sm font-black uppercase">Agro Inversión</p><p className="text-[10px] text-slate-400 font-bold uppercase">Cultivos con Futuro Global</p></div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-emerald-400" />
                </button>
                
                <button onClick={() => setViewMode('Solar')} className="bg-white/5 hover:bg-white/10 p-5 rounded-[2rem] flex items-center justify-between group transition-all border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg shadow-amber-900/40"><Zap className="w-6 h-6" /></div>
                    <div className="text-left"><p className="text-sm font-black uppercase">Granja Solar Comunitaria</p><p className="text-[10px] text-slate-400 font-bold uppercase">Rentabiliza la Energía Limpia</p></div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-amber-400" />
                </button>

                <button onClick={() => setViewMode('Future')} className="relative overflow-hidden group p-5 rounded-[2rem] flex items-center justify-between group transition-all border border-white/5 min-h-[88px]">
                  <img 
                    src="https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800" 
                    className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-40 grayscale transition-all duration-700" 
                    alt="Plano arquitectónico" 
                  />
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px]"></div>
                  <div className="relative flex items-center gap-4 z-10">
                    <div className="w-12 h-12 bg-slate-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-slate-900/60"><Construction className="w-6 h-6" /></div>
                    <div className="text-left">
                      <p className="text-sm font-black uppercase text-white">Proyectos Futuros</p>
                      <p className="text-[10px] text-slate-300 font-bold uppercase">Nuevos proyectos en desarrollo</p>
                    </div>
                  </div>
                  <ChevronRight className="relative w-5 h-5 text-slate-400 group-hover:text-white z-10" />
                </button>

                <button onClick={() => setViewMode('Distributor')} className="bg-indigo-600 hover:bg-indigo-700 p-5 rounded-[2rem] flex items-center justify-between group transition-all border border-white/10 shadow-lg shadow-indigo-900/30">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white"><BadgeCheck className="w-7 h-7" /></div>
                    <div className="text-left">
                      <p className="text-sm font-black uppercase text-white">Distribuidor Certificado</p>
                      <p className="text-[10px] text-indigo-100 font-bold uppercase">Gana comisiones vendiendo cosechas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-indigo-200 group-hover:text-white" />
                </button>
              </div>
            </div>
        </section>
        
        <section className="space-y-6 pb-10">
          <div className="flex justify-between items-end px-2">
             <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Tu Impacto</h3>
             <button onClick={() => setActiveTab(NavItem.Projects)} className="text-[10px] font-black text-green-600 uppercase">Ver Catálogo</button>
          </div>
          <div className="grid gap-6">
            <ProjectCard project={MOCK_PROJECTS[0]} onInvest={() => handleProjectSelect(MOCK_PROJECTS[0])} />
            <ProjectCard project={MOCK_PROJECTS[2]} onInvest={() => setViewMode('Agro')} />
            <ProjectCard project={MOCK_PROJECTS[1]} onInvest={() => setViewMode('Solar')} />
            <ProjectCard project={MOCK_PROJECTS[MOCK_PROJECTS.length-1]} onInvest={() => setViewMode('Future')} />
            
            <div 
              onClick={() => setViewMode('Distributor')}
              className="bg-indigo-50 border-2 border-indigo-100 rounded-[2.5rem] p-8 custom-shadow flex flex-col gap-6 group transition-all hover:border-indigo-300 cursor-pointer overflow-hidden relative"
            >
              <div className="absolute -right-10 -bottom-10 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                <ShoppingBag className="w-48 h-48 text-indigo-900" />
              </div>
              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-900/40">
                    <BadgeCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Oportunidad de Negocio</p>
                    <h4 className="text-xl font-black text-indigo-950 tracking-tight">Distribuidor Certificado</h4>
                  </div>
                </div>
              </div>
              
              <p className="text-sm font-medium text-indigo-900/60 leading-relaxed relative z-10">
                Como inversor, ahora puedes ser distribuidor oficial de nuestra marca. Vende nuestras cosechas frescas y pulpas procesadas de Granadilla, Aguacate y Piña.
              </p>

              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <div className="bg-indigo-200 text-indigo-700 px-3 py-1 rounded-full text-[9px] font-black uppercase">Gana hasta 25% Com.</div>
                </div>
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-indigo-900/30 group-hover:bg-indigo-700 transition-colors">
                  Ver Cosechas <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto min-h-screen pb-32 relative bg-slate-50">
      <div className="fixed inset-0 leaf-bg"></div>

      {showProfileModal && (
        <ProfileModal onClose={() => setShowProfileModal(false)} onComplete={(profile) => {setUserProfile(profile); setShowProfileModal(false); setShowPaymentModal(true);}} />
      )}

      {selectedProject && selectedProject.category === 'Forestal' && !showPaymentModal && (
        <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} onConfirmInvestment={(amt) => startInvestmentFlow(selectedProject, amt)} />
      )}
      {selectedProject && selectedProject.category === 'Agro' && (
        <AgroProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} onInvest={(amt) => startInvestmentFlow(selectedProject, amt)} />
      )}
      {selectedProject && selectedProject.category === 'Solar' && (
        <SolarProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} onInvest={(amt) => startInvestmentFlow(selectedProject, amt)} />
      )}

      {showPaymentModal && selectedProject && (
        <InvestmentPaymentModal project={selectedProject} initialAmount={pendingAmount} onClose={() => {setShowPaymentModal(false); setSelectedProject(null);}} onConfirm={() => {setShowPaymentModal(false); setSelectedProject(null); setActiveTab(NavItem.Profile); alert("Inversión procesada con éxito. Bienvenido a su Oficina Virtual.");}} />
      )}

      <header className="px-6 py-6 flex justify-between items-center bg-white/70 backdrop-blur-lg sticky top-0 z-40 border-b border-slate-100">
        <div className="flex items-center gap-4">
          {canGoBack ? (
            <button onClick={handleBack} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-all"><ChevronLeft className="w-6 h-6" /></button>
          ) : (
            <div className="w-10 h-10 bg-green-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-100"><Leaf className="w-5 h-5 fill-current" /></div>
          )}
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter leading-none uppercase">{activeTab === NavItem.Home ? 'Reverdecer' : activeTab}</h1>
            <p className="text-[9px] font-black text-green-600 uppercase tracking-[0.2em] mt-1">Impact Dashboard</p>
          </div>
        </div>
        <button onClick={() => setActiveTab(NavItem.Profile)} className="relative w-11 h-11 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xl shadow-slate-200 active:scale-95 transition-all">
          <Building2 className="w-5 h-5" /><div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
        </button>
      </header>

      <main className="px-6 pt-6 space-y-10 relative z-10">{renderContent()}</main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;
