"use client";

import React from 'react';
import { Star, ThumbsUp, CheckCircle2 } from 'lucide-react';

interface Review {
  id: number;
  user: any;
  rating: number;
  comment: string;
  date?: string;
  verified?: boolean;
}

export default function ProductReviews({ reviews = [] }: { reviews?: Review[] }) {
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  const ratingCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: reviews.length > 0 
      ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100 
      : 0
  }));

  return (
    <div className="w-full py-16 md:py-24 border-t border-gray-100 font-avenir">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        
        {/* Rating Summary Area */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h2 className="text-[20px] md:text-[24px] font-black uppercase tracking-widest mb-8">Customer Reviews</h2>
          
          <div className="flex flex-col items-center lg:items-start mb-10">
            <div className="text-6xl font-black mb-2">{averageRating}</div>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  size={20} 
                  fill={s <= Math.round(Number(averageRating)) ? "black" : "none"} 
                  className={s <= Math.round(Number(averageRating)) ? "text-black" : "text-gray-200"} 
                />
              ))}
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Based on {reviews.length} reviews</p>
          </div>

          {/* Rating Bars */}
          <div className="w-full space-y-3 max-w-[300px]">
            {ratingCounts.map(({ star, percentage }) => (
              <div key={star} className="flex items-center gap-4 group cursor-default">
                <span className="text-[10px] font-bold w-4">{star}</span>
                <div className="flex-1 h-[6px] bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-black transition-all duration-1000 ease-out" 
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-[10px] font-bold text-gray-400 w-8">{Math.round(percentage)}%</span>
              </div>
            ))}
          </div>


        </div>

        {/* Individual Reviews List */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          {reviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
               <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 font-avenir">No reviews yet</p>
               <p className="text-xs text-gray-400 italic font-avenir">Be the first to share your experience with this product!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="pb-10 border-b border-gray-100 last:border-0 group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          size={14} 
                          fill={s <= review.rating ? "black" : "none"} 
                          className={s <= review.rating ? "text-black" : "text-gray-200"} 
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black uppercase tracking-tight">{review.user}</span>
                      {review.verified && (
                        <div className="flex items-center gap-1 text-[9px] font-bold text-[#00a86b] uppercase bg-[#e8f5e9] px-1.5 py-0.5 rounded-sm">
                          <CheckCircle2 size={10} /> Verified Buyer
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{review.date}</span>
                </div>
                
                <p className="text-sm text-gray-600 leading-relaxed mb-6 italic underline-offset-4 decoration-gray-100 decoration-2">
                  "{review.comment}"
                </p>

                <div className="flex items-center gap-6">
                   <button className="flex items-center gap-2 text-[10px] font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-widest">
                      <ThumbsUp size={12} /> Was this helpful?
                   </button>
                   <button className="text-[10px] font-bold text-gray-300 hover:text-black transition-colors uppercase tracking-widest">
                      Report
                   </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
