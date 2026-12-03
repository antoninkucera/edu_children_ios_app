import { Lesson, ParentSettings, RewardItem, UserProfile } from '../types';
import { INITIAL_LESSONS } from '../data/initialContent';

const PROFILES_STORAGE_KEY = 'edu_app_profiles_v8';
const ACTIVE_PROFILE_KEY = 'edu_app_active_profile_v8';
const LESSONS_STORAGE_KEY = 'edu_app_lessons_v8';
const PARENT_SETTINGS_KEY = 'edu_app_parent_settings_v8';

const DEFAULT_REWARDS: RewardItem[] = [
  { id: 'r1', title: '30 minut hraní na konzoli / mobilu', costXp: 100, icon: 'Gamepad2', claimed: false },
  { id: 'r2', title: 'Kopeček zmrzliny dle výběru', costXp: 150, icon: 'IceCream', claimed: false },
  { id: 'r3', title: 'Pozdější večerka o 30 minut v pátek', costXp: 200, icon: 'Moon', claimed: false },
  { id: 'r4', title: 'Výběr rodinného filmu na víkend', costXp: 250, icon: 'Film', claimed: false },
  { id: 'r5', title: 'Malé kapesné / sladkost navíc', costXp: 300, icon: 'Sparkles', claimed: false },
];

const DEFAULT_PROFILES: Record<string, UserProfile> = {
  child_2: {
    id: 'child_2',
    name: 'Matyáš (2. třída)',
    grade: 2,
    avatar: '⚽',
    themeColor: 'amber',
    xp: 45,
    streak: 2,
    lastActiveDate: new Date().toISOString().split('T')[0],
    completedLessonIds: [],
    accuracyHistory: [],
    rewards: [...DEFAULT_REWARDS],
  },
  child_5: {
    id: 'child_5',
    name: 'Adélka (5. třída)',
    grade: 5,
    avatar: '🌟',
    themeColor: 'blue',
    xp: 70,
    streak: 3,
    lastActiveDate: new Date().toISOString().split('T')[0],
    completedLessonIds: [],
    accuracyHistory: [],
    rewards: [...DEFAULT_REWARDS],
  },
};

const DEFAULT_PARENT_SETTINGS: ParentSettings = {
  pin: '1234',
};

export class AppStorage {
  private static isClient(): boolean {
    return typeof window !== 'undefined';
  }

