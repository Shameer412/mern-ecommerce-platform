import React from 'react';
import { categoryTabs } from './data';

const CategoryTabs = ({ activeTab, setActiveTab }) => {
  return (
    <section className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-4">
          {categoryTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-full whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-black text-white'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryTabs;
