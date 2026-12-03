import {PercentageDemo} from '@/components/home/percentage-demo';
import {SponsoredBanner} from '@/components/ui/ad-slot';
import {TimeCollection} from '@/components/time/time-collection';
import {HomeExplorer} from "@/components/home/home-explorer";
import {homeFeaturedTools} from '@/lib/home-featured';
import {BrowseCategories} from "@/components/home/browse-categories";
import {CalculationConfidence} from "@/components/home/calculation-confidence";
import {LearningGuides} from "@/components/home/learning-guides";
import {HomeFaq} from "@/components/home/home-faq";
import {HomeCta} from "@/components/home/home-cta";
import {WheelCollection} from "@/components/spin-wheels/wheel-collection";
import {PlanningPathways,FinanceToolkit,HealthToolkit,EverydayToolkit,HowItWorks,WorkspaceIntroduction} from "@/components/home/home-details";
import {site} from "@/lib/site";
import {pageMetadata} from "@/lib/metadata";
import {JsonLd} from "@/components/content/json-ld";
import {organizationData, websiteData} from "@/lib/structured-data";

export const metadata=pageMetadata("Free Finance, Health, Math & Everyday Calculators",site.description,"/");
export default function Home() {
  return <>
    <JsonLd data={websiteData()}/>
    <JsonLd data={{"@context":"https://schema.org",...organizationData()}}/>
    <HomeExplorer tools={homeFeaturedTools}/>
    <BrowseCategories/>
    <div className="container"><SponsoredBanner/></div>
    <WheelCollection homepage/>
    <TimeCollection homepage/>
    <PlanningPathways/>
    <FinanceToolkit/>
    <HealthToolkit/>
    <SponsoredBanner placement="in-body"/>
    <EverydayToolkit/>
    <HowItWorks/>
    <PercentageDemo/>
    <CalculationConfidence/>
    <SponsoredBanner placement="mid-content"/>
    <WorkspaceIntroduction/>
    <LearningGuides/>
    <HomeFaq/>
    <HomeCta/>
  </>;
}
