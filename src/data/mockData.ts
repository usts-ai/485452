export type SectionId = 'overview' | 'appointments' | 'patients' | 'stocks' | 'admin';

export interface NavItem {
  id: SectionId;
  label: string;
  icon: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}

export interface Appointment {
  id: string;
  patient: string;
  time: string;
  type: string;
  status: 'confirme' | 'en_attente' | 'termine';
  avatar: string;
}

export interface Patient {
  id: string;
  name: string;
  lastVisit: string;
  treatment: string;
  status: string;
  avatar: string;
}

export interface StockItem {
  id: string;
  name: string;
  quantity: number;
  min: number;
  unit: string;
  category: string;
}

export interface ChartPoint {
  name: string;
  rendezVous: number;
  patients: number;
}

export interface RevenuePoint {
  name: string;
  montant: number;
}

export const navItems: NavItem[] = [
  { id: 'overview', label: 'Tableau de bord', icon: 'dashboard' },
  { id: 'appointments', label: 'Rendez-vous', icon: 'calendar' },
  { id: 'patients', label: 'Patients', icon: 'patients' },
  { id: 'stocks', label: 'Stocks', icon: 'stock' },
  { id: 'admin', label: 'Administration', icon: 'admin' },
];

export const stats: StatItem[] = [
  {
    id: '1',
    label: 'Rendez-vous aujourd hui',
    value: '24',
    change: '+12%',
    positive: true,
    icon: 'calendar',
  },
  {
    id: '2',
    label: 'Patients actifs',
    value: '1 847',
    change: '+8%',
    positive: true,
    icon: 'patients',
  },
  {
    id: '3',
    label: 'Chiffre du mois',
    value: '142 500 MAD',
    change: '+15%',
    positive: true,
    icon: 'revenue',
  },
  {
    id: '4',
    label: 'Alertes stock',
    value: '7',
    change: '-3',
    positive: false,
    icon: 'alert',
  },
];

export const weeklyData: ChartPoint[] = [
  { name: 'Lun', rendezVous: 18, patients: 12 },
  { name: 'Mar', rendezVous: 22, patients: 15 },
  { name: 'Mer', rendezVous: 28, patients: 19 },
  { name: 'Jeu', rendezVous: 24, patients: 17 },
  { name: 'Ven', rendezVous: 32, patients: 22 },
  { name: 'Sam', rendezVous: 14, patients: 10 },
  { name: 'Dim', rendezVous: 0, patients: 0 },
];

export const revenueData: RevenuePoint[] = [
  { name: 'Jan', montant: 98000 },
  { name: 'Fev', montant: 105000 },
  { name: 'Mar', montant: 118000 },
  { name: 'Avr', montant: 112000 },
  { name: 'Mai', montant: 128000 },
  { name: 'Juin', montant: 142500 },
];

export const upcomingAppointments: Appointment[] = [
  {
    id: '1',
    patient: 'Fatima El Amrani',
    time: '09:00',
    type: 'Detartrage',
    status: 'confirme',
    avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    patient: 'Youssef Benali',
    time: '09:45',
    type: 'Consultation',
    status: 'confirme',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    patient: 'Amina Tazi',
    time: '10:30',
    type: 'Couronne',
    status: 'en_attente',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop',
  },
  {
    id: '4',
    patient: 'Karim Idrissi',
    time: '11:15',
    type: 'Urgence',
    status: 'confirme',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f3da6031d?w=100&h=100&fit=crop',
  },
  {
    id: '5',
    patient: 'Salma Berrada',
    time: '14:00',
    type: 'Orthodontie',
    status: 'confirme',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop',
  },
];

export const patients: Patient[] = [
  {
    id: '1',
    name: 'Fatima El Amrani',
    lastVisit: '23 juin 2026',
    treatment: 'Detartrage complet',
    status: 'Suivi regulier',
    avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    name: 'Youssef Benali',
    lastVisit: '20 juin 2026',
    treatment: 'Plombage molaire',
    status: 'Traitement en cours',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    name: 'Amina Tazi',
    lastVisit: '18 juin 2026',
    treatment: 'Pose de couronne',
    status: 'Rappel planifie',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop',
  },
  {
    id: '4',
    name: 'Karim Idrissi',
    lastVisit: '15 juin 2026',
    treatment: 'Extraction dent de sagesse',
    status: 'Post-operatoire',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f3da6031d?w=100&h=100&fit=crop',
  },
];

export const stockItems: StockItem[] = [
  { id: '1', name: 'Gants nitrile', quantity: 450, min: 200, unit: 'paires', category: 'Consommables' },
  { id: '2', name: 'Composite dentaire', quantity: 28, min: 30, unit: 'seringues', category: 'Materiaux' },
  { id: '3', name: 'Anesthesique local', quantity: 65, min: 40, unit: 'ampoules', category: 'Pharmacie' },
  { id: '4', name: 'Fraises diamantees', quantity: 12, min: 20, unit: 'unites', category: 'Equipement' },
  { id: '5', name: 'Masques FFP2', quantity: 180, min: 100, unit: 'unites', category: 'Consommables' },
  { id: '6', name: 'Fil de suture', quantity: 8, min: 15, unit: 'boites', category: 'Chirurgie' },
];

export const adminUsers = [
  { id: '1', name: 'Dr. Hassan Alaoui', role: 'Praticien', status: 'En ligne', avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop' },
  { id: '2', name: 'Nadia Chraibi', role: 'Assistante', status: 'En ligne', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop' },
  { id: '3', name: 'Omar Fassi', role: 'Comptable', status: 'Absent', avatar: 'https://images.unsplash.com/photo-1622253692010-333f3da6031d?w=100&h=100&fit=crop' },
];

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1629909613654-28e377c37baf?w=1920&h=1080&fit=crop';
export const CABINET_IMAGE = 'https://images.unsplash.com/photo-1606811841689-23e4e86057d1?w=800&h=600&fit=crop';
