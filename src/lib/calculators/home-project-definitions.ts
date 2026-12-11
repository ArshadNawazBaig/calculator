import descriptions from '@/data/tool-descriptions.json';
import {mode, n, s, type Definition, type Field} from './types';

const feet = (key: string, label: string, value: number) => n(key, label, value, 'ft', 0.01, 100000);
const price = (key: string, label: string, value: number) => n(key, label, value, '$', 0, 1e9);
const waste = () => n('waste', 'Extra material', 10, '%', 0, 100);
const runs: Field = {
  key: 'runs', label: 'Fence runs and gates', type: 'rows', csv: true,
  hint: 'Enter each straight run up to a corner or gate. Give each gate its own row for the opening width.',
  rowColumns: [
    {key: 'kind', label: 'Section', type: 'select', default: 'run', options: [{label: 'Fence run', value: 'run'}, {label: 'Gate', value: 'gate'}]},
    {key: 'length', label: 'Length (ft)', type: 'number', default: '16'},
  ],
  default: JSON.stringify([{kind: 'run', length: 34}, {kind: 'gate', length: 4}, {kind: 'run', length: 24}]),
};
const boards: Field = {
  key: 'boards', label: 'Lumber list', type: 'rows', csv: true,
  hint: 'Enter thickness and width in inches, length in feet and one row per size.',
  rowColumns: [
    {key: 'thickness', label: 'Thickness (in)', type: 'number', default: '1'},
    {key: 'width', label: 'Width (in)', type: 'number', default: '6'},
    {key: 'length', label: 'Length (ft)', type: 'number', default: '8'},
    {key: 'pieces', label: 'Pieces', type: 'number', default: '1'},
  ],
  default: JSON.stringify([{thickness: 1, width: 6, length: 8, pieces: 6}, {thickness: 1.5, width: 8, length: 10, pieces: 2}]),
};

