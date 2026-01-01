export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Lawyer {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
