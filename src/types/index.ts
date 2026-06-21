export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  plan: string;
  sport: string;
  goals: string;
  joinDate: string;
  planExpiry: string;
  feeStatus: 'paid' | 'pending' | 'overdue';
  lastPaymentDate: string;
  attendance: AttendanceRecord[];
}

export interface AttendanceRecord {
  date: string;
  time: string;
  status: 'present' | 'absent';
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  specialization: string;
  experience: string;
  photo: string;
  attendance: StaffAttendance[];
}

export interface StaffAttendance {
  date: string;
  time: string;
  verified: boolean;
  coordinates?: { lat: number; lng: number };
}

export interface Notice {
  id: string;
  title: string;
  message: string;
  date: string;
  active: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  sport: string;
  duration: string;
  price: number;
  features: string[];
  popular?: boolean;
}

export interface ProblemTicket {
  id: string;
  memberId: string;
  memberName: string;
  subject: string;
  message: string;
  date: string;
  status: 'open' | 'resolved';
}

export interface EnquiryTicket {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: 'open' | 'resolved';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface SessionState {
  type: 'member' | 'staff' | 'admin';
  id: string;
  name: string;
}

export interface RevenueRecord {
  month: string;
  amount: number;
  year: number;
}
