
export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  idNumber: string;
  isLoggedIn: boolean;
  role: 'Inversor' | 'Distribuidor' | 'Ambos';
}

export interface ActiveInvestment {
  id: string;
  projectId: string;
  projectName: string;
  category: 'Solar' | 'Agro' | 'Forestal';
  amount: number;
  startDate: string;
  // Específicos por categoría
  treesCount?: number;
  location?: string;
  harvestProgress?: number; // 0-100
  pendingReturn?: number;
  monthlyGenerationKwh?: number;
  earningsThisMonth?: number;
}

export interface ImpactData {
  treesDonated: number;
  solarKwh: number;
  agroProgress: number;
  rvcBalance: number;
  balanceChange: number;
}

export interface AIAdvice {
  title: string;
  strategy: string;
  expectedRoi: string;
}

export interface PaymentMilestones {
  documentation: number; // 5%
  execution: number;     // 55%
  completion: number;    // 40%
}

export interface InvestmentTier {
  id: string;
  name: string;
  amount: number;
  estimatedReturn: number;
  cycleMonths: number;
  description: string;
  energyYield?: string; 
}

export interface LegalDocument {
  id: string;
  projectId: string;
  projectName: string;
  type: 'Contrato' | 'Certificado Tributario' | 'Reporte Impacto';
  status: 'Pendiente' | 'Firmado' | 'Emitido';
  date: string;
  size: string;
}

export interface Project {
  id: string;
  name: string;
  category: 'Solar' | 'Agro' | 'Forestal' | 'Future';
  roi: string;
  location: string;
  goal: number;
  raised: number;
  minInvestment: number;
  image: string;
  videoUrl?: string;
  description?: string;
  isCompleted?: boolean;
  investorLogo?: string;
  tiers?: InvestmentTier[];
  capacityKwp?: number; 
  panelsCount?: number; 
}

export enum NavItem {
  Documents = 'Documentos',
  Notifications = 'Notificaciones',
  Home = 'Inicio',
  Projects = 'Proyectos',
  Profile = 'Oficina',
}
