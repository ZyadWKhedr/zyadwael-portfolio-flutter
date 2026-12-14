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
    id: 'backend-db',
    title: 'Backend & databases',
    skills: ['Firebase', 'Supabase', 'REST APIs', 'SQLite', 'PostgreSQL'],
  },
  {
    id: 'software-eng',
    title: 'Architecture & state',
    skills: ['Clean Architecture', 'Riverpod', 'Provider', 'BLoC', 'Testing'],
  },
  {
    id: 'machine-learning',
    title: 'On-device AI & tools',
    skills: ['ONNX Runtime', 'Python', 'OpenCV', 'Git', 'GitHub Actions'],
  },
];
