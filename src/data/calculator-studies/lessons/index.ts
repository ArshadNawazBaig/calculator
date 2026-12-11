import type {GuidanceSection} from '@/components/content/calculator-guidance';
import {arithmeticLessons} from './arithmetic';
import {notationLessons} from './notation';
import {measurementLessons} from './measurement';
import {numbersLessons} from './numbers';
import {financeLessons} from './finance';
import {recordsLessons} from './records';

// A worked problem can teach several operations. Keep one maintained copy of its arithmetic.
const lessons = [
  ...arithmeticLessons,
  ...notationLessons,
  ...measurementLessons,
  ...numbersLessons,
  ...financeLessons,
  ...recordsLessons,
];

export function lessonsFor(slug: string): GuidanceSection[] {
  return lessons.filter((lesson) => lesson.tools.includes(slug));
}
