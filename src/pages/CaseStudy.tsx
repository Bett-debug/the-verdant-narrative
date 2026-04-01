import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Bolt, Cpu, Share2 } from 'lucide-react';

export default function CaseStudy() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-20"
    >
      <header className="px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[716px] rounded-xl overflow-hidden mb-12">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE6A3c27NP5DWEduNC4qsdTCBlhfBTOCLExge975ebwLuGoYRv-5HAVktZoynpVw9xTvfApczPz9ATHdaTXvmP6hlnxzOJJD8YeYtH-4FlYTj_JvnlBGHzbbG6Z93MFIEzYMQ1OcmfzFzJc5JkgAzYkxfoLR-82w1AGiMxXOUX5c5K-t4XODQTCYw8JFcaOd8xrpRsRP0ixNs7BOHhZyc_ldybK7DQkEairNj6V1m0Z2mgZ7ab-1woc0q-goff-Wz_vNo0AZJ4IEA" 
              alt="Lumina Shader" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-12">
              <span className="inline-block px-4 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-full text-sm font-medium mb-4 w-fit">Project Case Study</span>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-6">Lumina Shader Engine</h1>
              <p className="text-xl text-primary-fixed-dim max-w-2xl font-light italic">Algorithmic precision meets organic visual fluidity. A study in real-time light synthesis.</p>
            </div>
          </div>
        </div>
      </header>

      <section className="px-8 mb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <h2 className="text-4xl font-bold text-primary mb-8 tracking-tighter">The Philosophy</h2>
            <p className="text-lg leading-relaxed text-on-surface mb-6">
              The Lumina Shader Engine was born from a desire to bridge the gap between sterile computational graphics and the tactile unpredictability of natural light. We treated code not as a set of instructions, but as a digital soil from which light could emerge.
            </p>
            <p className="text-lg leading-relaxed text-on-surface italic border-l-4 border-secondary pl-6">
              "If the algorithm is the seed, the visual output is the forest." 
            </p>
          </div>
          <div className="md:col-span-7 flex flex-col justify-center">
            <div className="bg-surface-container p-8 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <Terminal className="text-primary/20 scale-150" size={48} />
              </div>
              <div className="font-mono text-sm text-on-surface-variant space-y-2">
                <p className="text-secondary font-bold">// Lumina Core Initialization</p>
                <p>void main() {'{'}</p>
                <p className="pl-4">vec2 uv = gl_FragCoord.xy / iResolution.xy;</p>
                <p className="pl-4">vec3 color = texture2D(u_DigitalArboretum, uv).rgb;</p>
                <p className="pl-4">float luminescence = dot(color, vec3(0.299, 0.587, 0.114));</p>
                <p className="pl-4 text-primary">color *= mix(vec3(0.08, 0.20, 0.15), vec3(1.0), luminescence);</p>
                <p className="pl-4">gl_FragColor = vec4(color, 1.0);</p>
                <p>{'}'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 mb-24">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-primary mb-12">Performance Architecture</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 bg-primary text-white p-10 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <Bolt size={40} className="fill-current" />
                <span className="text-primary-fixed-dim text-sm uppercase tracking-widest">Compute Speed</span>
              </div>
              <div>
                <div className="text-7xl font-black mb-2">0.4ms</div>
                <p className="text-on-primary-container">Frame latency reduction achieved through sparse matrix factorization.</p>
              </div>
            </div>
            <div className="bg-surface-container-high p-8 rounded-xl">
              <Cpu className="text-secondary mb-4" size={32} />
              <div className="text-4xl font-bold text-primary mb-2">32%</div>
              <p className="text-sm text-on-surface-variant">Efficiency gain in GPU memory allocation during peak botanical rendering.</p>
            </div>
            <div className="bg-secondary-container p-8 rounded-xl">
              <Share2 className="text-tertiary mb-4" size={32} />
              <div className="text-4xl font-bold text-tertiary mb-2">124</div>
              <p className="text-sm text-on-secondary-fixed-variant">Unique light-scattering modules integrated into the core library.</p>
            </div>
            <div className="md:col-span-3 h-80 rounded-xl overflow-hidden relative group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLXcZx1xrqLw7Kciho_rJp50ApYxNMCDgR022dNqYslw8mBtw8lLTmF6YlK2lvJpv6esXf-WvDsanElWBY14cfYVbM_rgA85uN_donunsfuNCRVntlrl0od-1a-TXsQyo8EjoF4ye_5MprHghFIDKfvtVJAB1avy1yDbDFuMqSunDdzqQeTL9AOmd6r0m3_PsOvnrxdq2i7isnKFIdmpfYdPtMPsd1qVsTCoQ6nqM0Zeb24nuETwUuTUvGJ9zDdG0VjW8Giok9vXs" 
                alt="Hardware" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors"></div>
            </div>
            <div className="bg-tertiary-container text-on-tertiary-container p-8 rounded-xl flex flex-col justify-center text-center">
              <h4 className="font-bold text-xl mb-4 italic">Next Phase</h4>
              <p className="text-sm">Integrating neural-net foliage patterns by Q4 2024.</p>
              <button className="mt-6 bg-primary text-white py-2 px-6 rounded-full text-sm hover:bg-primary-container transition-colors">Inquire</button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 mb-24">
        <div className="max-w-7xl mx-auto bg-surface-container-low p-12 rounded-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">Technical Taxonomy</h3>
              <p className="text-on-surface-variant">The core modules that define the Lumina ecosystem.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {['Volumetric Fog', 'Ray Marching', 'Global Illumination', 'PBR Materials', 'Subsurface Scattering'].map((tag) => (
                <span key={tag} className="px-6 py-2 bg-secondary-fixed text-on-secondary-fixed-variant rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
