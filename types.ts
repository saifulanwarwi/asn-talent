
export enum Kinerja {
  DI_ATAS_EKSPEKTASI = 'Di Atas Ekspektasi',
  SESUAI_EKSPEKTASI = 'Sesuai Ekspektasi',
  DI_BAWAH_EKSPEKTASI = 'Di Bawah Ekspektasi',
}

export enum Potensi {
  TINGGI = 'Tinggi',
  MENENGAH = 'Menengah',
  RENDAH = 'Rendah',
}

export interface Education {
  level: string;
  major: string;
  university: string;
  year: number;
}

export interface CareerHistoryItem {
  year: number;
  position: string;
  description: string;
}

export interface DevelopmentHistoryItem {
  year: number;
  name: string;
  organizer: string;
}

export interface PerformanceHistoryItem {
  year: number;
  score: number;
  rating: Kinerja;
}

export interface PotentialHistoryItem {
  year: number;
  type: 'Psikotes' | 'Tes Kepemimpinan' | 'Presentasi Program';
  score: number;
}


export interface Employee {
  id: number;
  name:string;
  nip: string;
  pangkat: string;
  position: string;
  photoUrl: string;
  kinerja: Kinerja;
  potensi: Potensi;
  box: number;
  email: string;
  phone: string;
  unit: string;
  lastPromotion: string;
  dateOfBirth: string; // YYYY-MM-DD
  nextReviewDate?: string; // YYYY-MM-DD
  lastEducation?: string; // Added for assessment registration

  education: Education[];
  competencies: {
    technical: number;
    managerial: number;
    socioCultural: number;
  };
  completedTests?: {
    technical?: boolean;
    managerial?: boolean;
    socioCultural?: boolean;
    psikotest?: boolean;
    leadership?: boolean;
    presentation?: boolean;
  };
  potentialScores?: {
    psikotest: number;
    leadership: number;
    presentation: number;
  };
  potentialScore?: number;
  targetPosition?: string;
  careerHistory: CareerHistoryItem[];
  developmentHistory: DevelopmentHistoryItem[];
  performanceHistory: PerformanceHistoryItem[];
  potentialHistory: PotentialHistoryItem[];
}


export interface Position {
  id: number;
  title: string;
  isCritical: boolean;
  isDefault?: boolean;
  incumbent?: number; // employee id
  successionPlan: {
    readyNow: number[];
    ready1Year: number[];
    ready2Years: number[];
  };
}

export const TALENT_BOX_DEFINITIONS: { [key: number]: { title: string; description: string; kinerja: Kinerja, potensi: Potensi, recommendations: string[] } } = {
  9: { title: "Kinerja di atas ekspektasi dan potensial tinggi", description: "Talenta unggulan, siap untuk promosi dan tantangan yang lebih besar.", kinerja: Kinerja.DI_ATAS_EKSPEKTASI, potensi: Potensi.TINGGI, recommendations: ["Dipromosikan dan dipertahankan", "Masuk Kelompok Rencana Suksesi Instansi/Nasional", "Penghargaan"] },
  8: { title: "Kinerja sesuai ekspektasi dan potensial tinggi", description: "Memiliki potensi luar biasa, perlu penugasan yang menantang untuk akselerasi.", kinerja: Kinerja.SESUAI_EKSPEKTASI, potensi: Potensi.TINGGI, recommendations: ["Dipertahankan", "Masuk Kelompok Rencana Suksesi Instansi", "Rotasi/Perluasan jabatan", "Bimbingan kinerja"] },
  7: { title: "Kinerja di atas ekspektasi dan potensial menengah", description: "Performer solid dengan potensi untuk berkembang lebih lanjut.", kinerja: Kinerja.DI_ATAS_EKSPEKTASI, potensi: Potensi.MENENGAH, recommendations: ["Dipertahankan", "Masuk Kelompok Rencana Suksesi Instansi", "Rotasi/Pengayaan jabatan", "Pengembangan kompetensi", "Tugas belajar"] },
  6: { title: "Kinerja di bawah ekspektasi dan potensial tinggi", description: "Potensi besar yang belum termanfaatkan, butuh penempatan & bimbingan yang tepat.", kinerja: Kinerja.DI_BAWAH_EKSPEKTASI, potensi: Potensi.TINGGI, recommendations: ["Penempatan yang sesuai", "Bimbingan kinerja", "Konseling kinerja"] },
  5: { title: "Kinerja sesuai ekspektasi dan potensial menengah", description: "Pegawai inti yang konsisten, butuh pengembangan untuk naik level.", kinerja: Kinerja.SESUAI_EKSPEKTASI, potensi: Potensi.MENENGAH, recommendations: ["Penempatan yang sesuai", "Bimbingan kinerja", "Pengembangan kompetensi"] },
  4: { title: "Kinerja di atas ekspektasi dan potensial rendah", description: "Spesialis atau tenaga ahli di bidangnya, berkinerja sangat baik.", kinerja: Kinerja.DI_ATAS_EKSPEKTASI, potensi: Potensi.RENDAH, recommendations: ["Rotasi", "Pengembangan kompetensi"] },
  3: { title: "Kinerja di bawah ekspektasi dan potensial menengah", description: "Perlu perhatian dan pengembangan kompetensi untuk meningkatkan kinerja.", kinerja: Kinerja.DI_BAWAH_EKSPEKTASI, potensi: Potensi.MENENGAH, recommendations: ["Bimbingan kinerja", "Konseling kinerja", "Pengembangan kompetensi", "Penempatan yang sesuai"] },
  2: { title: "Kinerja sesuai ekspektasi dan potensial rendah", description: "Pegawai yang andal pada perannya saat ini, perlu bimbingan untuk pengembangan.", kinerja: Kinerja.SESUAI_EKSPEKTASI, potensi: Potensi.RENDAH, recommendations: ["Bimbingan kinerja", "Pengembangan kompetensi", "Penempatan yang sesuai"] },
  1: { title: "Kinerja di bawah ekspektasi dan potensial rendah", description: "Memerlukan evaluasi dan tindak lanjut sesuai peraturan kepegawaian.", kinerja: Kinerja.DI_BAWAH_EKSPEKTASI, potensi: Potensi.RENDAH, recommendations: ["Diproses sesuai ketentuan peraturan perundangan"] },
};

export type Page = 'dashboard' | 'talent-grid' | 'employees' | 'positions' | 'calendar' | 'ai-assistant' | 'data-management' | 'assessment-portal' | 'assessment-management' | 'ai-analysis';

export type UserRole = 'Super Admin' | 'Admin' | 'User';

// Types for AI responses
export interface SuccessorRecommendation {
  employeeId: number;
  employeeName?: string; // Ditambahkan di frontend
  rank: number;
  justification: string;
  developmentAreas: string[];
  developmentRecommendations: string[];
}

export interface TalentAnalysis {
  ringkasanProfil: string;
  kekuatanUtama: string[];
  areaPengembangan: string[];
  potensiKarier: string[];
  rekomendasiPengembanganSpesifik: string[];
}

// Types for Assessment
export type CompetencyType = 'technical' | 'managerial' | 'socio-cultural';

export interface Question {
  id: number;
  number: number;
  type: CompetencyType;
  text: string;
  options: string[];
  correctOption: number; // index of the correct option
}

export type PotentialQuestionType = 'psikotest' | 'leadership';

export interface PotentialQuestion {
    id: number;
    number: number;
    type: PotentialQuestionType;
    text: string;
    options: {
        text: string;
        imageUrl?: string; // base64 data URL
    }[];
    correctOption: number;
}
