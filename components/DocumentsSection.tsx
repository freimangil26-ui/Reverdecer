
import React, { useState } from 'react';
import { LegalDocument } from '../types';
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Search,
  Award,
  FileCheck
} from 'lucide-react';

const MOCK_DOCS: LegalDocument[] = [
  {
    id: 'doc1',
    projectId: 'f2-comp',
    projectName: 'Bosque Empresarial Bavaria',
    type: 'Certificado Tributario',
    status: 'Emitido',
    date: '15 Mar 2024',
    size: '1.2 MB'
  },
  {
    id: 'doc2',
    projectId: 'f1',
    projectName: 'Bosque Urbano Noroccidente',
    type: 'Contrato',
    status: 'Firmado',
    date: '02 Abr 2024',
    size: '2.4 MB'
  },
  {
    id: 'doc3',
    projectId: 'f3-comp',
    projectName: 'Bosque Nutresa',
    type: 'Reporte Impacto',
    status: 'Emitido',
    date: '20 Feb 2024',
    size: '5.8 MB'
  }
];

const DocumentsSection: React.FC = () => {
  const [filter, setFilter] = useState<'Todos' | 'Contrato' | 'Certificado Tributario'>('Todos');

  const filteredDocs = filter === 'Todos' 
    ? MOCK_DOCS 
    : MOCK_DOCS.filter(d => d.type === filter);

  const handleDownload = (docName: string) => {
    alert(`Descargando: ${docName}.pdf`);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Resumen de Seguridad */}
      <div className="bg-emerald-950 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <ShieldCheck className="w-40 h-40" />
        </div>
        <div className="relative z-10">
          <h2 className="text-2xl font-black mb-2">Bóveda Documental</h2>
          <p className="text-emerald-200/60 text-xs leading-relaxed max-w-[200px]">
            Gestione sus certificados tributarios y contratos con validez legal ante la DIAN.
          </p>
          <div className="flex gap-3 mt-6">
            <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/10">
              <p className="text-[8px] font-black uppercase text-emerald-300">Documentos</p>
              <p className="text-lg font-black">12</p>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/10">
              <p className="text-[8px] font-black uppercase text-emerald-300">Pendientes</p>
              <p className="text-lg font-black">0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Buscador y Filtros */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por proyecto..." 
            className="w-full bg-white border border-slate-100 py-4 pl-12 pr-4 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-green-500/20"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {['Todos', 'Contrato', 'Certificado Tributario'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-[10px] font-black uppercase transition-all ${
                filter === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Listado de Documentos */}
      <section className="space-y-4">
        {filteredDocs.map((doc) => (
          <div 
            key={doc.id}
            className="bg-white p-5 rounded-[2rem] border border-slate-100 custom-shadow flex items-center gap-4 group hover:border-green-200 transition-all"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
              doc.type === 'Certificado Tributario' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
            }`}>
              {doc.type === 'Certificado Tributario' ? <Award className="w-7 h-7" /> : <FileCheck className="w-7 h-7" />}
            </div>
            
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md ${
                  doc.status === 'Emitido' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {doc.status}
                </span>
                <span className="text-[8px] font-bold text-slate-300 uppercase">{doc.date}</span>
              </div>
              <h4 className="text-sm font-black text-slate-800 leading-tight mb-0.5">{doc.projectName}</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{doc.type} • {doc.size}</p>
            </div>

            <button 
              onClick={() => handleDownload(doc.projectName)}
              className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:bg-green-600 hover:text-white transition-all"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        ))}
      </section>

      {/* Footer Informativo */}
      <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200 border-dashed text-center">
        <p className="text-[10px] font-bold text-slate-400 uppercase leading-relaxed">
          Todos los documentos cuentan con <span className="text-slate-600">Firma Digital Certificada</span> y cumplen con el Artículo 256 del Estatuto Tributario.
        </p>
      </div>
    </div>
  );
};

export default DocumentsSection;
