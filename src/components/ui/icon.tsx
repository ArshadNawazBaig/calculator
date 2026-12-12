import {
  Calculator, CalendarDays, Clock3, Disc3, GraduationCap, HeartPulse,
  Landmark, LayoutGrid, PawPrint, type LucideProps,
} from 'lucide-react';

const icons = {
  all: LayoutGrid,
  students: GraduationCap,
  pets: PawPrint,
  finance: Landmark,
  health: HeartPulse,
  math: Calculator,
  everyday: CalendarDays,
  'spin-wheels': Disc3,
  time: Clock3,
};

export function Icon({name,...props}:{name:string}&LucideProps) {
  const Component=icons[name as keyof typeof icons]||Calculator;
  return <Component aria-hidden="true" strokeWidth={1.8} {...props}/>;
}
