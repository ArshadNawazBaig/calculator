import {Cross} from 'lucide-react';
import {petDirectory} from '@/lib/pet-tools';
import {PetFirstAid} from '@/components/content/pet-first-aid';
import {CategoryNavigation} from '@/components/content/category-navigation';
import {DirectoryGuidance, directoryContent} from '@/components/content/directory-guidance';
import {PageHero} from '@/components/content/page-hero';
import {notFound} from 'next/navigation';
import {categories} from '@/lib/site';
import {catalog} from '@/lib/calculators/registry';
import {categorySlug} from '@/lib/catalog-paths';
import {pageMetadata} from '@/lib/metadata';
import {FilterableToolDirectory} from '@/components/content/filterable-tool-directory';
export const dynamicParams=false;
export function generateStaticParams(){return [...new Map(catalog.map(t=>[t.category+'/'+categorySlug(t.subcategory),{category:t.category,subcategory:categorySlug(t.subcategory)}])).values()];}
function group(category:string,subcategory:string){return catalog.filter(t=>t.category===category&&categorySlug(t.subcategory)===subcategory);}
type Props = {params: Promise<{category: string; subcategory: string}>};

export async function generateMetadata({params}: Props) {
  const p = await params;
  const tools = group(p.category, p.subcategory);
  if (!tools.length) return {};
  const category = categories.find(c => c.id === p.category);
  const path = `/calculators/${p.category}/${p.subcategory}`;
  const title = path === petDirectory.path ? petDirectory.title : `${tools[0].subcategory} ${category?.name.toLowerCase()} calculators`;
  return pageMetadata(title, directoryContent[path].description, path);
}

export default async function Page({params}: Props) {
  const p = await params;
  const c = categories.find(c => c.id === p.category);
  const tools = group(p.category, p.subcategory);
  if (!c || !tools.length) notFound();
  const path = `/calculators/${c.id}/${p.subcategory}`;
  const pets = path === petDirectory.path;
  return <>
    <PageHero eyebrow={`${c.name} · FINFLO`} title={`${tools[0].subcategory} calculators`}
      description={directoryContent[path].description}
      breadcrumbs={[{label: 'Calculators', href: '/calculators'}, {label: c.name, href: `/calculators/${c.id}`}, {label: tools[0].subcategory}]}>
      {pets && <a href="#first-aid" className="button button-secondary"><Cross size={18} aria-hidden="true"/>Pet first aid quick reference</a>}
    </PageHero>
    <div className="container directory-page page-content">
      <CategoryNavigation currentPath={path}/>
      <FilterableToolDirectory category={c.id} key={path} grouped={false}
        searchSubject={pets ? 'pet calculators' : undefined}
        tools={pets ? tools.map(tool => ({...tool, filterNames: [tool.title, tool.slug, ...(tool.searchTerms ?? [])]})) : tools}/>
      {pets && <PetFirstAid/>}
      <DirectoryGuidance path={path}/>
    </div>
  </>;
}
