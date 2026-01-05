
import React, { useState, useEffect } from 'react';
import { Project, PaymentMilestones } from '../types';
import { 
  CheckCircle2, 
  ShieldCheck, 
  ChevronRight, 
  Building2,
  CreditCard,
  Building,
  Copy,
  Upload,
  ArrowLeft,
  Lock,
  X,
  Trees,
  User,
  Camera,
  Award,
  CalendarCheck,
  Tag,
  FileText,
  BadgeCheck
} from 'lucide-react';

interface InvestmentPaymentModalProps {
  project: Project;
  initialAmount?: number;
  onClose: () => void;
  onConfirm: (amount: number, method: string) => void;
}

const InvestmentPaymentModal: React.FC<InvestmentPaymentModalProps> = ({ project, initialAmount, onClose, onConfirm }) => {
  const [step, setStep] = useState<'profile' | 'simulate' | 'payment'>('profile');
  const [profileType, setProfileType] = useState<'particular' | 'empresarial'>('particular');
  const [treeCount, setTreeCount] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<'transfer' | 'card'>('transfer');

  const treeCost = profileType === 'particular' ? 100000 : 300000;
  const totalAmount = treeCount * treeCost;

  // Límites según requerimiento: Particular 1-100, Empresarial 100+
  const minTrees = profileType === 'particular' ? 1 : 100;
  const maxTrees = profileType === 'particular' ? 100 : 50000; // Representamos "ilimitado" con un tope alto para el slider

  const handleTreeChange = (val: number) => {
    let finalVal = val;
    if (isNaN(finalVal)) finalVal = minTrees;
    
    // Aplicar límites estrictos
    if (finalVal < minTrees) finalVal = minTrees;
    if (profileType === 'particular' && finalVal > 100) finalVal = 100;
    
    setTreeCount(finalVal);
  };

  useEffect(() => {
    setTreeCount(minTrees);
  }, [profileType]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copiado al portapapeles");
  };

  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-xl z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-lg rounded-t-[3rem] sm:rounded-[2.5rem] shadow-2xl animate-in slide-in-from-bottom duration-500 overflow-hidden max-w-lg">
        
        {/* Banner Superior Premium */}
        <div className="bg-emerald-900 p-8 text-white relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Trees className="w-40 h-40" />
          </div>
          <div className="relative z-10 flex items-center gap-4">
            {step !== 'profile' && (
              <button 
                onClick={() => setStep(step === 'payment' ? 'simulate' : 'profile')}
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
            )}
            <div>
              <h2 className="text-2xl font-black mb-1">
                {step === 'profile' ? 'Modalidad de Impacto' : step === 'simulate' ? 'Configurar Donación' : 'Finalizar Gestión'}
              </h2>
              <p className="text-emerald-400 text-[9px] font-black uppercase tracking-[0.2em]">
                {profileType === 'particular' ? 'Donación Individual' : 'Inversión Corporativa Reverdecer'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all z-20"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-8 space-y-8 max-h-[65vh] overflow-y-auto custom-scrollbar">
          
          {/* PASO 0: SELECCIÓN DE PERFIL */}
          {step === 'profile' && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <p className="text-sm font-bold text-slate-500 text-center px-4">Seleccione el tipo de gestión ambiental que desea realizar</p>
              <div className="grid gap-4">
                <button 
                  onClick={() => { setProfileType('particular'); setStep('simulate'); }}
                  className="bg-white border-2 border-slate-100 hover:border-emerald-500 p-6 rounded-[2rem] text-left transition-all hover:shadow-xl group flex items-center gap-5"
                >
                  <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <User className="w-7 h-7" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-black text-slate-800 uppercase tracking-tight">Donación Particular</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">1 a 100 Árboles • $100.000 COP c/u</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-emerald-500" />
                </button>

                <button 
                  onClick={() => { setProfileType('empresarial'); setStep('simulate'); }}
                  className="bg-white border-2 border-slate-100 hover:border-emerald-500 p-6 rounded-[2rem] text-left transition-all hover:shadow-xl group flex items-center gap-5"
                >
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-black text-slate-800 uppercase tracking-tight">Módulo Empresarial</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Desde 100 Árboles • $300.000 COP c/u</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-emerald-500" />
                </button>
              </div>
            </div>
          )}

          {/* PASO 1: SIMULACIÓN SEGÚN PERFIL */}
          {step === 'simulate' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <section className="space-y-6">
                <div className="flex justify-between items-center px-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Número de árboles a sembrar</label>
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                    ${treeCost.toLocaleString()} COP/Árbol
                  </span>
                </div>

                <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex flex-col items-center gap-6 shadow-inner relative overflow-hidden">
                  <div className="flex flex-col items-center gap-4 w-full relative z-10">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => handleTreeChange(treeCount - 1)}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl font-black text-slate-400 border border-slate-200 hover:text-emerald-600 active:scale-90 transition-all shadow-sm"
                      >–</button>
                      <input 
                        type="number"
                        value={treeCount}
                        onChange={(e) => handleTreeChange(parseInt(e.target.value))}
                        className="w-40 bg-transparent text-center text-6xl font-black text-slate-900 tracking-tighter outline-none"
                      />
                      <button 
                        onClick={() => handleTreeChange(treeCount + 1)}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl font-black text-slate-400 border border-slate-200 hover:text-emerald-600 active:scale-90 transition-all shadow-sm"
                      >+</button>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Impacto Forestal</p>
                  </div>
                  
                  <input 
                    type="range" 
                    min={minTrees}
                    max={maxTrees}
                    step={profileType === 'empresarial' ? 10 : 1}
                    value={treeCount}
                    onChange={(e) => handleTreeChange(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 mt-2"
                  />
                  
                  <div className="w-full flex justify-between px-2">
                    <span className="text-[9px] font-black text-slate-400 uppercase">{minTrees} Árb.</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase">
                      {profileType === 'particular' ? '100 Árb. Máx' : 'Ilimitado'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center p-6 bg-slate-900 rounded-[2rem] text-white shadow-xl">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inversión Total</p>
                    <p className="text-3xl font-black text-emerald-400 tracking-tight">${totalAmount.toLocaleString()}</p>
                  </div>
                  <BadgeCheck className="w-10 h-10 text-emerald-500 opacity-50" />
                </div>
              </section>

              {/* BENEFICIOS DETALLADOS SEGÚN SOLICITUD */}
              <section className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                  Beneficios Reverdecer
                </h3>
                <div className="grid gap-3">
                  {profileType === 'particular' ? (
                    <>
                      <div className="flex items-start gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-emerald-200">
                        <Award className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-black text-slate-800 uppercase leading-none mb-1">Certificado Reverdecer</p>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">Documento oficial de la fundación por su contribución ambiental.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-emerald-200">
                        <Camera className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-black text-slate-800 uppercase leading-none mb-1">Registro Fotográfico</p>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">Imágenes reales de los árboles sembrados y el nombre de la especie.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-emerald-200">
                        <Tag className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-black text-slate-800 uppercase leading-none mb-1">Placa Personalizada</p>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">Instalación de placa física con su nombre como donador en cada árbol.</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-emerald-200">
                        <FileText className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-black text-slate-800 uppercase leading-none mb-1">Contrato Institucional</p>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">Convenio legal formalizado entre la entidad privada y la fundación.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-emerald-200">
                        <CalendarCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-black text-slate-800 uppercase leading-none mb-1">Garantía de Crecimiento</p>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">La fundación cuidará y mantendrá el bosque durante 4 años para asegurar su madurez.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-emerald-200">
                        <ShieldCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-black text-slate-800 uppercase leading-none mb-1">Impacto Corporativo</p>
                          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">Beneficios tributarios Ley 1955 y reporte de sostenibilidad ESG.</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </section>
            </div>
          )}

          {/* PASO 2: PAGO Y PASARELA */}
          {step === 'payment' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-emerald-950 rounded-[2rem] p-6 text-white flex justify-between items-center border border-emerald-800 shadow-2xl">
                <div>
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Resumen de Donación</p>
                  <p className="text-3xl font-black">${totalAmount.toLocaleString()}</p>
                  <p className="text-[10px] text-white/60 font-bold uppercase mt-1">{treeCount} Árboles • {profileType === 'particular' ? 'Donante Individual' : 'Entidad Privada'}</p>
                </div>
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                  <BadgeCheck className="w-8 h-8 text-emerald-400" />
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => setPaymentMethod('transfer')}
                  className={`flex-1 py-5 rounded-[1.5rem] text-[10px] font-black uppercase flex flex-col items-center gap-2 border transition-all ${
                    paymentMethod === 'transfer' ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  <Building className="w-5 h-5" /> Transferencia
                </button>
                <button 
                  onClick={() => setPaymentMethod('card')}
                  className={`flex-1 py-5 rounded-[1.5rem] text-[10px] font-black uppercase flex flex-col items-center gap-2 border transition-all ${
                    paymentMethod === 'card' ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  <CreditCard className="w-5 h-5" /> Tarjeta Crédito
                </button>
              </div>

              {paymentMethod === 'transfer' ? (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-4">
                    <div className="flex justify-between border-b border-slate-200/50 pb-4">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Banco Destino</span>
                      <span className="text-xs font-black text-slate-800">BANCOLOMBIA</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cuenta de Ahorros</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-slate-800 tracking-tight">912-000344-21</span>
                        <button onClick={() => handleCopy('91200034421')} className="text-emerald-600 active:scale-90 transition-transform"><Copy className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                  <button className="w-full border-2 border-dashed border-slate-200 p-8 rounded-[2rem] text-slate-400 flex flex-col items-center gap-3 hover:bg-slate-50 transition-all group">
                    <Upload className="w-7 h-7 group-hover:text-emerald-600 transition-colors" />
                    <span className="text-[10px] font-black uppercase group-hover:text-slate-600 transition-colors">Subir Soporte de Pago</span>
                  </button>
                </div>
              ) : (
                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-5">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Pasarela de Pagos Segura</label>
                    <input type="text" placeholder="**** **** **** ****" className="w-full bg-white border border-slate-200 p-5 rounded-2xl text-sm font-bold tracking-[0.2em]" />
                  </div>
                  <div className="flex gap-4">
                    <input type="text" placeholder="MM/YY" className="flex-1 bg-white border border-slate-200 p-5 rounded-2xl text-sm font-bold text-center" />
                    <input type="text" placeholder="CVC" className="flex-1 bg-white border border-slate-200 p-5 rounded-2xl text-sm font-bold text-center" />
                  </div>
                  <p className="text-[9px] text-center text-slate-400 flex items-center justify-center gap-2 font-black uppercase">
                    <Lock className="w-3 h-3" /> Transacción Encriptada SSL/TLS
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Botones de Acción Final */}
        <div className="p-8 bg-white border-t border-slate-100 space-y-4">
          {step === 'simulate' ? (
            <button 
              onClick={() => setStep('payment')}
              className="w-full bg-emerald-600 text-white py-6 rounded-[2.5rem] font-black text-sm flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-900/20 active:scale-95"
            >
              CONFIRMAR PLAN DE SIEMBRA <ChevronRight className="w-5 h-5" />
            </button>
          ) : step === 'payment' ? (
            <button 
              onClick={() => onConfirm(totalAmount, paymentMethod)}
              className="w-full bg-slate-900 text-white py-6 rounded-[2.5rem] font-black text-sm flex items-center justify-center gap-3 hover:bg-emerald-600 transition-all shadow-2xl active:scale-95"
            >
              PROCEDER CON LA DONACIÓN <CheckCircle2 className="w-5 h-5" />
            </button>
          ) : null}
          
          <div className="flex flex-col items-center gap-1 opacity-60">
            <p className="text-[8px] text-center text-slate-400 uppercase font-black tracking-widest">
              Fundación Reverdecer • NIT: 901.444.222-1
            </p>
            <p className="text-[7px] text-center text-slate-300 uppercase font-bold tracking-tighter">
              Asegurado por Reverdecer Trust & Security
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentPaymentModal;
