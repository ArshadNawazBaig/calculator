import type {GuidanceSection} from '@/components/content/calculator-guidance';

export type Lesson = GuidanceSection & {tools: string[]; id: string};
