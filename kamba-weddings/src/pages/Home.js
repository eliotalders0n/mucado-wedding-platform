import { Box } from "@chakra-ui/react";
import HeroSection from "../components/home/sections/HeroSection";
import FeaturesSection from "../components/home/sections/FeaturesSection";
import PricingSection from "../components/home/sections/PricingSection";
import GuestPortalSection from "../components/home/sections/GuestPortalSection";
import TestimonialsSection from "../components/home/sections/TestimonialsSection";
import FinalCTASection from "../components/home/sections/FinalCTASection";

export default function Home() {
  return (
    <Box>
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <GuestPortalSection />
      <TestimonialsSection />
      <FinalCTASection />
    </Box>
  );
}
