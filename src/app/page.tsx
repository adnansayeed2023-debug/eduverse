import Hero from "@/components/home/Hero";
import { Categories, FAQ, FeaturedCourses, Instructors, LearningWorlds, Newsletter, PlayZone, Pricing, Stats, Testimonials, TopicMarquee, WhyUs } from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TopicMarquee />
      <LearningWorlds />
      <FeaturedCourses />
      <Categories />
      <PlayZone />
      <WhyUs />
      <Stats />
      <Instructors />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Newsletter />
    </>
  );
}
