// Calculator categories. `icon` is a key in components/Icon.jsx.

export const CATEGORIES = [
  {
    slug: 'math',
    name: 'Math',
    label: 'Math Calculators',
    icon: 'Sigma',
    description: 'Percentages and everyday number work, with the working shown.',
  },
  {
    slug: 'finance',
    name: 'Finance',
    label: 'Finance Calculators',
    icon: 'Wallet',
    description: 'Loan payments, discounts and sale prices for everyday money decisions.',
  },
  {
    slug: 'health',
    name: 'Health',
    label: 'Health Calculators',
    icon: 'HeartPulse',
    description: 'General wellness indicators such as body mass index.',
  },
  {
    slug: 'students',
    name: 'Students',
    label: 'Student Calculators',
    icon: 'GraduationCap',
    description: 'GPA and CGPA tools for course and semester results.',
  },
  {
    slug: 'date-time',
    name: 'Date & Time',
    label: 'Date & Time Calculators',
    icon: 'CalendarDays',
    description: 'Exact ages and the time between two dates.',
  },
  {
    slug: 'business',
    name: 'Business',
    label: 'Business Calculators',
    icon: 'Briefcase',
    description: 'Profit, margin and markup for pricing and reporting.',
  },
  {
    slug: 'converters',
    name: 'Converters',
    label: 'Unit Converters',
    icon: 'ArrowLeftRight',
    description: 'Length, weight, temperature, area, volume, speed and data units.',
  },
];

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}
