export interface Scout {
  id: string;
  firstName: string;
  lastName: string;
  patrol: string;
  rank: string;
  badges: string[];
  dob: string;
  joinedDate?: string;
  phone: string;
  status: 'Active' | 'Inactive';
  role?: string;
  nic?: string;
  address?: string;
  parentName?: string;
  parentRelationship?: string;
  parentContact?: string;
  whatsapp?: string;
  email?: string;
  photo?: string;
}

export interface User {
  username: string;
  password?: string;
  role: 'admin' | 'scout';
  name: string;
  email: string;
  linkedScoutId?: string;
  nic?: string;
  firstLogin?: boolean;
}

export interface Patrol {
  id: string;
  name: string;
  color: string;
  description?: string;
}

export interface Badge {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
}

export interface AttendanceEvent {
  id: string;
  title: string;
  date: string;
  type: string;
  location: string;
  attendees: string[];
}

export interface AdminLog {
  id: string;
  timestamp: string;
  adminEmail: string;
  adminName: string;
  adminRole: string;
  action: string;
  targetId: string;
  targetName: string;
  details: string;
}

export interface ELibraryFile {
  id: string;
  title: string;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
  description: string;
}

export interface PhotoAlbum {
  id: string;
  title: string;
  description: string;
  coverPhoto: string;
  photos: string[];
}

export interface SystemAlert {
  id: string;
  timestamp: string;
  type: string;
  title: string;
  description: string;
  sentTo: string;
}

export interface LogoConfig {
  type: 'badge' | 'image' | 'icon';
  text: string;
  bgColor: string;
  textColor: string;
  iconName: string;
  imageUrl?: string;
}

export interface AdminSession {
  email: string;
  name: string;
  role: string;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderRole: string;
  message: string;
  timestamp: string;
}