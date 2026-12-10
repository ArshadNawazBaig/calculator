/** Extract content coverage and per-calculator client message bundles. */
import {createServer} from 'vite';
import ts from 'typescript';
import {readFile, readdir, writeFile, mkdir, access} from 'node:fs/promises';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const textProperties = new Set(['title', 'description', 'alt', 'label', 'unit', 'hint', 'group', 'formula', 'explanation', 'question', 'answer', 'example', 'notes', 'limitations', 'paragraphs', 'displayValue', 'seoTitle', 'summary', 'entryLabel', 'steps', 'caption', 'headers', 'rows', 'quickAnswer', 'heading', 'answerHeading', 'tableHeading', 'tableIntroduction', 'tableCaption', 'firstColumn', 'before', 'after', 'sentence']);
const skippedProperties = new Set(['key', 'id', 'value', 'default', 'slug', 'algorithm', 'type', 'url', 'href', 'src', 'srcSet', 'sizes', 'className', 'format', 'name', 'd', 'viewBox', 'transform', 'fill', 'stroke', 'strokeWidth']);
export function collectContentMessages(value, set = new Set(), parent = '') {
  if (typeof value === 'string') {
    if (textProperties.has(parent) && value.trim() && /[a-zA-Z]/.test(value) && !/^(?:https?:|mailto:|\/)/.test(value)) set.add(value);
  } else if (Array.isArray(value)) value.forEach(item => collectContentMessages(item, set, parent));
  else if (value && typeof value === 'object') for (const [key, child] of Object.entries(value)) {
    // Geographic names retain their source spelling; controls and hints translate.
    if (key === 'options' && value.translateOptions === false) continue;
    // Exact input samples, encoded output, and executable expressions belong to
    // their table context. The same text may still translate elsewhere.
    if (key === 'rows' && Array.isArray(child) && Array.isArray(value.literalColumns)) {
      for (const row of child) if (Array.isArray(row)) row.forEach((cell, column) => {
        if (!value.literalColumns.includes(column)) collectContentMessages(cell, set, key);
      });
      continue;
    }
    collectContentMessages(child, set, key);
  }
  return set;
}
export async function translationSource() {
  const root = process.cwd();
  const server = await createServer({configFile: false, root, server: {middlewareMode: true, watch: null}, resolve: {alias: {'@': resolve(root, 'src')}}});
  const keys = new Set(), formulas = new Set(), pages = {}, pageCategories = {}, modules = new Map();
  const add = (set, value) => {
    if (typeof value === 'string' && value.trim() && /[a-zA-Z]/.test(value) && !/^(?:https?:|mailto:|\/)/.test(value)) set.add(value);
  };
  const collect = collectContentMessages;
  async function sourceModule(file) {
    if (modules.has(file)) return modules.get(file);
    const source = ts.createSourceFile(file, await readFile(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const entry = {keys: new Set(), imports: new Set()};
    modules.set(file, entry);
    function accept(value) {
      if (/^(?:\(prefers-reduced-motion:|transform \{value|translate\(|rotate\(|M\s*\d)/.test(value)) return;
      if (/[a-zA-Z]/.test(value) && (/\s/.test(value) || /^[A-Z][a-z]+$/.test(value)) && !/^(?:https?:|mailto:|\/|@\/|\.\/|use client|text\/)/.test(value)) add(entry.keys, value);
    }
    function visit(node) {
      if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
        const owner = node.parent;
        if (ts.isPropertyAssignment(owner) && owner.name.getText(source).replace(/['"]/g, '') === 'formula') formulas.add(node.text);
      }
      if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
        const p = node.parent;
        if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isCallExpression(p) && p.expression.kind === ts.SyntaxKind.ImportKeyword) entry.imports.add(node.text);
        else if (!ts.isLiteralTypeNode(p) && !(ts.isJsxAttribute(p) && skippedProperties.has(p.name.getText(source))) && !(ts.isPropertyAssignment(p) && skippedProperties.has(p.name.getText(source)))) {
          let ancestor = p;
          while (ancestor && !ts.isJsxAttribute(ancestor) && !ts.isStatement(ancestor)) ancestor = ancestor.parent;
          if (!ancestor || !ts.isJsxAttribute(ancestor) || !skippedProperties.has(ancestor.name.getText(source))) accept(node.text);
        }
      } else if (ts.isTemplateExpression(node)) {
        if (!(ts.isJsxExpression(node.parent) && ts.isJsxAttribute(node.parent.parent) && skippedProperties.has(node.parent.parent.name.getText(source)))) {
          const value = node.head.text + node.templateSpans.map((span, index) => `{value${index}}${span.literal.text}`).join('');
          if (/\b[a-zA-Z]{2,}\b/.test(value.replace(/\{value\d+\}/g, ''))) accept(value);
        }
      } else if (ts.isJsxText(node)) {
        const text = node.text.replace(/\s+/g, ' ').trim();
        if (text) accept(text);
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
    return entry;
  }
  async function dependencyKeys(file, visited = new Set()) {
    if (visited.has(file)) return new Set();
    visited.add(file);
    const entry = await sourceModule(file), result = new Set(entry.keys);
    for (const name of entry.imports) {
      const target = name.startsWith('@/') ? resolve(root, 'src', name.slice(2)) : resolve(dirname(file), name);
      if (target.startsWith(resolve(root, 'src/data')) && target.endsWith('.json')) {
        collect(JSON.parse(await readFile(target, 'utf8')), result);
        continue;
      }
      if (![resolve(root, 'src/lib/calculators'), resolve(root, 'src/lib/data')].some(prefix => target.startsWith(prefix)) || /(?:definitions|registry)$/.test(target)) continue;
      for (const suffix of ['.ts', '.tsx']) {
        try { await access(target + suffix); } catch { continue; }
        for (const key of await dependencyKeys(target + suffix, visited)) result.add(key);
        break;
      }
    }
    return result;
  }
  try {
    const {definitions, catalog, blocked, isIndexableTool} = await server.ssrLoadModule('/src/lib/calculators/registry.ts');
    const {calculate} = await server.ssrLoadModule('/src/lib/calculators/engine.ts');
    const {defaults} = await server.ssrLoadModule('/src/lib/calculators/types.ts');
    const rendered = {finance: new Set(), health: new Set(), math: new Set(), everyday: new Set()};
    for (const definition of definitions) {
      const owned = new Set(); collect(definition, owned);
      for (const mode of definition.modes.filter(mode => mode.algorithm.startsWith('toolkit-'))) for (const field of mode.fields) {
        if (field.type === 'text' || field.type === 'textarea') add(owned,field.default);
        if (field.type === 'rows') {
          for (const column of field.rowColumns || []) if (!column.type || column.type === 'text') add(owned,column.default);
          for (const row of JSON.parse(field.default)) for (const column of field.rowColumns || []) if (!column.type || column.type === 'text') add(owned,row[column.key]);
        }
      }
      pages[definition.slug] = [...owned].sort();
      definition.modes.forEach(mode => formulas.add(mode.formula));
      pageCategories[definition.slug] = catalog.find(tool => tool.slug === definition.slug).category;
      for (const key of owned) keys.add(key);
      for (const mode of definition.modes) {
        // No network requests during extraction. Provider messages are scanned below.
        if (['currency-reference', 'currency-global', 'road-route'].includes(mode.algorithm)) continue;
        const category = pageCategories[definition.slug];
        try {
          const result = await calculate(category, mode, defaults(mode));
          for (const metric of result.metrics) { add(rendered[category], metric.label); add(rendered[category], metric.unit); }
          for (const heading of result.table?.headers || []) add(rendered[category], heading);
          for (const point of result.chart || []) add(rendered[category], point.label);
        } catch (error) { add(rendered[category], error.message); }
      }
    }
    Object.values(blocked).forEach(value => add(keys, value));
    const info = JSON.parse(await readFile('src/data/information-content.json', 'utf8'));
    collect(JSON.parse(await readFile('src/data/analytics-copy.json', 'utf8')), keys);
    const {guides} = await server.ssrLoadModule('/src/data/guides.ts');
    // The current source owns translation coverage. A stale generated manifest
    // must never exclude a new or revised guide from the release check.
    const translatedGuides = guides;
    const {mathSearchContent} = await server.ssrLoadModule('/src/data/math-search-content.ts');
    collect(mathSearchContent, keys);
    for (const entry of Object.values(mathSearchContent)) for (const row of entry?.rows || []) formulas.add(row.formula);
    // The illustrated tables render on the server. Expressions and literal inputs retain their notation.
    const {calculatorExamples} = await server.ssrLoadModule('/src/lib/calculator-examples.ts');
    for (const example of Object.values(calculatorExamples)) {
      for (const label of [example.title, example.inputHeading, example.resultHeading, example.note]) add(keys, label);
      for (const given of example.given || []) add(keys, given.label);
      for (const row of example.rows) add(keys, row.label);
    }
    const content = JSON.parse(await readFile('src/data/calculator-content.json', 'utf8'));
    collect(JSON.parse(await readFile('src/data/directory-content.json', 'utf8')), keys);
    for (const entry of [...Object.values(info), ...Object.values(translatedGuides), ...Object.values(content)]) collect(entry, keys);
    const {calculatorCardData} = await server.ssrLoadModule('/src/lib/calculator-cards.ts');
    const descriptions = Object.fromEntries(catalog.map(tool => [tool.slug, calculatorCardData(tool).description]));
    Object.values(descriptions).forEach(value => add(keys, value));
    collect(JSON.parse(await readFile('src/data/vehicle-tax-2026.json', 'utf8')), keys);
    const runtime = {};
    const common = new Set((await sourceModule(resolve(root, 'src/lib/calculators/engine.ts'))).keys);
    // The exported artwork owns its descriptive alt text. Keep it in the
    // calculator client bundles after the source SVG moves out of runtime code.
    collect(JSON.parse(await readFile('src/data/illustrations.json', 'utf8')), common);
    for (const entry of await readdir('src/components/calculators')) {
      if (!/\.tsx?$/.test(entry)) continue;
      const parsed = await sourceModule(resolve(root, 'src/components/calculators', entry));
      for (const key of parsed.keys) common.add(key);
    }
    for (const helper of ['input-display', 'result-presentation', 'row-data', 'record-csv']) {
      for (const key of await dependencyKeys(resolve(root, `src/lib/calculators/${helper}.ts`))) common.add(key);
    }
    for (const category of ['finance', 'health', 'math', 'everyday']) {
      const categoryKeys = await dependencyKeys(resolve(root, `src/lib/calculators/${category}-engine.ts`));
      if (category === 'everyday') for (const helper of ['base64-codec', 'road-route']) for (const key of await dependencyKeys(resolve(root, `src/lib/calculators/${helper}.ts`))) categoryKeys.add(key);
      if (category === 'everyday') for (const key of (await sourceModule(resolve(root, 'src/app/api/road-route/route.ts'))).keys) categoryKeys.add(key);
      runtime[category] = [...new Set([...common, ...categoryKeys, ...rendered[category]])].sort();
      runtime[category].forEach(key => keys.add(key));
    }
    for (const file of ['src/components/i18n/calculator-article.tsx', 'src/components/content/worked-example.tsx', 'src/lib/i18n/pages.tsx', 'src/lib/i18n/content-pages.tsx', 'src/components/content/student-tools.tsx', 'src/components/content/category-navigation.tsx', 'src/components/content/student-directory.tsx', 'src/lib/student-tools.ts']) {
      for (const key of (await sourceModule(resolve(root, file))).keys) keys.add(key);
    }
    for (const entry of await readdir('src/components/workspace')) {
      if (!/\.tsx?$/.test(entry)) continue;
      for (const key of (await sourceModule(resolve(root, 'src/components/workspace', entry))).keys) keys.add(key);
    }
    const existing = JSON.parse(await readFile('src/data/locales/es.json', 'utf8'));
    Object.keys(existing).filter(key => !/^tool\.|^description\./.test(key)).forEach(key => keys.add(key));
    // Discover current t() messages independently of the existing dictionaries,
    // so editing a shared control cannot silently leave every locale in English.
    const sharedKeys = new Set();
    async function translatedComponentKeys(directory) {
      for (const entry of await readdir(directory, {withFileTypes: true})) {
        const file = resolve(directory, entry.name);
        if (entry.isDirectory()) {
          if (entry.name !== 'admin') await translatedComponentKeys(file);
          continue;
        }
        if (!/\.tsx?$/.test(entry.name)) continue;
        const source = ts.createSourceFile(file, await readFile(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
        const client = source.statements.some(node => ts.isExpressionStatement(node) && ts.isStringLiteral(node.expression) && node.expression.text === 'use client');
        function accept(node) {
          if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
            add(keys, node.text);
            if ((!file.includes('/content/') || client) && !file.includes('/calculators/') && !file.includes('/spin-wheels/') && !file.includes('/time/')) add(sharedKeys, node.text);
          } else if (ts.isConditionalExpression(node)) {accept(node.whenTrue); accept(node.whenFalse);}
        }
        function visit(node) {
          if (ts.isCallExpression(node) && node.expression.getText(source) === 't' && node.arguments[0]) accept(node.arguments[0]);
          ts.forEachChild(node, visit);
        }
        visit(source);
      }
    }
    await translatedComponentKeys(resolve(root, 'src/components'));
    const {navigationLinks, secondaryNavigationLinks} = await server.ssrLoadModule('/src/components/layout/navigation.ts');
    for (const {label} of [...navigationLinks, ...secondaryNavigationLinks]) {add(keys, label); add(sharedKeys, label);}
    // Routes match current localized content. Unavailable tools and system pages
    // stay outside the indexable translation manifest.
    const {categories} = await server.ssrLoadModule('/src/lib/site.ts');
    const {categorySlug} = await server.ssrLoadModule('/src/lib/catalog-paths.ts');
    const {spinWheels} = await server.ssrLoadModule('/src/lib/spin-wheels/catalog.ts');
    const {wheelGuides} = await server.ssrLoadModule('/src/lib/spin-wheels/guides.ts');
    for (const wheel of spinWheels) {
      collect(wheel, keys);
      for (const entry of [...wheel.entries, ...wheel.presets.flatMap(preset => preset.entries)]) add(keys, entry);
      collect(wheelGuides[wheel.slug], keys);
    }
    const wheelRuntime = new Set(), homeRuntime = new Set();
    const {homeGuideImages} = await server.ssrLoadModule('/src/data/home-guide-images.ts');
    const {homeSectionImages} = await server.ssrLoadModule('/src/data/home-section-images.ts');
    // Card and section descriptions live in image metadata, outside t() calls.
    for (const images of [homeGuideImages, homeSectionImages]) {
      collect(images, keys);
      collect(images, homeRuntime);
    }
    for (const file of ['src/components/spin-wheels/wheel-page.tsx', 'src/components/spin-wheels/library-page.tsx', 'src/components/spin-wheels/wheel-editor.tsx', 'src/lib/spin-wheels/engine.ts', 'src/components/home/home-explorer.tsx', 'src/components/home/featured-tools.tsx', 'src/components/home/home-details.tsx', 'src/components/home/learning-guides.tsx', 'src/components/i18n/localized-home.tsx', 'src/lib/home-content.ts']) {
      for (const key of (await sourceModule(resolve(root, file))).keys) keys.add(key);
      if (file.endsWith('wheel-editor.tsx') || file.endsWith('spin-wheels/engine.ts')) for (const key of (await sourceModule(resolve(root, file))).keys) wheelRuntime.add(key);
      if (file.includes('/home/') || file.endsWith('home-content.ts')) for (const key of (await sourceModule(resolve(root, file))).keys) homeRuntime.add(key);
    }
    const {timePaths} = await server.ssrLoadModule('/src/lib/time/catalog.ts');
    const {timeTools, timeCategory} = await server.ssrLoadModule('/src/lib/time/tools.ts');
    const {timeGuides} = await server.ssrLoadModule('/src/lib/time/content.ts');
    const timeRuntime = new Set();
    const timePageKeys = collect(timeGuides);
    collect(timeTools, timePageKeys);
    collect(timeGuides, keys); collect(timeCategory, keys);
    for (const tool of timeTools) {collect(tool, keys); descriptions[tool.slug] = tool.description;}
    for (const file of ['src/lib/time/tools.ts', 'src/lib/time/catalog.ts', 'src/components/time/time-page.tsx', 'src/components/time/time-collection.tsx', 'src/components/time/world-clock.tsx', 'src/components/time/zone-directory.tsx', 'src/components/time/timer-tool.tsx']) {
      // Explicit t() calls avoid translating code, selectors, or geographic identifiers.
      const source = ts.createSourceFile(file, await readFile(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      function visit(node) {
        // Related link titles also reach t() through data on the time page.
        if (file.endsWith('/time-page.tsx') && ts.isStringLiteralLike(node)) add(timePageKeys, node.text);
        if (ts.isCallExpression(node) && node.expression.getText(source) === 't') {
          function accept(part) {
            if (ts.isStringLiteral(part)) {add(keys, part.text); if (/world-clock|zone-directory|timer-tool/.test(file)) add(timeRuntime, part.text);}
            else if (ts.isConditionalExpression(part)) {accept(part.whenTrue); accept(part.whenFalse);}
          }
          if (node.arguments[0]) accept(node.arguments[0]);
        }
        ts.forEachChild(node, visit);
      }
      visit(source);
    }
    for (const key of ['Time & clocks','Hours','Minutes','Seconds','Africa','America','Antarctica','Arctic','Asia','Atlantic','Australia','Europe','Indian','Pacific','UTC','World Clock','All Time Zones','Online Timer','Online Stopwatch','Current time in {place}','See the current time and date in {place}, with its UTC offset, upcoming clock changes, and world clock comparison.']) {add(keys,key); add(timeRuntime,key);}
    for (const file of ['src/components/time/meeting-planner.tsx', 'src/lib/time/meeting.ts', 'src/lib/time/wall-time.ts']) {
      for (const key of (await sourceModule(resolve(root, file))).keys) {add(keys,key); add(timeRuntime,key);}
    }
    for (const color of ['Red','Orange','Yellow','Green','Blue','Purple','Pink','Teal','White','Black']) add(keys, color);
    const paths = [...timePaths, '/', '/calculators', '/calculators/students', '/guides', '/sitemap','/faq', '/spin-wheels', ...spinWheels.map(wheel => `/spin-wheels/${wheel.slug}`), ...categories.map(c => `/calculators/${c.id}`), ...new Set(catalog.map(tool => `/calculators/${tool.category}/${categorySlug(tool.subcategory)}`)), ...Object.keys(info).map(slug => `/${slug}`), ...Object.keys(translatedGuides).map(slug => `/guides/${slug}`), ...catalog.filter(tool => isIndexableTool(tool.slug)).map(tool => `/${tool.slug}`)];
    const {publishedLocales} = await server.ssrLoadModule('/src/lib/i18n/config.ts');
    const timePage = [...new Set([...timePageKeys, ...timeRuntime])].sort();
    return {publishedLocales, sharedKeys: [...sharedKeys].sort(), timeRuntime: [...timeRuntime].sort(), timePage, keys: [...keys].sort(), formulas: [...formulas].sort(), pages, runtime, pageCategories, paths, descriptions, wheelRuntime: [...wheelRuntime].sort(), homeRuntime: [...homeRuntime].sort()};
  } finally { await server.close(); }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = await translationSource(), target = process.argv[2] || '/tmp/finflo-i18n-source.json';
  await mkdir(dirname(target), {recursive: true});
  await writeFile(target, JSON.stringify(data, null, 2) + '\n');
  console.log(JSON.stringify({keys: data.keys.length, words: data.keys.reduce((sum, key) => sum + key.split(/\s+/).length, 0), runtime: Object.fromEntries(Object.entries(data.runtime).map(([category, keys]) => [category, keys.length])), pages: Object.keys(data.pages).length, paths: data.paths.length, target}));
}
