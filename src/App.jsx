// App.jsx — application root
// Renders the full landing page in section order:
//   1. HeroSection  — full-viewport hero
//   2. FeaturesSection — four 3D glassmorphic feature cards
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";

export default function App() {
  return (
    // A plain wrapper div — sections stack vertically by default.
    <div>
      <HeroSection />
      <FeaturesSection />
    </div>
  );
}
