
import { useOutletContext } from "react-router-dom";

import Hero from "../components/Hero";
import AboutPreview from "../components/AboutPreview";
import About from "../components/About";
import Focus from "../components/Focus";
import HFocus from "../components/HFocus"
import HBridgeEurope from "../components/HBridgeEurope";
import BridgeEurope from "../components/BridgeEurope";
import Opportunities from "../components/Opportunities";
import Insights from "../components/Insights";
import KhanateStandards from "../components/KhanateStandards";
import Principal from "../components/Principal";
import Private from "../components/Private";
import Legal from "../components/Leagal";
import HOpportunities from "../components/HOpportunities";
import HInsights from "../components/HInsights";
import HPrivate from "../components/HPrivate";

function Home() {
  const { introComplete } = useOutletContext();

  return (
    <>
      <Hero animate={introComplete} />
      <About />
      <HFocus />
      <HBridgeEurope />
      {/* <Opportunities /> */}
      <HOpportunities />
      {/* <Insights /> */}
      <HInsights />
      {/* <KhanateStandards /> */}
      {/* <Principal /> */}
      <HPrivate />
      {/* <Private /> */}
      <Legal />
    </>
  );
}

export default Home;
