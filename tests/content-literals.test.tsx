import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {CalculatorGuidance, type GuidanceSection} from '@/components/content/calculator-guidance';
import content from '@/data/calculator-content.json';

describe('literal examples in guidance', () => {
  it.each([
    ['base64-encode-decode', ['H', 'Hi', 'Hi!', 'SA==', 'SGk=', 'SGkh']],
    ['url-encode-decode', ['a+b c', 'a%2Bb%20c', 'fish & chips', 'fish%20%26%20chips', '100%', '100%25']],
    ['scientific-calculator', ['sin(30)', 'sin(pi/6)', 'log(1000)', 'sqrt(81)+2^4']],
    ['basic-calculator', ['3*12+2*7', '(3*12+2*7)*0.9+5']],
    ['roman-numeral-converter', ['XIV', 'CMXLIV', 'MMXXVI']],
    ['hex-calculator', ['2A', '3F', '2×16 + 10']],
    ['love-calculator', ['Alex', 'sam', ' ALEX ', ' Sam ', 'alex|sam']],
    ['log-calculator', ['2⁶ = 64', '10⁻³ = 0.001']],
  ] as const)('preserves %s examples in the rendered guidance', (slug, literals) => {
    const entry = (content as Record<string, {sections: GuidanceSection[]}>)[slug];
    const table = entry.sections.find(section => section.table)!.table!;
    const html = renderToStaticMarkup(<CalculatorGuidance slug={slug}/>);
    for (const literal of literals) expect(html).toContain(renderToStaticMarkup(<bdi dir="ltr">{literal}</bdi>));
    expect(html).toContain(renderToStaticMarkup(<caption>{table.caption}</caption>));
  });

});
