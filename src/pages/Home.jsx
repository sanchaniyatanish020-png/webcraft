import { useState } from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import WhyChooseUs from '../sections/WhyChooseUs';
import Process from '../sections/Process';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';

export default function Home() {
  const [preselectedService, setPreselectedService] = useState('');

  return (
    <main>
      <Hero />
      <About />
      <Services onSelectService={setPreselectedService} />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <Contact preselectedService={preselectedService} />
    </main>
  );
}
