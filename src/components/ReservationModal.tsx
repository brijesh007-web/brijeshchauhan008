import React, { useState } from 'react';
import { TableReservation } from '../types';
import { CAFE_CONFIG, getWhatsAppDirectUrl } from '../config/cafeConfig';
import { X, Calendar, Clock, Users, MapPin, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('18:30');
  const [seatingArea, setSeatingArea] = useState<'Indoor AC' | 'Outdoor Garden' | 'Rooftop Lounge' | 'Cozy Corner'>('Indoor AC');
  const [specialRequest, setSpecialRequest] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    setSubmitted(true);

    // Format WhatsApp text for reservation
    const text = encodeURIComponent(`☕ *TABLE RESERVATION - BREW HAVEN CAFÉ* ☕
--------------------------------
👤 *Name:* ${name}
📞 *Phone:* ${phone}
👥 *Guests:* ${guests} People
📅 *Date:* ${date}
⏰ *Time:* ${time}
📍 *Seating Preference:* ${seatingArea}
${specialRequest ? `📝 *Special Request:* ${specialRequest}\n` : ''}--------------------------------
Please confirm my table reservation! Thank you!`);

    setTimeout(() => {
      window.open(getWhatsAppDirectUrl(text), '_blank');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#161512] border border-[#2A2824] text-[#E5E5E5] max-w-lg w-full p-5 sm:p-6 shadow-2xl relative space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A2824] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#C5A059] text-black flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif italic text-[#C5A059]">Table Reservation</h2>
              <p className="text-xs text-[#8E8A82]">{CAFE_CONFIG.name} • Reserve Your Spot</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-[#1A1815] text-[#8E8A82] hover:text-white border border-[#2A2824]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-16 h-16 bg-[#1A1815] text-[#25D366] border border-[#2A2824] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold font-serif italic text-[#C5A059]">Reservation Request Sent!</h3>
            <p className="text-xs text-[#8E8A82] max-w-xs mx-auto">
              We have forwarded your table reservation for <strong>{guests} guests</strong> on <strong>{date} at {time}</strong> to our WhatsApp team!
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-[#C5A059] text-black font-bold text-xs"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-[#C5A059] block mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full bg-[#12110E] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#C5A059] block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-[#12110E] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="font-semibold text-[#C5A059] block mb-1">Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-[#12110E] border border-[#3A3732] px-2 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C5A059]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((g) => (
                    <option key={g} value={g}>{g} {g === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-[#C5A059] block mb-1">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#12110E] border border-[#3A3732] px-2 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#C5A059] block mb-1">Time</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-[#12110E] border border-[#3A3732] px-2 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C5A059]"
                >
                  {['09:00', '10:30', '12:00', '13:30', '15:00', '17:00', '18:30', '20:00', '21:30'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="font-semibold text-[#C5A059] block mb-1">Seating Area Preference</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Indoor AC', 'Outdoor Garden', 'Rooftop Lounge', 'Cozy Corner'] as const).map((area) => (
                  <button
                    type="button"
                    key={area}
                    onClick={() => setSeatingArea(area)}
                    className={`p-2 border text-xs font-bold transition-all ${
                      seatingArea === area
                        ? 'bg-[#C5A059] text-black border-[#C5A059]'
                        : 'bg-[#12110E] text-[#8E8A82] border-[#2A2824] hover:bg-[#1A1815]'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-semibold text-[#C5A059] block mb-1">Special Occasion / Request</label>
              <input
                type="text"
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                placeholder="e.g. Birthday celebration, High chair needed"
                className="w-full bg-[#12110E] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#25D366] text-black font-extrabold text-xs flex items-center justify-center gap-2 mt-2 transition-opacity hover:opacity-90"
            >
              <Send className="w-4 h-4" /> Confirm Reservation on WhatsApp ({CAFE_CONFIG.whatsAppNumber})
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
