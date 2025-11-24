import React from 'react';
import Scene from './components/Scene';
import ChatBot from './components/ChatBot';
import LivePulse from './components/LivePulse';
import { Section } from './types';

function App() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const projects = [
    {
      title: "Sentinel Core",
      description: "A real-time threat detection engine utilizing machine learning to identify anomalous network behavior patterns.",
      tags: ["Python", "TensorFlow", "Cybersecurity"],
      link: "#"
    },
    {
      title: "HyperMesh CLI",
      description: "Rust-based distributed systems orchestrator designed for zero-latency microservice communication.",
      tags: ["Rust", "gRPC", "Systems"],
      link: "#"
    },
    {
      title: "Void Vault",
      description: "Decentralized, quantum-resistant encrypted storage solution for sensitive enterprise data.",
      tags: ["React", "Web3", "Cryptography"],
      link: "#"
    },
    {
      title: "Neural Atlas",
      description: "Interactive 3D visualization of complex neural network pathways using WebGL.",
      tags: ["Three.js", "WebGL", "Data Viz"],
      link: "#"
    }
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col text-zinc-100">
      <Scene />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex justify-between items-center px-8 py-6 bg-gradient-to-b from-zinc-950/80 to-transparent backdrop-blur-[2px]">
        <h1 className="text-xl font-serif italic font-bold tracking-tight text-white cursor-pointer" onClick={() => scrollTo('home')}>
          Exodiak.
        </h1>
        <div className="flex gap-8 text-sm font-medium text-zinc-400">
          <button onClick={() => scrollTo('home')} className="hover:text-white transition-colors">Home</button>
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">About</button>
          <button onClick={() => scrollTo('projects')} className="hover:text-white transition-colors">Projects</button>
          <button onClick={() => scrollTo('live')} className="hover:text-white transition-colors">Live</button>
          <button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors">Contact</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 z-10">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex flex-col justify-center items-start pt-20">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block px-4 py-1.5 border border-zinc-800 rounded-full bg-zinc-900/50 backdrop-blur-md">
               <span className="text-zinc-400 text-xs font-medium tracking-wide">Available for new projects</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif font-medium leading-tight text-white max-w-3xl">
              I’m Exodiak.
            </h2>
            
            <p className="text-lg md:text-xl text-zinc-300 font-light leading-relaxed max-w-2xl">
              A tech creator passionate about <span className="text-white font-medium">Cybersecurity</span>, <span className="text-white font-medium">Software Engineering</span>, and <span className="text-white font-medium">System Architecture</span>.
            </p>
            
            <div className="pt-4 flex gap-4">
               <button onClick={() => scrollTo('about')} className="px-8 py-3 bg-white text-zinc-950 rounded-full font-medium text-sm hover:bg-zinc-200 transition-colors shadow-lg shadow-white/5">
                 Discover More
               </button>
               <button onClick={() => scrollTo('contact')} className="px-8 py-3 border border-zinc-700 text-white rounded-full font-medium text-sm hover:bg-zinc-800 transition-colors">
                 Get in Touch
               </button>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="min-h-[80vh] flex items-center py-20">
          <div className="grid md:grid-cols-12 gap-12 items-start w-full">
            <div className="md:col-span-5 relative">
               <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                  <h3 className="text-zinc-400 text-xs uppercase tracking-widest mb-6 font-semibold">My Philosophy</h3>
                  <p className="text-2xl font-serif text-white leading-relaxed">
                    "Pushing technology beyond its limits."
                  </p>
                  <div className="mt-8 space-y-4 text-sm text-zinc-400">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span>Secure by Design</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      <span>Efficient Architecture</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                      <span>Creative Automation</span>
                    </div>
                  </div>
               </div>
            </div>
            
            <div className="md:col-span-7 space-y-8">
              <h3 className="text-3xl font-serif text-white">About Me</h3>
              <p className="text-zinc-300 leading-8 text-lg font-light">
                I thrive on building powerful digital tools, crafting clean and efficient systems, and pushing technology beyond its limits through automation, creative coding, and innovative solutions.
              </p>
              <p className="text-zinc-400 leading-7">
                With a deep focus on <span className="text-zinc-200">security</span> and <span className="text-zinc-200">scalability</span>, I create digital experiences that are not just functional, but resilient and forward-thinking. My work bridges the gap between complex backend logic and intuitive, human-centric interfaces.
              </p>
              
              <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-6">
                 {[
                   'Cybersecurity', 'System Arch', 'Automation', 
                   'React / TS', 'WebGL / 3D', 'AI Integration'
                 ].map((skill) => (
                   <div key={skill} className="bg-zinc-900/50 px-4 py-3 rounded-xl border border-zinc-800/50 text-zinc-300 text-sm text-center hover:border-zinc-700 transition-colors">
                     {skill}
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="min-h-[80vh] py-20">
          <div className="mb-12">
            <h3 className="text-3xl font-serif text-white mb-4">Selected Works</h3>
            <p className="text-zinc-400 max-w-xl">
              A collection of systems, tools, and experiments engineered for performance and security.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group h-full" style={{ perspective: '1000px' }}>
                <a 
                  href={project.link} 
                  className="block h-full transition-all duration-500 transform-gpu preserve-3d group-hover:[transform:rotateX(4deg)_translateY(-8px)]"
                >
                  <div className="h-full p-8 bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-800 relative overflow-hidden transition-all duration-500 shadow-xl group-hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.2)] group-hover:border-zinc-700">
                    
                    {/* Subtle gradient glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex justify-between items-start mb-6">
                        <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                          {project.title}
                        </h4>
                        <span className="p-2 rounded-full bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700 group-hover:text-white transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </span>
                      </div>
                      
                      <p className="text-zinc-400 mb-8 leading-relaxed flex-grow">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map(tag => (
                          <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-zinc-800/80 text-zinc-300 border border-zinc-700/50">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* LIVE SECTION */}
        <section id="live" className="min-h-[50vh] flex flex-col justify-center py-20">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 space-y-6">
               <h3 className="text-3xl font-serif text-white">Live Neural Link</h3>
               <p className="text-zinc-400 leading-relaxed">
                 Experience the future of interaction. Connect directly with my AI digital twin using the Gemini Multimodal Live API. Engage in a natural voice conversation about technology, security, or design.
               </p>
               <div className="flex items-center gap-2 text-zinc-500 text-xs">
                 <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                 <span>Requires Microphone Access</span>
               </div>
            </div>
            <div className="md:col-span-7">
               <LivePulse />
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="min-h-[50vh] flex flex-col justify-center items-center py-20 text-center">
           <h3 className="text-4xl font-serif text-white mb-6">Let's Build Something Unique</h3>
           <p className="text-zinc-400 max-w-xl mb-10">
             Whether you have a complex system to architect or a creative idea to bring to life, I'm ready to collaborate.
           </p>
           <a href="mailto:hello@exodiak.dev" className="text-xl text-white border-b border-zinc-700 pb-1 hover:border-white transition-colors">
             hello@exodiak.dev
           </a>
        </section>

      </main>

      <ChatBot />

      <footer className="w-full py-8 text-center z-20 border-t border-zinc-900/50">
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} Exodiak. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;