
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Our Services" subtitle="Capabilities" />
        
        <div className="space-y-32 mt-20">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-video rounded-3xl overflow-hidden group">
                  <img 
                    src={`https://picsum.photos/seed/service-${service.id}/1200/800`} 
                    alt={service.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-indigo-600/10 mix-blend-overlay" />
                </div>
              </div>
              
              <div className="w-full md:w-1/2">
                <span className="text-indigo-500 font-bold uppercase text-xs tracking-widest mb-4 block">
                  Service 0{idx + 1}
                </span>
                <h3 className="text-3xl md:text-4xl font-syncopate font-bold text-white mb-6 uppercase">
                  {service.title}
                </h3>
                <div className="bg-indigo-600/20 rounded-lg px-4 py-3 mb-6 border border-indigo-500/30 inline-block">
                  <p className="text-indigo-400 font-bold text-lg">{service.price}</p>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 mb-8">
                  <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Perfect for:</h4>
                  <div className="flex items-center gap-3 text-indigo-400 font-medium">
                    <CheckCircle2 size={20} />
                    {service.target}
                  </div>
                </div>
                <Link to="/booking" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-indigo-600 hover:text-white transition-all">
                  Request a Quote <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <section className="mt-40 bg-[#080808] rounded-[3rem] p-12 md:p-20 text-center border border-white/5">
          <SectionHeading title="Our Process" subtitle="Workflow" centered />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mt-16">
            {[
              { step: '01', title: 'Consultation', desc: 'We discuss your project vision and sonic goals.' },
              { step: '02', title: 'Production', desc: 'The creative heavy lifting happens in our studio.' },
              { step: '03', title: 'Refinement', desc: 'We iterate based on your feedback until it\'s perfect.' },
              { step: '04', title: 'Delivery', desc: 'Final high-res masters ready for all platforms.' }
            ].map((p, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-syncopate font-bold text-white/5 mb-4">{p.step}</div>
                <h4 className="text-xl font-bold text-white mb-3">{p.title}</h4>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
