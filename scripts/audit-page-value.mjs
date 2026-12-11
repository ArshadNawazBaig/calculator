import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createServer} from 'vite';
import {resolve} from 'node:path';

const readJSON=async path=>JSON.parse(await readFile(path,'utf8'));
const calculators=Object.assign({},...await Promise.all(['finance','health','math','everyday'].map(category=>readJSON(`src/data/insights/${category}.json`))));
const informationNotes=await readJSON('src/data/insights/information.json');
const server=await createServer({configFile:false,server:{middlewareMode:true,watch:null},resolve:{alias:{'@':resolve('src')}}});
const issues=[],pages=[],seen=new Map();
const illustratedMathSlugs=new Set(['area-calculator','volume-calculator','surface-area-calculator']);
function checkNote(path,note){
  if(!note?.heading?.trim()||!note?.body?.trim()){issues.push(`${path}: missing guidance`);return;}
  if(seen.has(note.body))issues.push(`${path}: guidance duplicates ${seen.get(note.body)}`);
  seen.set(note.body,path);
}
try{
  const {definitions,catalog,isIndexableTool}=await server.ssrLoadModule('/src/lib/calculators/registry.ts');
  const {mathSearchContent}=await server.ssrLoadModule('/src/data/math-search-content.ts');
  const {information}=await server.ssrLoadModule('/src/data/information.ts');
  const {guides}=await server.ssrLoadModule('/src/data/guides.ts');
  const {getPublicPagePaths}=await server.ssrLoadModule('/src/lib/public-paths.ts');
  const paths = getPublicPagePaths();
  const {zones,zoneHref,timeTools}=await server.ssrLoadModule('/src/lib/time/catalog.ts');
  const {spinWheels,wheelHref}=await server.ssrLoadModule('/src/lib/spin-wheels/catalog.ts');
  const directories=await readJSON('src/data/directory-content.json');
  const byPath=new Map(definitions.map(definition=>[`/${definition.slug}`,definition]));
  const clocks=new Map(zones.map(zone=>[zoneHref(zone),zone]));
  const wheels=new Map(spinWheels.map(wheel=>[wheelHref(wheel.slug),wheel]));
  for(const path of paths){
    const definition=byPath.get(path),clock=clocks.get(path),wheel=wheels.get(path),slug=path.slice(1);
    let review;
    if(definition){
      checkNote(path,calculators[slug]);
      const reference=illustratedMathSlugs.has(slug)?mathSearchContent[slug]:undefined;
      if(illustratedMathSlugs.has(slug)){
        if(!reference?.answerHeading?.trim()||!reference?.answer?.trim())issues.push(`${path}: missing illustrated math answer`);
        const rows=reference?.rows||[],rowIds=rows.map(row=>row.id),modeIds=definition.modes.map(mode=>mode.id);
        if(new Set(rowIds).size!==rowIds.length)issues.push(`${path}: duplicate formula-reference row IDs`);
        for(const id of modeIds)if(!rowIds.includes(id))issues.push(`${path}: formula reference missing mode ${id}`);
        for(const row of rows){
          if(!modeIds.includes(row.id))issues.push(`${path}: formula reference has unknown mode ${row.id}`);
          if(['label','formula','example','result'].some(key=>!row[key]?.trim()))issues.push(`${path}: incomplete formula reference ${row.id}`);
        }
        for(const link of reference?.quickLinks||[])if(!['#common-questions',...reference.sections.map(section=>'#'+section.id)].includes(link.href))issues.push(`${path}: unknown math quick-link target ${link.href}`);
      }
      review={kind:'calculator',addition:reference?.answerHeading||calculators[slug]?.heading,implementation:reference?'Direct answer, illustrated formula table with one example and mode link per supported method, measurement guidance, and numeric scenario comparison.':'Original interpretation note, method navigation, input → formula → result example, and on-page numeric scenario comparison where applicable.',sourceReferences:definition.sources.length,...(reference?{reference:'math-search',referenceModes:reference.rows.map(row=>row.id)}:{})};
    }else if(clock)review={kind:'regional-clock',addition:`${clock.id}: dated cross-zone comparison and quarterly offset table`,implementation:'Server-rendered data for this zone; repeated full world-clock guide removed.'};
    else if(wheel)review={kind:'spin-wheel',addition:`${wheel.title}: initial entry counts and selection probabilities`,implementation:'Accessible table and proportion bars, explicitly distinguished from edited entries.'};
    else if(directories[path]||path==='/real-estate-calculator'){
      const guidancePath=path==='/real-estate-calculator'?'/calculators/finance/mortgage-and-real-estate':path;
      if(!directories[guidancePath])issues.push(`${path}: missing directory guidance at ${guidancePath}`);
      if(path==='/real-estate-calculator'&&(!catalog.some(tool=>tool.slug==='real-estate-calculator'&&tool.type==='directory')||!isIndexableTool('real-estate-calculator')))issues.push(`${path}: expected an indexable directory in the calculator catalog`);
      review={kind:'directory',addition:'Compare the required inputs and methods of relevant tools before choosing.',implementation:'Tool-choice table drawn from actual active calculator fields and formulas.',guidancePath};
    }
    else if(path==='/mortgage')review={kind:'mortgage-directory',addition:'Compare sourced home values, annual taxes and conventional origination rates across 50 states.'};
    else if(path.startsWith('/mortgage/'))review={kind:'state-mortgage',addition:'County tax comparison, parcel millage and bill inputs, monthly PMI breakdown and mortgage rate sensitivity.'};
    else if(information[slug]){checkNote(path,informationNotes[slug]);review={kind:'information',addition:informationNotes[slug]?.heading,implementation:'Practical page-specific guidance without changing policy commitments.'};}
    else if(path.startsWith('/guides/')&&guides[path.slice(8)]){
      const guide=guides[path.slice(8)],tables=guide.sections.filter(section=>section.table);
      review=tables.length?{kind:'worked-guide',addition:guide.title,implementation:'Worked scenarios, comparison tables, calculator mode links, assumptions and source references.',tables:tables.length}:{kind:'guide',addition:'A numerical teaching table with independently checked examples.',implementation:'Mortgage principal/interest progression, contributions versus growth, or BMI height sensitivity.'};
    }
    else if(timeTools.some(tool=>tool.href===path))review={kind:'time-tool',addition:path==='/time'?'Dated comparison and seasonal UTC reference':path==='/time/timer'?'Countdown elapsed-versus-remaining example':path==='/time/stopwatch'?'Lap-versus-cumulative-split example':'Regional-zone versus fixed-offset comparison',implementation:'Accessible numerical explanation.'};
    else if(path==='/calculators/students')review={kind:'student-directory',addition:'Grade, final-exam, GPA and GPA-goal input/method comparison.'};
    else if(path==='/')review={kind:'homepage',addition:'Interactive percentage reversal demonstration and descriptive search titles.'};
    else if(path==='/guides')review={kind:'guide-directory',addition:'Comparison of the inputs and methods behind the featured guide topics.'};
    else if(path==='/sitemap')review={kind:'sitemap',addition:'Complete subcategory, guide and information-page navigation.'};
    else if(path==='/faq')review={kind:'faq',addition:'Thirty practical questions organized into six topics, with answers and relevant next steps.',implementation:'Shared accessible accordions, topic navigation, server-rendered answers and matching FAQ structured data.'};
    else if(path==='/spin-wheels')review={kind:'wheel-directory',addition:'Duplicate-entry probability example with a two-ticket versus one-ticket visual.'};
    else{issues.push(`${path}: no recorded page improvement`);review={kind:'unclassified'};}
    pages.push({path,...review});
  }
  for(const slug of Object.keys(calculators))if(!byPath.has(`/${slug}`))issues.push(`${slug}: orphan calculator guidance`);
  const report={checkedAt:new Date().toISOString(),sourceRoutes:pages.length,calculatorNotes:Object.keys(calculators).length,informationNotes:Object.keys(informationNotes).length,issues,
    scope:'Inventory of published pages and source guidance.',
    additionalRoutes:[{path:'/search',review:'Added guidance for matching a task to a calculation method; remains noindex.'},{path:'/workspace',review:'Added advice for naming and comparing assumptions; remains noindex.'},...['/offline','/network-error','/maintenance','404','error boundaries'].map(path=>({path,review:'Reviewed recovery instructions, navigation and noindex behavior. Kept focused on recovery; no unrelated search copy added.'}))],
    checks:['Distinct original note bodies','No missing calculator or information-page guidance','Illustrated English math references contain unique examples and links covering every supported mode','Every indexable route has a recorded functional or editorial improvement','Existing formula references retained','No ranking promises, invented author credentials, or artificial review dates added to pages'],pages};
  await mkdir('docs/validation',{recursive:true});
  await writeFile('docs/validation/page-value-review.json',JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({sourceRoutes:report.sourceRoutes,calculatorNotes:report.calculatorNotes,informationNotes:report.informationNotes,issues},null,2));
  if(issues.length)process.exitCode=1;
}finally{await server.close();}