export const homeProjectDefinitions: Definition[] = [
  {
    slug: 'paint-calculator',
    description: descriptions['paint-calculator'],
    modes: [mode('room', 'Room paint estimate', 'paint', [
      feet('length', 'Room length', 16), feet('width', 'Room width', 12), feet('height', 'Wall height', 9),
      n('openings', 'Total door and window area', 45, 'ft²', 0, 1e10),
      s('ceiling', 'Surfaces to paint', [['no', 'Walls only'], ['yes', 'Walls and ceiling']]),
      n('coats', 'Number of coats', 2, undefined, 1, 20),
      n('coverage', 'Coverage per gallon', 350, 'ft²', 0.01, 100000),
      waste(), price('price', 'Price per gallon', 42),
    ], 'Gallons = (wall area − openings + selected ceiling area) × coats × (1 + extra fraction) ÷ coverage.',
    'Multiply the perimeter by wall height for the four walls. Apply the coverage on your paint label to each coat, then round the total up to whole gallons.',
    ['Ceiling coverage assumes the same paint and coat count. Price primer, trim and other colors separately.'])],
    sources: [{title: 'Sherwin-Williams guide to estimating paint quantity', url: 'https://www.sherwin-williams.com/homeowners/interior-planning/how-much-paint-to-buy-video'}],
  },
  {
    slug: 'wallpaper-calculator',
    description: descriptions['wallpaper-calculator'],
    modes: [mode('rolls', 'Wallpaper strips and rolls', 'wallpaper', [
      feet('width', 'Wall width', 14), feet('height', 'Wall height', 8),
      n('rollWidth', 'Roll width', 20.5, 'in', 0.01, 10000),
      feet('rollLength', 'Roll length', 33),
      n('trim', 'Total top and bottom trim per strip', 4, 'in', 0, 1000),
      {...n('repeat', 'Vertical pattern repeat', 24, 'in', 0, 10000), hint: 'Use zero for a random match. A positive value models straight matches.'},
      n('spares', 'Extra full strips', 1, undefined, 0, 10000),
      price('price', 'Price per roll', 65),
    ], 'Strip count = wall width ÷ roll width, rounded up, plus spares. Rolls = strip count ÷ full strips per roll, rounded up.',
    'Allow the wall height plus trim for every strip. Round the spacing between strip starts up to a whole pattern repeat so adjacent strips line up. The final strip needs no trailing pattern allowance.',
    ['Use the dimensions and price for the same sellable roll. This layout assumes matching roll starts and excludes offset patterns.'])],
    sources: [
      {title: 'Wallcoverings Association guide to pattern matches', url: 'https://www.wallcoverings.org/page/PatternMatches'},
      {title: 'Wallcoverings Association standard installation guidance', url: 'https://www.wallcoverings.org/page/StandardInstallation'},
    ],
  },
  {
    slug: 'fence-calculator',
    description: descriptions['fence-calculator'],
    modes: [mode('panels', 'Fence panels and posts', 'fence', [
      s('layout', 'Fence layout', [['open', 'Open path'], ['closed', 'Closed loop']]),
      feet('panelWidth', 'Installed panel span', 8), runs,
      price('panelCost', 'Price per panel', 60), price('postCost', 'Price per post', 22),
      price('gateCost', 'Price per gate', 125),
    ], 'Panels = sum of each run length divided by panel span and rounded up per run. Posts = panels + gates + one for an open path.',
    'Each panel or gate spans two posts. Adjacent spans share a post. The start and end of a closed loop share one too.',
    ['Use installed distances between post centers. The estimate assumes one continuous path, one span per gate and no reuse of panel offcuts. Check the panel and gate hardware specifications.'])],
    sources: [{title: 'Fence panel and post layout guide from Lowe’s', url: 'https://pdf.lowes.com/productdocuments/89dcd302-00ce-4578-ba9d-5bffaefc4b87/15274086.pdf'}],
  },
  {
    slug: 'board-foot-calculator',
    description: descriptions['board-foot-calculator'],
    modes: [mode('lumber', 'Lumber order', 'board-foot', [
      boards, waste(), price('price', 'Price per board foot', 6.5),
    ], 'Board feet = thickness (in) × width (in) × length (ft) × pieces ÷ 12.',
    'One board foot is 144 cubic inches. Add all sizes before applying the extra percentage and the price per board foot.',
    ['Check whether your supplier bills by rough, nominal or finished dimensions. The order volume includes extra stock and can contain a fraction of a board foot.'])],
    sources: [{title: 'University of California Agriculture and Natural Resources guide to board feet', url: 'https://ucanr.edu/sites/default/files/2022-02/362972.pdf#page=53'}],
  },
  {
    slug: 'pool-volume-calculator',
    description: descriptions['pool-volume-calculator'],
    modes: [mode('capacity', 'Pool capacity and filling', 'pool-volume', [
      s('shape', 'Pool shape', [['rectangle', 'Rectangular'], ['round', 'Round'], ['oval', 'Oval (ellipse)']]),
      feet('length', 'Pool length', 32), feet('width', 'Pool width', 16), feet('diameter', 'Pool diameter', 18),
      n('shallow', 'Shallow end depth', 3, 'ft', 0, 1000),
      feet('deep', 'Deep end depth', 7),
      n('flow', 'Water flow', 10, 'gal/min', 0.01, 1e6),
      price('price', 'Water price per 1,000 US gallons', 5),
    ], 'Cubic feet = surface area × (shallow depth + deep depth) ÷ 2. US gallons = cubic feet × 1,728 ÷ 231.',
    'Use inside measurements at the waterline. Rectangular area is length times width. For an ellipse, multiply that area by π/4. A circle uses the diameter for both dimensions.',
    ['Equal depths model a flat bottom. Unequal depths assume a uniform slope. Steps, benches and irregular contours can change the actual capacity.'])],
    sources: [
      {title: 'Kentucky pool and spa manual on pool capacity', url: 'https://www.chfs.ky.gov/agencies/dph/dphps/emb/PublishingImages/Pages/sanitarians/SectionEPoolandSpaManual.pdf#page=34'},
      {title: 'NIST Handbook 44 tables of measurement units', url: 'https://www.nist.gov/system/files/documents/2024/01/14/NIST%20HB%2044%202024%20Appendix%20C%20General%20Tables%20of%20Units%20of%20Measurement.pdf#page=27'},
    ],
  },
];
