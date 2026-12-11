import {mortgageStates, stateMortgagePath, stateSlug} from '@/lib/mortgage-states';
import catalog from '@/data/catalog.json';
import {spinWheels, wheelHref} from '@/lib/spin-wheels/catalog';
import type {ToolCategoryId} from '@/lib/site';
import {timeTools} from '@/lib/time/tools';

/** Shared discovery data; calculator engines and wheel article copy stay out of search. */
export type ToolListing = {
  slug: string; title: string; category: ToolCategoryId; subcategory: string; type: string;
  href?: string; iconSlug?: string; description?: string; searchTerms?: string[]; favorite?: boolean;
};
export const wheelListings: ToolListing[] = spinWheels.map(wheel => ({
  slug: wheel.slug, title: wheel.title, category: 'spin-wheels', subcategory: 'Random pickers', type: 'interactive_tool',
  href: wheelHref(wheel.slug), description: wheel.summary, searchTerms: wheel.searchTerms, favorite: false,
}));
export const timeListings: ToolListing[] = timeTools.map(tool => ({...tool, category: 'time', subcategory: 'Time & clocks', type: 'interactive_tool', favorite: false}));
export function stateListing(state: (typeof mortgageStates)[number]): ToolListing {
  return {
    slug: stateSlug(state.name) + '-mortgage-calculator', title: state.name + ' mortgage and property tax calculator',
    iconSlug: 'mortgage-calculator', category: 'finance', subcategory: 'Mortgage and Real Estate', type: 'interactive_tool', href: stateMortgagePath(state),
    description: 'Estimate a monthly mortgage payment with county property tax, insurance and PMI.',
    searchTerms: [state.code + ' mortgage', state.name + ' mortgage calculator with PMI', state.name + ' property tax estimator'],
  };
}
export const stateListings = mortgageStates.map(stateListing);
export const toolListings: ToolListing[] = [...catalog as ToolListing[], ...wheelListings, ...timeListings, ...stateListings];
export {toolHref} from './catalog-paths';
