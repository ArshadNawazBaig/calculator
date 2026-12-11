import {publishedLoanExample} from '@/components/blog/public-data';
import {ToolPage, toolMetadata} from '@/components/content/tool-page';

const slug = 'loan-calculator';
export const metadata = toolMetadata(slug);

export default async function Page() {
  return <ToolPage slug={slug} loanExample={await publishedLoanExample()}/>;
}
