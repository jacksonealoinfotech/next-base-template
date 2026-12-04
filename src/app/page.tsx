import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';
import {
  AboutIntroSection,
  CtaSection,
  FaqSection,
  FeaturedProjectsSection,
  HeroSection,
  ServicesOverviewSection,
  StatsSection,
  TestimonialsSection,
  TrustedBrandsSection,
  WhyChooseUsSection,
  WorkProcessSection,
} from '@/components/sections';

export const metadata: Metadata = constructMetadata({
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBrandsSection />
      <AboutIntroSection />
      <ServicesOverviewSection />
      <WhyChooseUsSection />
      <StatsSection />
      <FeaturedProjectsSection />
      <WorkProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
