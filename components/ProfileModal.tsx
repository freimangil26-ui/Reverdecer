
import React, { useState } from 'react';
import { User, Mail, Phone, CreditCard, ShieldCheck, ArrowRight, X } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  onClose: () => void;
  onComplete: (profile: UserProfile) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ onClose, onComplete }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    idNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      ...form,
      isLoggedIn: true,
      role: 'Inversor'
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[200] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <div className="bg-slate-900 p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white"><X /></button>
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-900/40">
            <User className="w-8 h-8 text-slate-900" />
          </div>
          <h2 className="text-2xl font-black tracking-tight">Crea tu Perfil</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Habilitar Oficina Virtual</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Nombre Completo</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} type="text" className="w-full bg-slate-50 border border-slate-100 p-4 pl-12 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 outline-none" placeholder="Juan Perez" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Correo Electrónico</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input required value={form.email} onChange={e => setForm({...form, email: e.target.value})} type="email" className="w-full bg-slate-50 border border-slate-100 p-4 pl-12 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 outline-none" placeholder="juan@ejemplo.com" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Teléfono</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} type="tel" className="w-full bg-slate-50 border border-slate-100 p-4 pl-12 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 outline-none" placeholder="300..." />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">ID / NIT</label>
              <div className="relative">
                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input required value={form.idNumber} onChange={e => setForm({...form, idNumber: e.target.value})} type="text" className="w-full bg-slate-50 border border-slate-100 p-4 pl-12 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 outline-none" placeholder="102..." />
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex gap-3 mt-4">
            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <p className="text-[10px] text-emerald-800 font-bold leading-relaxed">Sus datos están protegidos bajo la ley de Habeas Data y se usarán solo para fines contractuales.</p>
          </div>

          <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black text-sm flex items-center justify-center gap-3 shadow-xl hover:bg-emerald-600 transition-all active:scale-95">
            COMPLETAR PERFIL <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
