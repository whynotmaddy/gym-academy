import type {
  Member, Staff, Notice, Product, MembershipPlan,
  ProblemTicket, EnquiryTicket, SessionState, RevenueRecord
} from '../types';

const KEYS = {
  MEMBERS: 'gym_members',
  STAFF: 'gym_staff',
  NOTICES: 'gym_notices',
  PRODUCTS: 'gym_products',
  PLANS: 'gym_plans',
  TICKETS: 'gym_tickets',
  ENQUIRIES: 'gym_enquiries',
  SESSION: 'gym_session',
  REVENUE: 'gym_revenue',
  INITIALIZED: 'gym_initialized',
};

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function randomCreds(): { username: string; password: string } {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const u = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  const p = Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return { username: u, password: p };
}

const SEED_PLANS: MembershipPlan[] = [
  { id: uid(), name: 'Basic', sport: 'Gym', duration: '1 Month', price: 1500, features: ['Access to gym floor', 'Locker room', 'Basic equipment'] },
  { id: uid(), name: 'Pro', sport: 'Gym', duration: '3 Months', price: 4000, features: ['Full gym access', 'Personal trainer (2x/week)', 'Locker + towel service'], popular: true },
  { id: uid(), name: 'Elite', sport: 'Gym', duration: '12 Months', price: 12000, features: ['Unlimited access', 'Daily personal trainer', 'Nutrition plan', 'Sauna access'] },
  { id: uid(), name: 'Starter', sport: 'Karate', duration: '1 Month', price: 1200, features: ['3 sessions/week', 'Uniform included', 'Belt grading'] },
  { id: uid(), name: 'Advanced', sport: 'Karate', duration: '6 Months', price: 6000, features: ['5 sessions/week', 'Competition prep', 'Belt grading'] },
  { id: uid(), name: 'Lap Pass', sport: 'Swimming', duration: '1 Month', price: 2000, features: ['Pool access', 'Swim coach (1x/week)', 'Shower facilities'] },
  { id: uid(), name: 'Aqua Pro', sport: 'Swimming', duration: '3 Months', price: 5000, features: ['Unlimited pool', 'Daily coach', 'Sauna included'] },
  { id: uid(), name: 'Casual', sport: 'Badminton', duration: '1 Month', price: 1000, features: ['Court booking (3h/week)', 'Equipment rental'] },
  { id: uid(), name: 'Competitive', sport: 'Badminton', duration: '6 Months', price: 5000, features: ['Unlimited court time', 'Coaching sessions', 'Tournament entry'] },
  { id: uid(), name: 'Zen', sport: 'Yoga', duration: '1 Month', price: 1200, features: ['4 sessions/week', 'Mat provided', 'Meditation room'] },
  { id: uid(), name: 'Zen Master', sport: 'Yoga', duration: '12 Months', price: 10000, features: ['Unlimited sessions', 'Private sessions (2x/month)', 'Wellness retreat'] },
  { id: uid(), name: 'Dance Pass', sport: 'Zumba', duration: '1 Month', price: 1000, features: ['3 classes/week', 'All levels welcome'] },
  { id: uid(), name: 'Dance Pro', sport: 'Zumba', duration: '3 Months', price: 2500, features: ['Unlimited classes', 'Performance group'] },
  { id: uid(), name: 'Court Pass', sport: 'Squash', duration: '1 Month', price: 1500, features: ['Court booking (4h/week)', 'Racket rental'] },
  { id: uid(), name: 'Court Pro', sport: 'Squash', duration: '6 Months', price: 7000, features: ['Unlimited court', 'Coaching (2x/week)', 'League entry'] },
  { id: uid(), name: 'Paddle Pass', sport: 'Pickleball', duration: '1 Month', price: 800, features: ['Court access (3h/week)', 'Paddle rental'] },
  { id: uid(), name: 'Paddle Pro', sport: 'Pickleball', duration: '3 Months', price: 2000, features: ['Unlimited court', 'Group coaching', 'Tournament entry'] },
];

