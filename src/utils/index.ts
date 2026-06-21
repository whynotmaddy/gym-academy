export function calculateBMI(weightKg: number, heightCm: number): { bmi: number; category: string } {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  let category = 'Normal';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';
  return { bmi: Math.round(bmi * 10) / 10, category };
}

export function calculateTDEE(
  weightKg: number, heightCm: number, age: number, gender: 'male' | 'female', activity: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
): number {
  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  return Math.round(bmr * (multipliers[activity] || 1.2));
}

export function haversineDistance(
  lat1: number, lng1: number, lat2: number, lng2: number
): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export const GYM_LOCATION = { lat: 26.9124, lng: 75.7873 };

export const ADMIN_PASSWORD = 'admin123';

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function getConsecutiveStreak(attendance: { date: string; status: string }[]): number {
  if (!attendance.length) return 0;
  const sorted = [...attendance].filter(a => a.status === 'present').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  if (!sorted.length) return 0;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1].date);
    const curr = new Date(sorted[i].date);
    const diff = (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24);
    if (diff <= 1.5) streak++;
    else break;
  }
  return streak;
}

export function getAttendanceThisMonth(attendance: { date: string; status: string }[]): number {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  return attendance.filter(a => {
    const d = new Date(a.date);
    return d.getMonth() === month && d.getFullYear() === year && a.status === 'present';
  }).length;
}

export function generateMealPlan(remainingCalories: number): string[] {
  const meals: string[] = [];
  if (remainingCalories >= 1800) {
    meals.push('Breakfast: Oatmeal with banana and almonds (350 cal)');
    meals.push('Snack: Greek yogurt with berries (150 cal)');
    meals.push('Lunch: Grilled chicken breast with brown rice and vegetables (550 cal)');
    meals.push('Snack: Protein shake with peanut butter (250 cal)');
    meals.push('Dinner: Fish curry with roti and salad (500 cal)');
  } else if (remainingCalories >= 1200) {
    meals.push('Breakfast: Eggs with whole wheat toast and fruit (300 cal)');
    meals.push('Lunch: Dal with rice and vegetables (450 cal)');
    meals.push('Dinner: Grilled paneer with roti (350 cal)');
    meals.push('Snack: Mixed nuts and apple (100 cal)');
  } else if (remainingCalories >= 600) {
    meals.push('Lunch: Salad with grilled chicken (350 cal)');
    meals.push('Dinner: Soup with bread (250 cal)');
  } else {
    meals.push('Light snack: Fruit or salad within budget');
  }
  return meals;
}
