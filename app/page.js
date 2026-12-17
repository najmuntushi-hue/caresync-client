import Hero from "@/components/Hero";
import FeaturedDoctors from "@/components/FeaturedDoctors";
import Departments from "@/components/Departments";
import HowItWorks from "@/components/HowItWorks";
import Feedback from "@/components/Feedback";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDoctors />
      <Departments />
      <HowItWorks />
      <Feedback />
    </>
  );
}
