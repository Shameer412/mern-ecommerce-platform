import React, { useState } from 'react';
import { Star, ThumbsUp, Check } from 'lucide-react';

const sampleReviews = [
  { id: 1, name: 'Ahmed K.', rating: 5, date: '2 weeks ago', comment: 'Excellent quality! The fit is perfect and the material feels premium. Highly recommend.', helpful: 24, verified: true },
  { id: 2, name: 'Sara M.', rating: 4, date: '1 month ago', comment: 'Great product overall. Delivery was fast. Size runs slightly large, consider sizing down.', helpful: 18, verified: true },
  { id: 3, name: 'Ali H.', rating: 5, date: '1 month ago', comment: 'Best purchase I made this year. Worth every rupee!', helpful: 12, verified: false },
];

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'features', label: 'Features' },
    { id: 'reviews', label: `Reviews (${product.reviews})` },
    { id: 'shipping', label: 'Shipping' },
  ];

  return (
    <div className="mt-16">
      {/* Tab Headers */}
      <div className="border-b border-neutral-200">
        <div className="flex gap-8 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-1 font-semibold text-sm whitespace-nowrap transition-colors relative ${
                activeTab === tab.id
                  ? 'text-black'
                  : 'text-neutral-400 hover:text-neutral-600'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="py-8">
        {activeTab === 'description' && (
          <div className="prose max-w-none">
            <p className="text-neutral-600 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>
        )}

        {activeTab === 'features' && (
          <div>
            <ul className="space-y-3">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check size={18} className="text-black mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-600">{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-6 bg-neutral-50 rounded-xl">
              <h4 className="font-semibold mb-2">Care Instructions</h4>
              <p className="text-neutral-600">{product.care}</p>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            {/* Rating Summary */}
            <div className="flex items-center gap-8 mb-8 pb-8 border-b border-neutral-200">
              <div className="text-center">
                <p className="text-5xl font-bold text-black">{product.rating}</p>
                <div className="flex items-center gap-1 justify-center my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-black text-black" />
                  ))}
                </div>
                <p className="text-sm text-neutral-500">{product.reviews} reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-3">
                    <span className="text-sm w-3">{star}</span>
                    <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-black rounded-full"
                        style={{ width: star === 5 ? '70%' : star === 4 ? '20%' : '5%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-6">
              {sampleReviews.map((review) => (
                <div key={review.id} className="pb-6 border-b border-neutral-100 last:border-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center font-bold">
                        {review.name[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{review.name}</span>
                          {review.verified && (
                            <span className="flex items-center gap-1 text-xs text-green-600">
                              <Check size={12} /> Verified
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-neutral-400">{review.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < review.rating ? 'fill-black text-black' : 'text-neutral-200'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-neutral-600 mb-3">{review.comment}</p>
                  <button className="flex items-center gap-2 text-sm text-neutral-500 hover:text-black">
                    <ThumbsUp size={14} />
                    Helpful ({review.helpful})
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="space-y-6">
            <div className="p-6 bg-neutral-50 rounded-xl">
              <h4 className="font-semibold mb-2">Delivery</h4>
              <ul className="space-y-2 text-neutral-600">
                <li>• Standard Delivery (5-7 days): Free on orders over Rs. 5,000</li>
                <li>• Express Delivery (1-2 days): Rs. 500</li>
                <li>• Same-day Delivery (select cities): Rs. 800</li>
              </ul>
            </div>
            <div className="p-6 bg-neutral-50 rounded-xl">
              <h4 className="font-semibold mb-2">Returns & Exchanges</h4>
              <ul className="space-y-2 text-neutral-600">
                <li>• 30-day return policy</li>
                <li>• Free returns on all orders</li>
                <li>• Exchange for different size/color available</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;
