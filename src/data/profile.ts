export interface ProfileData {
  name: string;
  title: string;
  bio: string;
  location: string;
  email: string;
  github?: string;
  linkedin?: string;
  avatarUrl?: string;
  resumeUrl?: string;
  university?: string;
  yearsExp?: string;
  projectsCount?: string;
  tagline?: string;
}

export const defaultProfile: ProfileData = {
  name: 'Juan Carlos',
  title: 'Desarrollador Web Full Stack',
  bio: 'Soy un desarrollador web apasionado por crear soluciones digitales que combinen funcionalidad impecable con un diseño visual atractivo. Estudiante de Ingeniería de Sistemas en la UNCP.',
  location: 'Huancayo, Perú',
  email: 'juancarloschmm@gmail.com',
  github: 'https://github.com/devjuancarlos10',
  linkedin: 'https://www.linkedin.com/in/devjuancarlos10/',
  avatarUrl: '',
  resumeUrl: '',
  university: 'UNCP',
  yearsExp: '3+',
  projectsCount: '25+',
  tagline: 'Creo experiencias digitales que combinan diseño elegante con código limpio y funcional.'
};
