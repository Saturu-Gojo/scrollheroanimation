import React from 'react';

import HeroSection from './components/HeroSection';



function App() {

  return (

    <div className="bg-[#0d0d0f] w-full min-h-screen">

      {/* Navigation */}

      <div className="fixed w-full flex items-center justify-between px-8 py-5 z-50">

        <span className="text-white text-xl font-semibold tracking-widest uppercase">

          Itzfizz

        </span>

        <div className="flex gap-6 text-zinc-400 text-sm tracking-widest uppercase">

          <span>Work</span>

          <span>About</span>

          <span>Contact</span>

        </div>

      </div>



      {/* The Hero (Handles all fixed content) */}

      <HeroSection />



      {/* The Scroll Track */}

      <section className="h-[300vh] w-full pointer-events-none" />

    </div>

  );

}



export default App;