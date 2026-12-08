export type MembershipTierId = 'core' | 'apex' | 'obsidian';

export interface MembershipPlan {
  id: MembershipTierId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  highlight?: boolean;
  guestPasses: number;
  ptSessions: number;
  accessHours: string;
  features: string[];
}

export interface GymClass {
  id: string;
  title: string;
  category: 'Сила' | 'Кондиція' | 'Відновлення' | 'Єдиноборства';
  day: 'Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб';
  time: string;
  duration: number;
  trainer: string;
  zone: string;
  intensity: 1 | 2 | 3;
  spotsTotal: number;
  spotsTaken: number;
}

export interface ClubSpace {
  code: string;
  name: string;
  subtitle: string;
  area: string;
  temp: string;
  description: string;
  equipment: string[];
}

export interface Trainer {
  code: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
}

export interface ClubDataPayload {
  memberships: MembershipPlan[];
  spaces: ClubSpace[];
  classes: GymClass[];
  trainers: Trainer[];
}

export interface SavedTrainingPlan {
  level: 'beginner' | 'intermediate' | 'advanced';
  focus: 'strength' | 'conditioning' | 'hybrid' | 'recovery';
  daysPerWeek: number;
  minutesPerSession: number;
  totalMinutes: number;
  estimatedKcal: number;
  sessions: { day: string; title: string; zone: string; duration: number }[];
}
