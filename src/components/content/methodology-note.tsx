import {BookOpen, ChevronRight} from 'lucide-react';
import Link from '@/components/document-link';

export function MethodologyNote() {
  return <div className="aside-note" data-theme-surface="dark">
    <BookOpen size={28} aria-hidden="true"/>
    <h3>Know the why.</h3>
    <p>Every useful result starts with clear assumptions. Explore the formula before making a decision.</p>
    <Link className="button button-primary" href="/methodology"><span>Our methodology</span><ChevronRight size={16} aria-hidden="true"/></Link>
  </div>;
}
