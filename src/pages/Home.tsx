import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="px-8 py-16 md:py-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 space-y-8">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary leading-none">
            Visuals <br /> <span className="italic text-secondary">Defined</span> <br /> by Logic
          </h1>
          <p className="text-xl text-on-surface-variant max-w-md leading-relaxed">
            A synthesis of architectural photography and algorithmic precision. Documenting the intersection of the natural world and the digital forge.
          </p>
          <div className="flex gap-4">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-container transition-colors shadow-sm">
              View Portfolio
            </button>
            <button className="bg-surface-container-high text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-surface-container-highest transition-colors">
              The Logic
            </button>
          </div>
        </div>
        <div className="md:w-1/2 relative">
          <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative z-10 group">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_sgSSfjQDQti0bQqXSN9iDM0tV2Zf_y0ftCZjdH1ZHpeI69N6uvR54J0v5g2OvUhgPOm4HisWeriW8QkzkeMJwNLc45HV18_34pW6q2RcP6xRoqTJW_00sxKuwPREeF9DmnCKoO13aXhZ0IZSag7AbnPfVByn8InQof6HgD_Wcg_TaOHJ9iwhSAlcYK7WOo_Jnd411JCPddTAlhguQZJxkO_8BqHzpNN9dfwwYtrK4dBrFkJZL-g7WnUmqnxyjp7ZCHcEfznIYcQ" 
              alt="Hero" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-secondary-fixed/30 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 border-l-2 border-t-2 border-primary/20 -z-0"></div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-surface-container-low px-8 py-12 mb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Shutter', value: '1/4000s' },
            { label: 'Syntax', value: 'Rust / TS' },
            { label: 'Optics', value: '35mm f/1.4' },
            { label: 'Location', value: 'Berlin, DE' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <span className="text-sm font-bold text-secondary tracking-widest uppercase">{stat.label}</span>
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Artifacts */}
      <section className="px-8 pb-32 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-secondary font-bold tracking-widest uppercase text-sm">Recent Artifacts</span>
            <h2 className="text-4xl font-black text-primary mt-2">Lens & Logic</h2>
          </div>
          <a href="#" className="text-primary font-bold border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors">Explore All</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Image Card */}
          <div className="md:col-span-8 group cursor-pointer">
            <div className="bg-surface-container rounded-xl overflow-hidden h-full">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1969-5k9mnT3IMEeBUVPWYmscMKogu_DrZSjegN5VpzRZWFi7ww6NbNh9tmzNKDrEBviHhMDuRl4hX9GnyRBllD5b4otnYXy19bE-afgJr7P_ZIwVpiJ-Wq42i2vTC1arFHZs4MJUPdwmvftRxypbAON_l1bBedhZKSF8TWHQqTkyZDQ3l2kN72KmAqAXn2sf-oIp-ejbzSYgaRDDJchhnhrjVZ9SSM2DTGJ9KfseDYTPldKJrUyy5gM8SFAyzwTrolImHAVEHoA" 
                  alt="Artifact" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Visual</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-2">The Emerald Aperture</h3>
                <p className="text-on-surface-variant">Exploring the depth of field in dense pine forests using vintage optics and modern sensors.</p>
              </div>
            </div>
          </div>

          {/* Code Snippet Card */}
          <div className="md:col-span-4 group cursor-pointer">
            <div className="bg-primary text-on-primary rounded-xl p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex gap-2 mb-6">
                  <span className="w-3 h-3 rounded-full bg-red-400/40"></span>
                  <span className="w-3 h-3 rounded-full bg-secondary/40"></span>
                  <span className="w-3 h-3 rounded-full bg-primary-fixed-dim/40"></span>
                </div>
                <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">Logic</span>
                <pre className="font-mono text-xs opacity-80 leading-relaxed mt-4 bg-black/10 p-4 rounded-lg overflow-x-hidden">
                  <code className="text-primary-fixed-dim">fn</code> <code className="text-secondary-fixed">render_forest</code>(light: f32) {'{\n'}
                  {'  '}<code className="text-primary-fixed-dim">let</code> moss = light * <code className="text-secondary-fixed">0.82</code>;{'\n'}
                  {'  '}<code className="text-primary-fixed-dim">loop</code> {'{\n'}
                  {'    '}<code className="text-primary-fixed-dim">match</code> growth() {'{\n'}
                  {'      '}State::Deep =&gt; <code className="text-secondary-fixed">#163526</code>,{'\n'}
                  {'      '}_ =&gt; moss,{'\n'}
                  {'    '}{'}\n'}
                  {'  '}{'}\n'}
                  {'}'}
                </pre>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-2">Algorithmic Foliage</h3>
                <p className="text-primary-fixed-dim text-sm">Generating procedural textures based on botanical growth patterns in Rust.</p>
              </div>
            </div>
          </div>

          {/* Small Detail Cards */}
          {[
            { title: 'Chromatic Balance', desc: 'A study of color theory using the Verdant spectrum for digital interfaces.', border: 'border-secondary' },
            { title: 'The Grid System', desc: 'Implementing responsive asymmetrical layouts inspired by 1960s editorial design.', border: 'border-tertiary' },
            { title: 'Optic Precision', desc: 'How technical constraints in coding mirror the limitations of physical glass lenses.', border: 'border-primary' },
          ].map((card) => (
            <div key={card.title} className={cn("md:col-span-4 bg-surface-container-low rounded-xl p-8 border-l-4 group hover:bg-surface-container transition-colors cursor-pointer", card.border)}>
              <h3 className="text-lg font-bold text-primary mb-2">{card.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