const SEED_STAFF: Staff[] = [
  { id: uid(), name: 'Rajveer Singh', email: 'rajveer@gym.com', phone: '+91-98765-43210', ...randomCreds(), specialization: 'Strength & Conditioning', experience: '12 years', photo: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400', attendance: [] },
  { id: uid(), name: 'Priya Sharma', email: 'priya@gym.com', phone: '+91-98765-43211', ...randomCreds(), specialization: 'Yoga & Meditation', experience: '8 years', photo: 'https://images.pexels.com/photos/3836292/pexels-photo-3836292.jpeg?auto=compress&cs=tinysrgb&w=400', attendance: [] },
  { id: uid(), name: 'Arjun Mehta', email: 'arjun@gym.com', phone: '+91-98765-43212', ...randomCreds(), specialization: 'Karate & Martial Arts', experience: '15 years', photo: 'https://images.pexels.com/photos/866022/pexels-photo-866022.jpeg?auto=compress&cs=tinysrgb&w=400', attendance: [] },
  { id: uid(), name: 'Nisha Kapoor', email: 'nisha@gym.com', phone: '+91-98765-43213', ...randomCreds(), specialization: 'Zumba & Dance Fitness', experience: '6 years', photo: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400', attendance: [] },
  { id: uid(), name: 'Vikram Joshi', email: 'vikram@gym.com', phone: '+91-98765-43214', ...randomCreds(), specialization: 'Swimming & Aqua Fitness', experience: '10 years', photo: 'https://images.pexels.com/photos/2606398/pexels-photo-2606398.jpeg?auto=compress&cs=tinysrgb&w=400', attendance: [] },
  { id: uid(), name: 'Deepak Rawat', email: 'deepak@gym.com', phone: '+91-98765-43215', ...randomCreds(), specialization: 'Badminton & Racquet Sports', experience: '9 years', photo: 'https://images.pexels.com/photos/1638360/pexels-photo-1638360.jpeg?auto=compress&cs=tinysrgb&w=400', attendance: [] },
];

const SEED_MEMBERS: Member[] = [
  { id: uid(), name: 'Amit Verma', email: 'amit@email.com', phone: '+91-99001-12345', ...randomCreds(), plan: 'Pro', sport: 'Gym', goals: 'Muscle gain', joinDate: '2026-01-15', planExpiry: '2026-07-15', feeStatus: 'paid', lastPaymentDate: '2026-05-01', attendance: generateAttendance('2026-01-15') },
  { id: uid(), name: 'Sneha Gupta', email: 'sneha@email.com', phone: '+91-99001-12346', ...randomCreds(), plan: 'Zen Master', sport: 'Yoga', goals: 'Flexibility & stress relief', joinDate: '2026-02-01', planExpiry: '2026-08-01', feeStatus: 'pending', lastPaymentDate: '2026-04-01', attendance: generateAttendance('2026-02-01') },
  { id: uid(), name: 'Rohit Yadav', email: 'rohit@email.com', phone: '+91-99001-12347', ...randomCreds(), plan: 'Advanced', sport: 'Karate', goals: 'Black belt preparation', joinDate: '2026-03-10', planExpiry: '2026-09-10', feeStatus: 'overdue', lastPaymentDate: '2026-02-10', attendance: generateAttendance('2026-03-10') },
  { id: uid(), name: 'Kavita Rao', email: 'kavita@email.com', phone: '+91-99001-12348', ...randomCreds(), plan: 'Dance Pro', sport: 'Zumba', goals: 'Weight loss & fun', joinDate: '2026-04-01', planExpiry: '2026-07-01', feeStatus: 'paid', lastPaymentDate: '2026-05-10', attendance: generateAttendance('2026-04-01') },
];

function generateAttendance(since: string): { date: string; time: string; status: 'present' | 'absent' }[] {
  const records: { date: string; time: string; status: 'present' | 'absent' }[] = [];
  const start = new Date(since);
  const now = new Date();
  for (let d = new Date(start); d <= now; d.setDate(d.getDate() + 1)) {
    const dayOfWeek = d.getDay();
    if (dayOfWeek === 0) continue;
    const isPresent = Math.random() > 0.35;
    if (isPresent) {
      const h = 6 + Math.floor(Math.random() * 12);
      const m = Math.floor(Math.random() * 60);
      records.push({
        date: d.toISOString().split('T')[0],
        time: `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`,
        status: 'present',
      });
    }
  }
  return records;
}

const SEED_NOTICES: Notice[] = [
  { id: uid(), title: 'Summer Camp Registration Open', message: 'Register for our annual summer fitness camp starting June 1st. Limited spots available!', date: '2026-05-15', active: true },
  { id: uid(), title: 'New Squash Courts Ready', message: 'Our brand-new squash courts are now open for booking. Visit the front desk to reserve your slot.', date: '2026-05-10', active: true },
  { id: uid(), title: 'Holiday Hours', message: 'The academy will operate on reduced hours (6AM-8PM) during the May 25-27 holiday weekend.', date: '2026-05-08', active: true },
];

const SEED_PRODUCTS: Product[] = [
  { id: uid(), name: 'Whey Protein Isolate', category: 'Supplements', price: 2499, description: 'Premium whey protein, 2lb tub, 24g protein per serving', image: 'https://images.pexels.com/photos/371087/pexels-photo-371087.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: uid(), name: 'Resistance Band Set', category: 'Equipment', price: 899, description: '5-level resistance band set with door anchor and carry bag', image: 'https://images.pexels.com/photos/416476/pexels-photo-416476.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: uid(), name: 'Yoga Mat Premium', category: 'Accessories', price: 1299, description: '6mm thick non-slip yoga mat, 72" x 24", eco-friendly TPE material', image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: uid(), name: 'BCAA Energy Drink', category: 'Supplements', price: 599, description: 'Branch chain amino acids with caffeine, 30 servings, fruit punch flavor', image: 'https://images.pexels.com/photos/6167/pexels-photo-6167.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: uid(), name: 'Gym Gloves Pro', category: 'Accessories', price: 749, description: 'Leather palm grip gloves with wrist support, breathable mesh back', image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: uid(), name: 'Shaker Bottle 700ml', category: 'Accessories', price: 399, description: 'BPA-free shaker with mixing ball, leak-proof lid, measurement markings', image: 'https://images.pexels.com/photos/371087/pexels-photo-371087.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

const SEED_TICKETS: ProblemTicket[] = [
  { id: uid(), memberId: '', memberName: 'Amit Verma', subject: 'Broken locker', message: 'Locker #42 handle is broken and won\'t close properly.', date: '2026-05-18', status: 'open' },
  { id: uid(), memberId: '', memberName: 'Sneha Gupta', subject: 'AC not working in yoga room', message: 'The air conditioning in Studio B has been non-functional for 3 days.', date: '2026-05-16', status: 'open' },
];

const SEED_ENQUIRIES: EnquiryTicket[] = [
  { id: uid(), name: 'Rahul Patel', email: 'rahul@email.com', phone: '+91-99887-76543', subject: 'Group discount inquiry', message: 'We have a group of 10 people interested in gym memberships. Do you offer group discounts?', date: '2026-05-17', status: 'open' },
];

const SEED_REVENUE: RevenueRecord[] = [
  { month: 'Jan', amount: 45000, year: 2026 },
  { month: 'Feb', amount: 52000, year: 2026 },
  { month: 'Mar', amount: 48000, year: 2026 },
  { month: 'Apr', amount: 61000, year: 2026 },
  { month: 'May', amount: 55000, year: 2026 },
];

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, data: unknown): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function initializeStore(): void {
  if (localStorage.getItem(KEYS.INITIALIZED)) return;
  save(KEYS.MEMBERS, SEED_MEMBERS);
  save(KEYS.STAFF, SEED_STAFF);
  save(KEYS.NOTICES, SEED_NOTICES);
  save(KEYS.PRODUCTS, SEED_PRODUCTS);
  save(KEYS.PLANS, SEED_PLANS);
  save(KEYS.TICKETS, SEED_TICKETS);
  save(KEYS.ENQUIRIES, SEED_ENQUIRIES);
  save(KEYS.REVENUE, SEED_REVENUE);
  localStorage.setItem(KEYS.INITIALIZED, 'true');
}

// Members
export function getMembers(): Member[] { return load<Member[]>(KEYS.MEMBERS, []); }
export function saveMembers(m: Member[]): void { save(KEYS.MEMBERS, m); }
export function addMember(m: Omit<Member, 'id' | 'username' | 'password' | 'attendance'>): Member {
  const members = getMembers();
  const creds = randomCreds();
  const newMember: Member = { ...m, id: uid(), ...creds, attendance: [] };
  members.push(newMember);
  saveMembers(members);
  return newMember;
}
export function updateMember(id: string, updates: Partial<Member>): void {
  const members = getMembers().map(m => m.id === id ? { ...m, ...updates } : m);
  saveMembers(members);
}
export function getMemberByUsername(username: string): Member | undefined {
  return getMembers().find(m => m.username === username);
}

// Staff
export function getStaff(): Staff[] { return load<Staff[]>(KEYS.STAFF, []); }
export function saveStaff(s: Staff[]): void { save(KEYS.STAFF, s); }
export function addStaff(s: Omit<Staff, 'id' | 'username' | 'password' | 'attendance'>): Staff {
  const staff = getStaff();
  const creds = randomCreds();
  const newStaff: Staff = { ...s, id: uid(), ...creds, attendance: [] };
  staff.push(newStaff);
  saveStaff(staff);
  return newStaff;
}
export function updateStaff(id: string, updates: Partial<Staff>): void {
  const staff = getStaff().map(s => s.id === id ? { ...s, ...updates } : s);
  saveStaff(staff);
}
export function deleteStaff(id: string): void {
  saveStaff(getStaff().filter(s => s.id !== id));
}
export function getStaffByUsername(username: string): Staff | undefined {
  return getStaff().find(s => s.username === username);
}

// Notices
export function getNotices(): Notice[] { return load<Notice[]>(KEYS.NOTICES, []); }
export function saveNotices(n: Notice[]): void { save(KEYS.NOTICES, n); }
export function addNotice(n: Omit<Notice, 'id'>): void {
  const notices = getNotices();
  notices.push({ ...n, id: uid() });
  saveNotices(notices);
}
export function updateNotice(id: string, updates: Partial<Notice>): void {
  saveNotices(getNotices().map(n => n.id === id ? { ...n, ...updates } : n));
}
export function deleteNotice(id: string): void {
  saveNotices(getNotices().filter(n => n.id !== id));
}

// Products
export function getProducts(): Product[] { return load<Product[]>(KEYS.PRODUCTS, []); }
export function saveProducts(p: Product[]): void { save(KEYS.PRODUCTS, p); }
export function addProduct(p: Omit<Product, 'id'>): void {
  const products = getProducts();
  products.push({ ...p, id: uid() });
  saveProducts(products);
}
export function updateProduct(id: string, updates: Partial<Product>): void {
  saveProducts(getProducts().map(p => p.id === id ? { ...p, ...updates } : p));
}
export function deleteProduct(id: string): void {
  saveProducts(getProducts().filter(p => p.id !== id));
}

// Plans
export function getPlans(): MembershipPlan[] { return load<MembershipPlan[]>(KEYS.PLANS, []); }
export function savePlans(p: MembershipPlan[]): void { save(KEYS.PLANS, p); }

// Tickets
export function getTickets(): ProblemTicket[] { return load<ProblemTicket[]>(KEYS.TICKETS, []); }
export function saveTickets(t: ProblemTicket[]): void { save(KEYS.TICKETS, t); }
export function addTicket(t: Omit<ProblemTicket, 'id'>): void {
  const tickets = getTickets();
  tickets.push({ ...t, id: uid() });
  saveTickets(tickets);
}
export function resolveTicket(id: string): void {
  saveTickets(getTickets().map(t => t.id === id ? { ...t, status: 'resolved' as const } : t));
}

// Enquiries
export function getEnquiries(): EnquiryTicket[] { return load<EnquiryTicket[]>(KEYS.ENQUIRIES, []); }
export function saveEnquiries(e: EnquiryTicket[]): void { save(KEYS.ENQUIRIES, e); }
export function addEnquiry(e: Omit<EnquiryTicket, 'id'>): void {
  const enquiries = getEnquiries();
  enquiries.push({ ...e, id: uid() });
  saveEnquiries(enquiries);
}
export function resolveEnquiry(id: string): void {
  saveEnquiries(getEnquiries().map(e => e.id === id ? { ...e, status: 'resolved' as const } : e));
}

// Revenue
export function getRevenue(): RevenueRecord[] { return load<RevenueRecord[]>(KEYS.REVENUE, []); }
export function saveRevenue(r: RevenueRecord[]): void { save(KEYS.REVENUE, r); }

// Session
export function getSession(): SessionState | null {
  return load<SessionState | null>(KEYS.SESSION, null);
}
export function saveSession(s: SessionState | null): void {
  if (s) save(KEYS.SESSION, s);
  else localStorage.removeItem(KEYS.SESSION);
}
export function clearSession(): void {
  localStorage.removeItem(KEYS.SESSION);
}
