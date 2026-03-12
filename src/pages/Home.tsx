import React from 'react';
import { Hero } from '../components/home/Hero';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { Process } from '../components/home/Process';
import { Testimonials } from '../components/home/Testimonials';
import { CTA } from '../components/home/CTA';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
};
