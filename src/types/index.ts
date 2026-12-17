export interface Word {
  id: number;
  word: string;
  transliteration: string;
  root: string;
  surah: number;
  ayah: number;
  meanings: Meaning[];
  derivations: Derivation[];
  synonyms: SynonymPair[];
  antonyms: AntonymPair[];
  rhetoric: RhetoricExample[];
  verses?: VerseRef[];
}

export interface Meaning {
  id: number;
  text: string;
}

export interface Derivation {
  word: string;
  meaning: string;
  type: string;
}

export interface SynonymPair {
  pair: string[];
  explanation: string;
}

export interface AntonymPair {
  pair: string[];
  explanation: string;
}

export interface RhetoricExample {
  ayah: string;
  type: string;
  explanation: string;
}

export interface VerseRef {
  surah: number;
  ayah: number;
  text: string;
}

export interface RhetoricCategory {
  id: string;
  name: string;
  description: string;
  examples: RhetoricExample[];
}

export interface AudioLesson {
  id: string;
  surah: number;
  surahName: string;
  ayahRange: { from: number; to: number };
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeId: string;
  duration: string;
  type: string;
  teacher: string;
}

export interface Surah {
  number: number;
  name: string;
  ayahCount: number;
  ranges?: string[];
  range?: string;
}

export interface TeamMember {
  name: string;
  role: 'teacher' | 'student' | 'supervisor';
}

export interface Team {
  teachers: string[];
  students: string[];
  supervisor: string;
}

export interface ProjectMeta {
  title: string;
  educationLevel: string;
  initiative: string;
  description: string;
  sources: string[];
  team: Team;
  surahs: Surah[];
}

export interface SearchResult {
  id: string;
  type: 'word' | 'verse' | 'surah' | 'lesson' | 'rhetoric' | 'student' | 'teacher';
  title: string;
  subtitle?: string;
  description?: string;
  href: string;
  metadata?: Record<string, string>;
}

export interface SearchFilters {
  query: string;
  type: 'all' | 'word' | 'verse' | 'surah' | 'lesson' | 'rhetoric' | 'student' | 'teacher';
  surah?: number;
  category?: string;
}

export interface SearchState {
  query: string;
  results: SearchResult[];
  loading: boolean;
  error: string | null;
  filters: SearchFilters;
  recentSearches: string[];
  suggestions: SearchResult[];
}

export interface ThemeState {
  theme: 'light' | 'dark' | 'system';
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  initializeTheme: () => void;
}

export interface AudioState {
  currentLesson: AudioLesson | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playbackRate: number;
  playlist: AudioLesson[];
  currentIndex: number;
  setCurrentLesson: (lesson: AudioLesson | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setPlaybackRate: (rate: number) => void;
  setPlaylist: (lessons: AudioLesson[]) => void;
  setCurrentIndex: (index: number) => void;
  play: () => void;
  pause: () => void;
  next: () => void;
  previous: () => void;
  seek: (time: number) => void;
}

export interface FavoritesState {
  words: number[];
  verses: string[];
  lessons: string[];
  surahs: number[];
  addWord: (id: number) => void;
  removeWord: (id: number) => void;
  addVerse: (surah: number, ayah: number) => void;
  removeVerse: (surah: number, ayah: number) => void;
  addLesson: (id: string) => void;
  removeLesson: (id: string) => void;
  addSurah: (surah: number) => void;
  removeSurah: (surah: number) => void;
  isWordFavorite: (id: number) => boolean;
  isVerseFavorite: (surah: number, ayah: number) => boolean;
  isLessonFavorite: (id: string) => boolean;
  isSurahFavorite: (surah: number) => boolean;
  clearAll: () => void;
}

export interface StudentProfile {
  id: string;
  name: string;
  role: 'student';
  surahs: number[];
  contributions: string[];
}

export interface TeacherProfile {
  id: string;
  name: string;
  role: 'teacher';
  surahs: number[];
  specialization: string[];
}

export interface SupervisorProfile {
  id: string;
  name: string;
  role: 'supervisor';
  school: string;
}