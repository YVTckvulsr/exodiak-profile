export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum Section {
  HOME = 'home',
  ABOUT = 'about',
  PROJECTS = 'projects',
  LIVE = 'live',
  CONTACT = 'contact'
}

export interface VideoGenerationState {
  isLoading: boolean;
  statusMessage: string;
  videoUri: string | null;
  error: string | null;
}