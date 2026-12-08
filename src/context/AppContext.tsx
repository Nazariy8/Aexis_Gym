import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ClubDataPayload,
  MembershipTierId,
  SavedTrainingPlan,
} from '../data/aexisData';

export type Theme = 'dark' | 'light';

export interface MemberProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  memberSince: string;
  membership: {
    tierId: MembershipTierId;
    status: 'active' | 'frozen';
    billing: 'monthly' | 'annual';
    validUntil: string;
    visitsThisMonth: number;
    streakWeeks: number;
    guestPassesLeft: number;
    ptSessionsLeft: number;
  };
  bookedClassIds: string[];
  recentVisits: { date: string; zone: string; duration: string }[];
  trainingPlan?: SavedTrainingPlan;
}

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  clubData: ClubDataPayload;
  dataLoading: boolean;
  dataError: string | null;
  user: MemberProfile | null;
  loginDemo: () => void;
  login: (email: string, name?: string) => void;
  register: (data: { name: string; email: string; phone: string; goal: string }) => void;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<MemberProfile, 'name' | 'phone' | 'goal'>>) => void;
  selectMembership: (tierId: MembershipTierId, billing: 'monthly' | 'annual') => void;
  toggleFreezeMembership: () => void;
  toggleBookClass: (classId: string) => boolean;
  saveTrainingPlan: (plan: SavedTrainingPlan) => void;
}

const STORAGE_USER_KEY = 'aexis_member_v2';
const STORAGE_THEME_KEY = 'aexis_theme_v2';

const EMPTY_DATA: ClubDataPayload = {
  memberships: [],
  spaces: [],
  classes: [],
  trainers: [],
};

const DEMO_USER: MemberProfile = {
  id: 'AXS-8492-KYV',
  name: 'Олексій Романюк',
  email: 'oleksiy@aexis.club',
  phone: '+380 (67) 412-88-90',
  goal: 'Силова гіпертрофія та витривалість',
  memberSince: '14.03.2025',
  membership: {
    tierId: 'apex',
    status: 'active',
    billing: 'annual',
    validUntil: '14.03.2027',
    visitsThisMonth: 14,
    streakWeeks: 9,
    guestPassesLeft: 2,
    ptSessionsLeft: 2,
  },
  bookedClassIds: ['cls-2', 'cls-6'],
  recentVisits: [
    { date: '06 Гру • 18:12', zone: 'Z-01 Зала важкої атлетики', duration: '1г 18хв' },
    { date: '04 Гру • 08:05', zone: 'Z-02 Метаболічна арена', duration: '54хв' },
    { date: '02 Гру • 19:20', zone: 'Z-03 Зона відновлення', duration: '45хв' },
    { date: '30 Лис • 11:00', zone: 'Z-01 Зала важкої атлетики', duration: '1г 32хв' },
  ],
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [clubData, setClubData] = useState<ClubDataPayload>(EMPTY_DATA);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  const [user, setUser] = useState<MemberProfile | null>(() => {
    const saved = localStorage.getItem(STORAGE_USER_KEY);
    if (!saved) return null;
    try {
      return JSON.parse(saved) as MemberProfile;
    } catch {
      return null;
    }
  });

  // Async fetch of local mock JSON data (university A-grade requirement)
  useEffect(() => {
    let active = true;
    const loadClubData = async () => {
      try {
        setDataLoading(true);
        const res = await fetch('/data.json');
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: не вдалося завантажити дані клубу`);
        }
        const json = (await res.json()) as ClubDataPayload;
        if (active) {
          setClubData(json);
          setDataError(null);
        }
      } catch (err) {
        if (active) {
          setDataError(
            err instanceof Error ? err.message : 'Помилка завантаження локального data.json'
          );
        }
      } finally {
        if (active) setDataLoading(false);
      }
    };
    loadClubData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  }, [user]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const loginDemo = () => setUser(DEMO_USER);

  const login = (email: string, name?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const derivedName =
      name?.trim() ||
      cleanEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    setUser({
      ...DEMO_USER,
      id: `AXS-${Math.floor(1000 + Math.random() * 8999)}-KYV`,
      name: derivedName || DEMO_USER.name,
      email: cleanEmail,
    });
  };

  const register = (data: { name: string; email: string; phone: string; goal: string }) => {
    const today = new Date();
    const nextMonth = new Date(today);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    const fmt = (d: Date) =>
      `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;

    setUser({
      id: `AXS-${Math.floor(1000 + Math.random() * 8999)}-KYV`,
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      goal: data.goal.trim() || 'Загальний тонус і сила',
      memberSince: fmt(today),
      membership: {
        tierId: 'core',
        status: 'active',
        billing: 'monthly',
        validUntil: fmt(nextMonth),
        visitsThisMonth: 1,
        streakWeeks: 1,
        guestPassesLeft: 1,
        ptSessionsLeft: 1,
      },
      bookedClassIds: [],
      recentVisits: [{ date: 'Сьогодні • Активація', zone: 'AEXIS Club', duration: 'Онбординг' }],
    });
  };

  const logout = () => setUser(null);

  const updateProfile = (patch: Partial<Pick<MemberProfile, 'name' | 'phone' | 'goal'>>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const selectMembership = (tierId: MembershipTierId, billing: 'monthly' | 'annual') => {
    const plan = clubData.memberships.find((p) => p.id === tierId);
    if (!plan) return;
    setUser((prev) => {
      if (!prev) return prev;
      const expiry = new Date();
      expiry.setMonth(expiry.getMonth() + (billing === 'annual' ? 12 : 1));
      const fmt = `${String(expiry.getDate()).padStart(2, '0')}.${String(expiry.getMonth() + 1).padStart(2, '0')}.${expiry.getFullYear()}`;
      return {
        ...prev,
        membership: {
          ...prev.membership,
          tierId,
          billing,
          status: 'active',
          validUntil: fmt,
          guestPassesLeft: plan.guestPasses,
          ptSessionsLeft: plan.ptSessions,
        },
      };
    });
  };

  const toggleFreezeMembership = () => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        membership: {
          ...prev.membership,
          status: prev.membership.status === 'active' ? 'frozen' : 'active',
        },
      };
    });
  };

  const toggleBookClass = (classId: string): boolean => {
    if (!user) return false;
    setUser((prev) => {
      if (!prev) return prev;
      const exists = prev.bookedClassIds.includes(classId);
      return {
        ...prev,
        bookedClassIds: exists
          ? prev.bookedClassIds.filter((id) => id !== classId)
          : [...prev.bookedClassIds, classId],
      };
    });
    return true;
  };

  const saveTrainingPlan = (plan: SavedTrainingPlan) => {
    setUser((prev) => (prev ? { ...prev, trainingPlan: plan } : prev));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        clubData,
        dataLoading,
        dataError,
        user,
        loginDemo,
        login,
        register,
        logout,
        updateProfile,
        selectMembership,
        toggleFreezeMembership,
        toggleBookClass,
        saveTrainingPlan,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
