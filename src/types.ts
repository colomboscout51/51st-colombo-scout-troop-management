/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Scout {
  id: string; // e.g. "51-001"
  firstName: string;
  lastName: string;
  patrol: string; // e.g. "Salalihini", "Woodpecker", etc.
  rank: string; // "Membership Badge", "Scout Master's Award", "President's Award"
  badges: string[]; // List of badge IDs earned
  dob: string; // YYYY-MM-DD
  joinedDate?: string; // YYYY-MM-DD
  phone: string; // Scout mobile phone
  status: 'Active' | 'Inactive';
  role?: 'Member' | 'Patrol Leader' | 'Asst. Patrol Leader' | 'Asst. Troop Leader' | 'Troop Quartermaster' | 'Troop Treasurer' | 'Senior';
  // Additional registration compliance fields
  nic?: string; 
  address?: string;
  parentName?: string;
  parentRelationship?: string;
  parentContact?: string; // Parent phone number (mandatory for profile matching check)
  whatsapp?: string;
  email?: string; // Match email check
  photo?: string; // Base64 or unsplash URL
}

export interface User {
  username: string;
  password?: string;
  role: 'admin' | 'scout';
  name: string;
  email: string;
  linkedScoutId?: string; // associated scout ID in DB
  nic?: string;
  firstLogin?: boolean;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderRole: string;
  message: string;
  timestamp: string;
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

export interface ScoutReport {
  id: string;
  name: string;
  email: string;
  membershipNo: string;
  issueType: string;
  details: string;
  timestamp: string;
  status: string;
}

export interface SystemAlert {
  id: string;
  timestamp: string;
  type: 'ADMIN_CHANGE' | 'MEMBER_CHANGE' | 'DRIVE_FULL';
  title: string;
  description: string;
  sentTo: string;
}

export interface Patrol {
  id: string;
  name: string;
  color: string; // hex colour
  description?: string;
}

export interface Badge {
  id: string;
  name: string;
  category: 'Efficiency' | 'Public Service' | 'Outdoor' | 'Special';
  icon: string; // Lucide icon identifier
  description: string;
}

export interface AttendanceEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: 'Weekly Meeting' | 'Camp' | 'Hike' | 'Community Service' | 'Special Event';
  location: string;
  attendees: string[]; // Array of Scout IDs present
}

export interface LogoConfig {
  type: 'badge' | 'image' | 'icon';
  text: string;
  bgColor: string;
  textColor: string;
  iconName: string;
  imageUrl?: string;
}

export interface AdminLog {
  id: string;
  timestamp: string; // ISO string
  adminEmail: string;
  adminName: string;
  adminRole: string;
  action: 'CREATE_SCOUT' | 'UPDATE_SCOUT' | 'DELETE_SCOUT' | 'PROMOTE_RANK' | 'AWARD_BADGE' | 'REVOKE_BADGE' | 'UPDATE_ATTENDANCE' | 'CREATE_EVENT' | 'DELETE_EVENT' | 'CREATE_PATROL' | 'DELETE_PATROL' | 'UPDATE_LOGO' | 'IMAGE_SYNC';
  targetId: string;
  targetName: string;
  details: string;
}

export interface AdminSession {
  email: string;
  name: string;
  role: string;
}
