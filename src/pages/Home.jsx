import HeroSlideshow from "../components/home/HeroSlideshow.jsx";
import ErrorBoundary from "../components/common/ErrorBoundary.jsx";
import {
  CompanyIntro,
  ClientLogos,
  WhyA2000,
  SolutionCallout,
  Customers,
} from "../components/home/HomeSections.jsx";

export default function Home() {
  return (
    <>
      <ErrorBoundary>
        <HeroSlideshow />
      </ErrorBoundary>
      <CompanyIntro />
      <ClientLogos />
      <WhyA2000 />
      <SolutionCallout />
      <Customers />
    </>
  );
}
