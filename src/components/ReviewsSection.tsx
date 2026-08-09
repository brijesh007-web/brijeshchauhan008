import React, { useState } from 'react';
import { REVIEWS } from '../data/menuData';
import { Star, MessageSquarePlus, CheckCircle, ThumbsUp } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [favoriteItem, setFavoriteItem] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newRev = {
      id: `r-${Date.now()}`,
      name: name.trim(),
      rating,
      date: 'Just now',
      comment: comment.trim(),
      favoriteItem: favoriteItem.trim() || 'Cappuccino',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    };

    setReviewsList([newRev, ...reviewsList]);
    setSubmitted(true);
    setName('');
    setComment('');
    setFavoriteItem('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="reviews" className="py-12 bg-[#12110E] border-b border-[#2A2824] text-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#C5A059]">
            Guest Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif italic text-[#C5A059]">
            What Our Coffee Lovers Say
          </h2>
          <div className="flex items-center justify-center gap-1 text-[#C5A059] pt-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#C5A059] text-[#C5A059]" />
            ))}
            <span className="text-sm font-bold text-[#E5E5E5] ml-2">4.9 out of 5 based on 500+ Google Reviews</span>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#161512] p-4 border border-[#2A2824] space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#C5A059]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059]" />
                    ))}
                  </div>
                  <span className="text-[10px] text-[#6B665E] font-mono">{rev.date}</span>
                </div>

                <p className="text-xs text-[#8E8A82] italic font-light leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#2A2824] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-8 h-8 object-cover border border-[#C5A059]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#E5E5E5]">{rev.name}</h4>
                    {rev.favoriteItem && (
                      <p className="text-[10px] text-[#C5A059]">Loves {rev.favoriteItem}</p>
                    )}
                  </div>
                </div>

                <span className="text-[10px] text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 border border-[#25D366]/30 font-medium">
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Add Review Form */}
        <div className="bg-[#161512] p-6 border border-[#2A2824] max-w-xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-[#C5A059] font-bold text-sm border-b border-[#2A2824] pb-2">
            <MessageSquarePlus className="w-4 h-4 text-[#C5A059]" />
            <span>Leave a Quick Review for Brew Haven Café</span>
          </div>

          {submitted && (
            <div className="bg-[#25D366]/10 text-[#25D366] p-3 border border-[#25D366]/30 text-xs flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#25D366]" />
              <span>Thank you! Your review has been submitted.</span>
            </div>
          )}

          <form onSubmit={handleAddReview} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[#8E8A82] block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-[#0F0E0C] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="text-[#8E8A82] block mb-1">Favorite Item</label>
                <input
                  type="text"
                  value={favoriteItem}
                  onChange={(e) => setFavoriteItem(e.target.value)}
                  placeholder="e.g. Caramel Frappe"
                  className="w-full bg-[#0F0E0C] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            <div>
              <label className="text-[#8E8A82] block mb-1">Rating</label>
              <div className="flex gap-2">
                {[5, 4, 3, 2, 1].map((num) => (
                  <button
                    type="button"
                    key={num}
                    onClick={() => setRating(num)}
                    className={`px-3 py-1.5 border text-xs font-bold ${
                      rating === num
                        ? 'bg-[#C5A059] text-black border-[#C5A059]'
                        : 'bg-[#0F0E0C] text-[#8E8A82] border-[#2A2824]'
                    }`}
                  >
                    {num} ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[#8E8A82] block mb-1">Your Experience / Feedback</label>
              <textarea
                required
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts on coffee quality, food taste or service..."
                className="w-full bg-[#0F0E0C] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#C5A059] hover:bg-[#D6B26A] text-black font-bold text-xs transition-colors"
            >
              Submit Review
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};
