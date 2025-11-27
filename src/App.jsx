// import React from 'react';
import Navbar from './sections/Navbar';
// import Hero from './sections/Hero';
import NewHero from './components/NewHero';
import About from './sections/About';
import Projects from './sections/Projects';
// import Clients from './sections/Clients';
import Contact from './sections/Contacts';
import Footer from './sections/Footer';
// import WorkExperience from './sections/Experiance';

const App = () => {
  return (
    <main className="">
      <Navbar />
      <NewHero />
      <About />
      <Projects />
      {/* <Clients /> */}
      {/* <WorkExperience /> */}
      <Contact />
      <Footer />
    </main>
  );
};

export default App;
