export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'gavel' | 'scale' | 'users' | 'building' | 'book' | 'shield';
}

export interface Lawyer {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}