import {petDirectory} from './pet-tools';
import {toolListings,type ToolListing} from "@/lib/tool-listings";
import type {BrowseCategoryId} from "@/lib/site";

function normalize(value:string) {
  return value.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
}

const firstAid: ToolListing = {
  title: 'Pet First Aid Quick Reference', slug: 'pet-first-aid', href: petDirectory.firstAid,
  type: 'reference', iconSlug: 'pet-emergency-kit-calculator', category: 'everyday', subcategory: petDirectory.name,
  description: 'Find emergency steps for dogs and cats and the US animal poison control number.',
  searchTerms: ['dog cat emergency vet', 'poison control', 'seizure', 'heatstroke', 'bleeding'], favorite: false,
};
const index=[...toolListings, firstAid].map(tool=>({
  tool,
  title:normalize(tool.title),
  text:normalize(`${tool.title} ${tool.slug} ${tool.category} ${tool.subcategory} ${(tool.searchTerms||[]).join(" ")}`),
}));

/** Shared by live suggestions and the full results page. No calculation engines are loaded. */
export function searchCalculators(query:string,category?:BrowseCategoryId):ToolListing[] {
  const phrase=normalize(query);
  if(!phrase)return [];
  const terms=phrase.split(/\s+/).map(term => term === 'pets' ? 'pet' : term);
  return index
    .filter(({tool, text}) => {
      const inCategory = category === 'pets' ? tool.subcategory === petDirectory.name : !category || tool.category === category;
      return inCategory && terms.every(term => text.includes(term));
    })
    .map(item=>{
      const name=item.title.replace(/\s+calculator$/,"");
      const score=(name===phrase||item.title===phrase?1000:item.title.startsWith(phrase)?500:item.title.includes(phrase)?250:0)
        +terms.reduce((total,term)=>total+(item.title.split(" ").some(word=>word.startsWith(term))?30:item.title.includes(term)?10:0),0);
      return {tool:item.tool,score};
    })
    .sort((a,b)=>b.score-a.score||a.tool.title.localeCompare(b.tool.title))
    .map(item=>item.tool);
}
