import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {SpinWheelsPage} from '@/components/spin-wheels/library-page';

describe('spin-wheel guidance linked sentences', () => {
  it('preserves the English sentences and destinations', () => {
    const html = renderToStaticMarkup(<SpinWheelsPage/>);
    expect(html).toContain('<a href="/calculators">calculator library</a> instead.</p>');
    expect(html).toContain('<li><a href="/spin-wheels/what-to-eat-wheel">What to Eat Wheel</a> helps choose from meals, cuisines, or your own restaurant shortlist.</li>');
    expect(html).not.toContain('{wheelLink}');
    expect(html).not.toContain('{calculatorLink}');
  });
});
