import {petStudies} from './pets';
import {financeStudies} from './finance';
import {healthStudies} from './health';
import {mathStudies} from './math';
import {everydayStudies} from './everyday';
import type {Study} from './types';

export const studies: Record<string, Study> = {...financeStudies, ...healthStudies, ...mathStudies, ...everydayStudies, ...petStudies};
