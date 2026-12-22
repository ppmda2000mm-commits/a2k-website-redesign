import usePageMetadata from "./hooks/usePageMetadata.js";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/about.css";
import "./styles/pages.css";
import MainLayout from "./layouts/MainLayout.jsx";
import { pages, notFoundPage } from "./data/routes.js";
import { locations } from "./data/countries.js";
import Country from "./components/country/CountryPage.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Mission from "./pages/Mission.jsx";
import CorporateCulture from "./pages/CorporateCulture.jsx";
import NameHistory from "./pages/NameHistory.jsx";
import ProductEvolution from "./pages/ProductEvolution.jsx";
import Leadership from "./pages/Leadership.jsx";
import WhatWeDo from "./pages/WhatWeDo.jsx";
import Presence from "./pages/Presence.jsx";
import Solutions from "./pages/Solutions.jsx";
import PartnershipBenefits from "./pages/PartnershipBenefits.jsx";
import PartnershipTypes from "./pages/PartnershipTypes.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";

const routeComponents = {
  "/": Home,
  "/about-us/": About,
  "/mission-vision/": Mission,
  "/corporate-culture/": CorporateCulture,
  "/history-of-the-a2000-name/": NameHistory,
  "/product-evolution/": ProductEvolution,
  "/leadership-team/": Leadership,
  "/what-does-a2000-do/": WhatWeDo,
  "/international-presence/": Presence,
  "/solutions/": Solutions,
  "/partnership-benefits/": PartnershipBenefits,
  "/partnership-types/": PartnershipTypes,
  "/contact-us/": Contact,
};

export default function App() {
  const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const path = normalizedPath === "/" ? "/" : `${normalizedPath}/`;
  const page = pages[path] || notFoundPage;
  usePageMetadata(path, page);
  const Page = routeComponents[path] || NotFound;
  return (
    <MainLayout>
      <ErrorBoundary key={path}>
        {locations[path] ? <Country data={locations[path]} /> : <Page />}
      </ErrorBoundary>
    </MainLayout>
  );
}