  public static getProfiles(): Record<string, UserProfile> {
    if (!this.isClient()) return DEFAULT_PROFILES;
    try {
      const stored = localStorage.getItem(PROFILES_STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(DEFAULT_PROFILES));
        return DEFAULT_PROFILES;
      }
      return JSON.parse(stored);
    } catch {
      return DEFAULT_PROFILES;
    }
  }

  public static saveProfiles(profiles: Record<string, UserProfile>): void {
    if (!this.isClient()) return;
    try {
      localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
    } catch (e) {
      console.error('Failed to save profiles to localStorage', e);
    }
  }

  public static getActiveProfileId(): 'child_2' | 'child_5' {
    if (!this.isClient()) return 'child_2';
    try {
      const id = localStorage.getItem(ACTIVE_PROFILE_KEY);
      if (id === 'child_5') return 'child_5';
      return 'child_2';
    } catch {
      return 'child_2';
    }
  }

  public static setActiveProfileId(id: 'child_2' | 'child_5'): void {
    if (!this.isClient()) return;
    localStorage.setItem(ACTIVE_PROFILE_KEY, id);
  }

  public static getActiveProfile(): UserProfile {
    const profiles = this.getProfiles();
    const activeId = this.getActiveProfileId();
    return profiles[activeId] || DEFAULT_PROFILES.child_2;
  }

  public static updateActiveProfile(updater: (prev: UserProfile) => UserProfile): UserProfile {
    const profiles = this.getProfiles();
    const activeId = this.getActiveProfileId();
    const current = profiles[activeId] || DEFAULT_PROFILES[activeId];
    const updated = updater(current);
    profiles[activeId] = updated;
    this.saveProfiles(profiles);
    return updated;
  }

  public static recordLessonCompletion(
    lessonId: string,
    earnedXp: number,
    correctCount: number,
    totalCount: number
  ): UserProfile {
    return this.updateActiveProfile((profile) => {
      const today = new Date().toISOString().split('T')[0];
      let newStreak = profile.streak;

      if (!profile.lastActiveDate) {
        newStreak = 1;
      } else {
        const lastDate = new Date(profile.lastActiveDate);
        const currDate = new Date(today);
        const diffDays = Math.round((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

        if (diffDays === 1) {
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
      }

      const completedIds = Array.from(new Set([...profile.completedLessonIds, lessonId]));
      const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;

      return {
        ...profile,
        xp: profile.xp + earnedXp,
        streak: newStreak,
        lastActiveDate: today,
        completedLessonIds: completedIds,
        accuracyHistory: [
          ...profile.accuracyHistory.slice(-20),
          { date: today, accuracyPercent: accuracy },
        ],
      };
    });
  }

  public static claimReward(rewardId: string): { success: boolean; message: string; profile?: UserProfile } {
    let result: { success: boolean; message: string; profile?: UserProfile } = {
      success: false,
      message: 'Neznámá odměna',
    };

    this.updateActiveProfile((profile) => {
      const reward = profile.rewards.find((r) => r.id === rewardId);
      if (!reward) {
        result = { success: false, message: 'Odměna nenalezena' };
        return profile;
      }
      if (profile.xp < reward.costXp) {
        result = {
          success: false,
          message: `Potřebuješ ještě ${reward.costXp - profile.xp} XP pro odemčení!`,
        };
        return profile;
      }

      const updatedRewards = profile.rewards.map((r) =>
        r.id === rewardId ? { ...r, claimed: true, claimedAt: new Date().toISOString() } : r
      );

      const updatedProfile = {
        ...profile,
        xp: profile.xp - reward.costXp,
        rewards: updatedRewards,
      };

      result = {
        success: true,
        message: `Skvělé! Odměna "${reward.title}" byla vybrána. Ukaž ji rodičům!`,
        profile: updatedProfile,
      };
      return updatedProfile;
    });

    return result;
  }

  // --- LESSON MANAGEMENT ---
  public static getLessons(): Lesson[] {
    if (!this.isClient()) return INITIAL_LESSONS;
    try {
      const stored = localStorage.getItem(LESSONS_STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(INITIAL_LESSONS));
        return INITIAL_LESSONS;
      }
      const parsed: Lesson[] = JSON.parse(stored);
      const initialIds = new Set(INITIAL_LESSONS.map((l) => l.id));
      // Zachováme vlastní lekce přidané rodiči a přimícháme aktuální lekce z kódu
      const customLessons = parsed.filter((l) => !initialIds.has(l.id));
      const merged = [...customLessons, ...INITIAL_LESSONS];
      localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(merged));
      return merged;
    } catch {
      return INITIAL_LESSONS;
    }
  }

  public static addLesson(lesson: Lesson): void {
    if (!this.isClient()) return;
    const lessons = this.getLessons();
    const updated = [lesson, ...lessons];
    localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(updated));
  }

  // --- PARENT SETTINGS ---
  public static getParentSettings(): ParentSettings {
    if (!this.isClient()) return DEFAULT_PARENT_SETTINGS;
    try {
      const stored = localStorage.getItem(PARENT_SETTINGS_KEY);
      return stored ? JSON.parse(stored) : DEFAULT_PARENT_SETTINGS;
    } catch {
      return DEFAULT_PARENT_SETTINGS;
    }
  }

  public static verifyPin(pin: string): boolean {
    const settings = this.getParentSettings();
    return settings.pin === pin;
  }

  public static updateParentSettings(settings: Partial<ParentSettings>): void {
    if (!this.isClient()) return;
    const current = this.getParentSettings();
    localStorage.setItem(PARENT_SETTINGS_KEY, JSON.stringify({ ...current, ...settings }));
  }
}
