import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Archives() {
  const items = [
    { category: 'Forest Monoliths', title: 'Deep Canopy Filtration', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY2-mftoB1K31Oh7xjoEVNwdpMe5BBIdeuYktWSPCbkhGI9K2AasCVUgoGQOzOu6d7G7sIS9BAAtMghPNhAsCsbBmaisOGcvC2B4JUBba83VIS8q5G5Chhec_ddzmhhegxKmkG_yY3ziJstQrdk8bdnwHXN6YrNBjj2HEBG39UPIWDrmtVQjrfiwTZ_w2JBIWZThcr2ARKqjBgIXQjY76xna9_Jq83lVWIvNQMQSsk3ebmACYwJSEZzcmhKGQSqQ0giM7s0fSL1KA' },
    { category: 'Natural Textures', title: 'Bark Anatomy V.1', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKnXhI8u6f0VrIbPA-LK9VQFKnFAmIa8Fan5U67YuIjsGHxPLvdAZLErmcmxbK8G1BF-7_a9fOBG2ZyTtw3LI_zf2JCeCUGYGabSDWAOkJteWrO5Vsi4MUoLknn16LATNlGJJbTzPdrw-1o88nPR1fkSwtu5iXXMWJjMk57zyhyPMA9gTP_EnST0USWqR6R9EMEJQoObn7NtcTtU006U5XcStnKqZgIi_msOPvpz2fQyZik2WfvbC7r_a0EV2J0yf8K5F1gh14yDY' },
    { category: 'Mineral Veins', title: 'The Crag at Dawn', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBM0ulTgv8S54T-rDcGQ-wvOLExe6pAooO_r1kQFS7ylFCMBWZDZP2sJLD1auFH_fkKGTalkuJQoMDFL_FYI5lSs68oNp0Cn7MM5cIrkyyDbjv2GpVH0XU4op0hallJhywf0dhdOYlc3zcaZ8PgMUiG0EIPoFRpukP8VrCCwHzCX1Gk01DkLNs1I7b4Pe_yY1s7vTHikxpAyH4dU3gAWPXMON-Bg5dM7GlP8dlf_tukq5-aswhHGVqChH_FsYIWAX1HQVSy7VkKDHs' },
    { category: 'Aquatic Rhythms', title: 'Brine Displacement', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACn6cuyWz7U1vNwZSaxKOCS1dE1q5639F8WV7AfKEgfLkZuQd68zctYkTNKu_0nTh2pRjAq_K-Z2zgLi3gIBFlP3ut0-KBqOGfgxna9EP_ZKeGyYYuMLm2Wui4owpfBPnzLKPhPi466vDE3V0THw9Ffd5v7lsRfNo1D_R4OTfrBbb31z1QG0PK71XOePkGqcEZiMayBuBMmos72zhvwx8ZZBF-VSDfZODxMaiHdZFmILmhW4kMzkuvCnBVO1HFUoL3Sm-dRgTrkW8' },
    { category: 'Forest Monoliths', title: 'Vapor Settlement', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAz3bnWrItCCKXayfv3e2NbxUNb0mEWISGJ0n_EWTz7dvUXtPb8wILpI_B6yGMpe3ZTynY_D92p8iGJRmRygcMswj40WKjNj7TPiApI0-xQZh9mn5Qi57EXsHh9gMm-6l8couGA9EHlw7AfDWdJ9zRXepLj4gPQrlxyNHWeEXmkaEJhR37k6jkkOjcZHs2chXczBEHxuuqJTEEUV_0aeIB8lkUK9q76Xbw9nLcBi73O1HaEhkouuBjnA_ab2Tb952o0-9vv7U-ax78' },
    { category: 'Mineral Veins', title: 'Erosion Studies', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeDyPmM6B43s663Swn9EnHJOxJonD7M_mc3sQbMExYiRIWBuPSEyQ7zBPTcgTsGC4K3P_OTTkok7KK7Q896OaByLlFP9MlghcrDXJnqbVFOmpP5BCrkyO0XTv0smU0baUegWGlmdABCX1Cs3WREDVdJsGkOG5Q1zyiety-pwZn6V4gV4gSJnVJLHmXLxq1w64PSVynPXFsoR_c-xDQsUB5yI0XqeU0IEWmzBgLN-ruYJcw155ZGHOrSAfKgkJsZkMY8q7QvkCdyOM' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 px-8 max-w-7xl mx-auto"
    >
      <header className="mb-16">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary mb-6 leading-none">
          Captured Instances
        </h1>
        <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl leading-relaxed italic">
          A visual exploration of the tactile world, where the organic meets the algorithmic in a silent dialogue of light and shadow.
        </p>
      </header>

      <div className="flex flex-wrap gap-3 mb-16">
        <button className="px-6 py-2 bg-primary text-on-primary rounded-full font-medium text-sm transition-all hover:opacity-90">
          All Objects
        </button>
        {['Natural Textures', 'Forest Monoliths', 'Aquatic Rhythms', 'Mineral Veins'].map((filter) => (
          <button key={filter} className="px-6 py-2 bg-secondary-fixed text-on-secondary-fixed-variant rounded-full font-medium text-sm transition-all hover:bg-secondary-fixed-dim">
            {filter}
          </button>
        ))}
      </div>

      <div className="masonry-grid">
        {items.map((item, i) => (
          <div key={i} className="masonry-item group relative overflow-hidden rounded-xl bg-surface-container-low transition-all">
            <img 
              src={item.img} 
              alt={item.title} 
              className="w-full grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <p className="text-xs font-bold tracking-widest text-secondary uppercase mb-2">{item.category}</p>
              <h3 className="text-xl font-bold text-primary italic">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-center">
        <button className="group flex flex-col items-center gap-4 text-primary">
          <span className="text-sm font-bold tracking-[0.2em] uppercase">Expand Collection</span>
          <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center transition-transform group-hover:translate-y-2">
            <ChevronDown className="text-on-primary-container" size={32} />
          </div>
        </button>
      </div>
    </motion.div>
  );
}
