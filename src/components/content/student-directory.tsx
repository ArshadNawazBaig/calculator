import {ToolChooser} from './tool-chooser';
import {PageHero} from './page-hero';
import {CategoryNavigation} from './category-navigation';
import {StudentTools} from './student-tools';
import {JsonLd} from './json-ld';
import {studentDirectory, studentTools, studentToolHref} from '@/lib/student-tools';
import {breadcrumbData} from '@/lib/structured-data';
import {site} from '@/lib/site';

export function StudentDirectory() {
  return <>
    <PageHero eyebrow="The calculator library" title={studentDirectory.title} description={studentDirectory.description} breadcrumbs={[{label: 'All calculators', href: '/calculators'}, {label: 'Student tools'}]}/>
    <div className="container directory-page page-content">
      <CategoryNavigation currentPath={studentDirectory.path}/>
      <StudentTools/>
      <ToolChooser slugs={studentTools.map(tool => tool.slug)}/>
    </div>
    <JsonLd data={{'@context': 'https://schema.org', '@type': 'CollectionPage', name: studentDirectory.title, description: studentDirectory.description, url: site.url + studentDirectory.path, inLanguage: 'en', mainEntity: {'@type': 'ItemList', itemListElement: studentTools.map((tool, index) => ({'@type': 'ListItem', position: index + 1, name: tool.title, url: site.url + studentToolHref(tool)}))}}}/>
    <JsonLd data={breadcrumbData([{name: 'Home', path: '/'}, {name: 'All calculators', path: '/calculators'}, {name: studentDirectory.title, path: studentDirectory.path}])}/>
  </>;
}
