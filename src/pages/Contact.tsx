import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Mail, Send } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-8 py-12"
    >
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        <div className="lg:col-span-7">
          <h1 className="text-6xl md:text-8xl font-black text-primary leading-tight tracking-tighter mb-8 italic">
            Balancing Pixels & Prose
          </h1>
          <div className="aspect-[4/5] w-full bg-surface-container overflow-hidden rounded-xl">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Y2S4QwGRjMZbNdbL-6Jl94LxPwfFShkevy9XtU_W8cYW6s9T9vP5YFdbcqpZo32oMsKasTd2y4xLiEZJm5J0RpeguKHq7w2QYalvoskhqrNudozAci0vqdLxibc_H-EBJP2B7LX9YO7hQomB3tVwZPf1ZdEpDcmc1jSnyWCPFYLw7A4ZoFabNjwi5GD9AC0OPPmbx7UrwUYsDPKLZj6Y0L-c8ObJzDbi9oWsqLhhQDUB7MWEpseXseIO0K222_sNlx3W_AKBTxM" 
              alt="Workspace" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="lg:col-span-5 lg:pt-32">
          <div className="space-y-8 text-lg text-on-surface-variant leading-relaxed">
            <p>
              In the digital arboretum, we believe that software should breathe. It shouldn't just be functional; it should be felt—like the texture of heavy-stock paper or the cool dampness of a moss-covered stone.
            </p>
            <p className="font-bold text-primary">
              Our philosophy is rooted in the "Tactile Algorithm." 
            </p>
            <p>
              We treat every line of code as a seed. We nurture it until it grows into an interface that respects human rhythm, values intentional asymmetry, and honors the editorial authority of the serif.
            </p>
            <div className="pt-8 flex gap-4">
              <span className="px-4 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-medium text-sm">Design Philosophy</span>
              <span className="px-4 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-medium text-sm">Editorial UX</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-24">
        <div className="bg-primary-container p-8 md:p-16 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-on-primary-container mb-6 italic">Plant a Seed.</h2>
            <p className="text-on-primary-container/80 text-xl mb-8 leading-relaxed">
              Whether you're looking for a digital intervention or an editorial exploration, our doors are always open.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-on-primary-container">
                <MapPin size={20} />
                <span>The Digital Arboretum, 5th Floor, Cascadia</span>
              </div>
              <div className="flex items-center gap-4 text-on-primary-container">
                <Mail size={20} />
                <span>hello@verdantnarrative.digital</span>
              </div>
            </div>
          </div>
          <div className="bg-surface p-8 rounded-xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-primary text-sm font-bold mb-2">Name</label>
                <input className="w-full bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary/20 p-4 font-serif" placeholder="Arthur Morgan" type="text" />
              </div>
              <div>
                <label className="block text-primary text-sm font-bold mb-2">Email</label>
                <input className="w-full bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary/20 p-4 font-serif" placeholder="arthur@outlaws.io" type="email" />
              </div>
              <div>
                <label className="block text-primary text-sm font-bold mb-2">Inquiry</label>
                <textarea className="w-full bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary/20 p-4 font-serif" placeholder="How shall we grow together?" rows={4}></textarea>
              </div>
              <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-full hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'The Curated Eye', desc: 'Focusing on the intersections of light, shadow, and digital grain. Every pixel is placed with editorial precision.', border: 'border-primary' },
          { title: 'Algorithmic Warmth', desc: 'We reject the sterile. Our code is inspired by organic growth patterns and the chaotic beauty of the natural world.', border: 'border-secondary' },
          { title: 'Timeless Prose', desc: 'Interfaces may fade, but narrative is eternal. We build screens that tell stories worth remembering.', border: 'border-tertiary' },
        ].map((card) => (
          <div key={card.title} className={cn("bg-surface-container-low p-8 rounded-xl border-l-4", card.border)}>
            <h3 className="text-2xl font-bold text-primary mb-4 italic">{card.title}</h3>
            <p className="text-on-surface-variant">{card.desc}</p>
          </div>
        ))}
      </section>
    </motion.div>
  );
}
