import {CategoryOption, CategoryOptions} from '@/components/ui/category-options';
import {petDirectory} from '@/lib/pet-tools';
import {catalog} from '@/lib/calculators/registry';
import {categories} from '@/lib/site';
import {studentDirectory, studentTools} from '@/lib/student-tools';
import {spinWheels} from '@/lib/spin-wheels/catalog';
import {timeTools} from '@/lib/time/tools';
import styles from './category-navigation.module.css';

const links = [
  {href: studentDirectory.path, label: 'Student tools', icon: 'students', count: studentTools.length},
  {href: petDirectory.path, label: 'Pet care', icon: 'pets', count: catalog.filter(tool => tool.subcategory === petDirectory.name).length},
  ...categories.map(category => ({href: `/calculators/${category.id}`, label: category.name, icon: category.icon, count: catalog.filter(tool => tool.category === category.id).length})),
  {href: '/time', label: 'Time & clocks', icon: 'time', count: timeTools.length},
  {href: '/spin-wheels', label: 'Spin wheels', icon: 'spin-wheels', count: spinWheels.length},
];

export function CategoryNavigation({currentPath = '/calculators'}: {currentPath?: string}) {
  const page = links.find(link => currentPath === link.href);
  const active = page ?? links.find(link => currentPath.startsWith(link.href + '/'));
  const current = page ? 'page' : 'location';
  return (
    <nav className={styles.navigation} aria-label="Browse by category" data-category-navigation>
      <CategoryOptions>
        {links.map(link => (
          <CategoryOption {...link} key={link.href} current={link === active ? current : undefined}/>
        ))}
      </CategoryOptions>
    </nav>
  );
}
