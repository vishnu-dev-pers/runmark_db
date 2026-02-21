// import FinalInvitation from "./components/FinalInvitation";
// import HealthCompanion from "./components/HealthCompanion";
import BackgroundParticles from "./components/BackgroundParticles";
import BeyondSection from "./components/BeyondSection";
import FinalCTA from "./components/FinalCTA";
import Header from "./components/Header";
import HeroExperience from "./components/HeroExperience";
import HowItWorks from "./components/HowItWorks";
// import IdentityReveal from "./components/IdentityReveal";
// import MapReveal from "./components/MapReveal";
import MovementReveal from "./components/MovementReveal";
import PhilosophySection from "./components/PhilosophySection";
import ProductPreview from "./components/ProductPreview";
import RunmarkReveal from "./components/RunmarkReveal";
// import SmoothScroll from "./components/SmoothScroll";

function App() {
  return (
    <>
     {/* <SmoothScroll /> */}
         <Header />
     <BackgroundParticles />
     <HeroExperience />
       {/* <IdentityReveal /> */}
       <MovementReveal />
       <PhilosophySection />
        <RunmarkReveal />
          <ProductPreview />
        <HowItWorks />
        <BeyondSection />
        <FinalCTA />
       {/* <MapReveal /> */}
       {/* <HealthCompanion /> */}
       {/* <FinalInvitation /> */}
    </>
  );
}

export default App;
