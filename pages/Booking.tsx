
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const Booking: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Music Production',
    budget: '$1000 - $3000',
    deadline: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate WhatsApp message with form data
    const whatsappMessage = `*New Studio Inquiry* 🎵

*Client Details:*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

*Project Details:*
Project Type: ${formData.projectType}
Estimated Budget: ${formData.budget}
Target Deadline: ${formData.deadline || 'Not specified'}

*Message:*
${formData.message}

---
Please respond to: ${formData.email} | ${formData.phone}`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/256704158243?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Show success message
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-12 bg-white/5 border border-white/10 rounded-[3rem] max-w-xl"
        >
          <div className="w-20 h-20 bg-indigo-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <CheckCircle size={40} className="text-white" />
          </div>
          <h2 className="text-3xl font-syncopate font-bold text-white mb-4 uppercase">Message Received</h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Thank you, {formData.name}. We've received your inquiry and will get back to you within 24-48 hours with a custom quote.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-indigo-400 hover:text-white transition-all"
          >
            Send Another Message
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Start Your Project" subtitle="Booking" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-syncopate font-bold text-white mb-8 uppercase">Get in touch</h3>
            <p className="text-gray-400 text-lg mb-12 max-w-md">
              Whether you have a fully-fleshed idea or just a spark of inspiration, let's talk about how we can bring it to life.
            </p>

            <div className="space-y-8">
              {[
                { icon: Mail, label: 'Email Us', value: 'mafabialvindembe@gmail.com' },
                { icon: Phone, label: 'Call Us', value: '+256704158243' },
                { icon: MapPin, label: 'Studio Location', value: 'Hit boss records Makindye' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</h4>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl">
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <MessageSquare size={20} className="text-indigo-400" /> WhatsApp Direct
              </h4>
              <p className="text-gray-400 text-sm mb-6">Need a quick answer? Chat with our studio manager instantly.</p>
              <a href="https://wa.me/256704158243" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-indigo-600 text-white font-bold rounded-full text-xs uppercase tracking-widest hover:bg-indigo-700 transition-colors">
                Open WhatsApp
              </a>
            </div>
            
            <div className="mt-12 w-full h-64 rounded-3xl overflow-hidden grayscale opacity-50 border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.25927376742!2d-0.07823548422915!3d51.5268453796377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761cb789882209%3A0xe5a3c6396860d80!2sShoreditch%2C%20London!5e0!3m2!1sen!2suk!4v1655123456789!5m2!1sen!2suk" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" 
              />
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 md:p-12 bg-white/5 border border-white/10 rounded-[2.5rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Send size={120} />
            </div>
            
            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Phone Number</label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="+256 700000000"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Project Type</label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none"
                  >
                    <option className="bg-[#111]">Music Production</option>
                    <option className="bg-[#111]">Mixing & Mastering</option>
                    <option className="bg-[#111]">Vocal Recording</option>
                    <option className="bg-[#111]">Sound Design</option>
                    <option className="bg-[#111]">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Estimated Budget</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none"
                  >
                    <option className="bg-[#111]">Under $500</option>
                    <option className="bg-[#111]">$500 - $1000</option>
                    <option className="bg-[#111]">$1000 - $3000</option>
                    <option className="bg-[#111]">$3000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Target Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors invert"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Project Message</label>
                <textarea
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                  placeholder="Tell us about your sound, your vision, and what you need from us..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full group flex items-center justify-center gap-3 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-xl hover:shadow-indigo-600/20 active:scale-95"
              >
                Send Inquiry on WhatsApp <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <p className="text-center text-[10px] text-gray-500 uppercase font-bold tracking-widest pt-4">
                We respect your privacy. No spam, only sound.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
