import React, { useState } from 'react';
import { CAFE_CONFIG, getWhatsAppDirectUrl } from '../config/cafeConfig';
import { MapPin, Phone, Clock, Wifi, Smartphone, Send, CheckCircle2, Navigation } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitted(true);
    const text = encodeURIComponent(`👋 *ENQUIRY - BREW HAVEN CAFÉ*\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`);
    
    setTimeout(() => {
      window.open(getWhatsAppDirectUrl(text), '_blank');
      setSubmitted(false);
      setName('');
      setPhone('');
      setMessage('');
    }, 800);
  };

  return (
    <section id="contact" className="py-12 bg-[#0F0E0C] text-[#E5E5E5] border-b border-[#2A2824]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#C5A059]">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif italic text-[#C5A059]">
            Visit Us or Contact
          </h2>
          <p className="text-xs sm:text-sm text-[#8E8A82]">
            We are located in Bandra West, Mumbai. Drop in for a hot brew or reach out on WhatsApp!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-[#161512] p-4 border border-[#2A2824] flex items-start gap-3">
              <div className="w-10 h-10 bg-[#C5A059] text-black flex items-center justify-center shrink-0 font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#C5A059]">Café Address</h3>
                <p className="text-xs text-[#8E8A82] font-light mt-0.5">{CAFE_CONFIG.address}</p>
                <a 
                  href={CAFE_CONFIG.socialLinks.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-[#C5A059] font-semibold flex items-center gap-1 mt-1 hover:underline"
                >
                  <Navigation className="w-3 h-3" /> Get Directions on Google Maps
                </a>
              </div>
            </div>

            <div className="bg-[#161512] p-4 border border-[#2A2824] flex items-start gap-3">
              <div className="w-10 h-10 bg-[#25D366] text-black flex items-center justify-center shrink-0 font-bold">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#C5A059]">WhatsApp & Phone Numbers</h3>
                <p className="text-xs text-[#E5E5E5] font-mono mt-0.5">
                  WhatsApp Ordering: <strong className="text-[#25D366]">{CAFE_CONFIG.whatsAppNumber}</strong>
                </p>
                <p className="text-xs text-[#E5E5E5] font-mono">
                  UPI Payments Number: <strong className="text-[#C5A059]">{CAFE_CONFIG.paymentUpiPhone}</strong>
                </p>
              </div>
            </div>

            <div className="bg-[#161512] p-4 border border-[#2A2824] flex items-start gap-3">
              <div className="w-10 h-10 bg-[#C5A059] text-black flex items-center justify-center shrink-0 font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#C5A059]">Opening Hours</h3>
                <p className="text-xs text-[#8E8A82] mt-0.5">{CAFE_CONFIG.hours}</p>
                <p className="text-[11px] text-[#25D366] font-semibold mt-0.5">Dine-in • Takeaway • Home Delivery</p>
              </div>
            </div>

            <div className="bg-[#161512] p-4 border border-[#2A2824] flex items-start gap-3">
              <div className="w-10 h-10 bg-[#C5A059] text-black flex items-center justify-center shrink-0 font-bold">
                <Wifi className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#C5A059]">Free Customer Wi-Fi</h3>
                <p className="text-xs text-[#E5E5E5] font-mono mt-0.5">SSID: {CAFE_CONFIG.wifiName}</p>
                <p className="text-xs text-[#E5E5E5] font-mono">Password: {CAFE_CONFIG.wifiPassword}</p>
              </div>
            </div>

          </div>

          {/* Contact / Message Form */}
          <div className="lg:col-span-7 bg-[#161512] p-6 border border-[#2A2824] space-y-4">
            <h3 className="text-base font-bold font-serif italic text-[#C5A059] border-b border-[#2A2824] pb-2">
              Send us a Message or Feedback
            </h3>

            {submitted && (
              <div className="bg-[#25D366]/10 text-[#25D366] p-3 border border-[#25D366]/30 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
                <span>Redirecting your query to WhatsApp...</span>
              </div>
            )}

            <form onSubmit={handleSendMessage} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#8E8A82] block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anish Patel"
                    className="w-full bg-[#12110E] border border-[#3A3732] px-3 py-2.5 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="text-[#8E8A82] block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full bg-[#12110E] border border-[#3A3732] px-3 py-2.5 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#8E8A82] block mb-1">Your Message / Query *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about party catering, special menu items, or general queries..."
                  className="w-full bg-[#12110E] border border-[#3A3732] px-3 py-2.5 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#25D366] text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
              >
                <Send className="w-4 h-4" /> Send Message via WhatsApp
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
