const guidance: Record<string, {heading: string; text: string; source: string; url: string}> = {
  CA: {
    heading: 'Buying a home in California',
    text: 'A typical purchase triggers reassessment at current market value. A seller who owned the home for many years may have had a much lower assessment. Ask the county assessor for the new taxable value before using the seller’s bill in your budget.',
    source: 'California State Board of Equalization on changes in ownership',
    url: 'https://www.boe.ca.gov/proptaxes/faqs/changeinownership.htm',
  },
  FL: {
    heading: 'Estimating a Florida tax bill after a purchase',
    text: 'A change of ownership can reset an assessment that was limited by Save Our Homes. Check the county property appraiser’s estimate for a new owner and the homestead exemptions you qualify for. Use that annual estimate when comparing homes.',
    source: 'Florida Department of Revenue guide for new homeowners',
    url: 'https://floridarevenue.com/property/Documents/pt107.pdf',
  },
  TX: {
    heading: 'Finding the tax rate for a Texas address',
    text: 'Texas property taxes are local. Your appraisal district provides property values and exemption information. The county, school district and other taxing units can each contribute to the bill. If the units use different taxable values, enter the combined annual bill.',
    source: 'Texas Comptroller directory of county appraisal and tax offices',
    url: 'https://comptroller.texas.gov/taxes/property-tax/county-directory/',
  },
  GA: {
    heading: 'Using assessed value and mills in Georgia',
    text: 'Georgia generally assesses real property at 40% of fair market value. For a $300,000 home that gives a $120,000 assessment before exemptions. At an illustrative 25 mills, the amount before exemptions would be $3,000 a year. Enter the applicable taxable value and your local millage for a parcel estimate.',
    source: 'Georgia Department of Revenue property tax valuation',
    url: 'https://dor.georgia.gov/property-tax-valuation',
  },
};

export function LocalTaxGuidance({code}: {code: string}) {
  const note = guidance[code];
  return note && <><h2>{note.heading}</h2><p>{note.text} <a href={note.url}>{note.source}</a>.</p></>;
}
