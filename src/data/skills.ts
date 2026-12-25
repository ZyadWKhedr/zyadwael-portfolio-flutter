export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'mobile-dev',
    title: 'Mobile development',
    skills: ['Flutter', 'Dart', 'Google Maps', 'Offline Caching', 'App Store & Play Release'],
  },
  {
    id: 'software-eng',
    title: 'Architecture & state',
    skills: ['Clean Architecture', 'SOLID', 'Riverpod', 'Provider', 'BLoC'],
  },
  {
    id: 'backend-db',
    title: 'Backend & databases',
    skills: ['Firebase', 'Supabase', 'REST APIs', 'SQLite', 'PostgreSQL'],
  },
  {
    id: 'machine-learning',
    title: 'AI integration & tools',
    skills: ['ONNX Runtime', 'Git & GitHub', 'Android Studio', 'Xcode'],
  },
];
