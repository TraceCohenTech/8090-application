import ScrollProgress from "@/components/ScrollProgress";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import MarketOpportunity from "@/components/MarketOpportunity";
import NarrativeExpansion from "@/components/NarrativeExpansion";
import MessagingGap from "@/components/MessagingGap";
import PlatformView from "@/components/PlatformView";
import HiddenDepth from "@/components/HiddenDepth";
import CurrentVsNext from "@/components/CurrentVsNext";
import SDLCEvolution from "@/components/SDLCEvolution";
import Playbook from "@/components/Playbook";
import Takeaway from "@/components/Takeaway";
import AboutTrace from "@/components/AboutTrace";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <MarketOpportunity />
        <NarrativeExpansion />
        <MessagingGap />
        <PlatformView />
        <HiddenDepth />
        <CurrentVsNext />
        <SDLCEvolution />
        <Playbook />
        <Takeaway />
        <AboutTrace />
      </main>
      <Footer />
    </>
  );
}
