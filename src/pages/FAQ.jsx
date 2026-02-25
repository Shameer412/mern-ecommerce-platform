import React, { useState, useEffect } from 'react';
import FAQAccordion from '../components/faq/FAQAccordion';
import { Search } from 'lucide-react';

const faqData = [
  {
    category: "Orders",
    questions: [
      { q: "Where is my order?", a: "You can track your order status in real-time by logging into your account. Once shipped, you will receive a tracking number via email." },
      { q: "Can I cancel my order?", a: "Orders can be cancelled within 1 hour of placement. After that, we process them immediately for fast shipping. Please contact support." },
      { q: "Do you ship internationally?", a: "Yes, we ship to over 100 countries worldwide via DHL Express. Shipping times vary by location." }
    ]
  },
  {
    category: "Returns",
    questions: [
      { q: "What is your return policy?", a: "We accept returns within 30 days of delivery. Items must be unworn, with tags attached, and in original packaging." },
      { q: "How do I initiate a return?", a: "Visit our Returns Center, enter your order number, and follow the instructions to print a prepaid shipping label." },
      { q: "When will I get my refund?", a: "Refunds are processed within 5-7 business days after we receive and inspect your return." }
    ]
  },
  {
    category: "Products",
    questions: [
      { q: "Are your products sustainable?", a: "Yes, 80% of our collection is made from recycled or organic materials. We are committed to zero-waste production by 2028." },
      { q: "How do I find my size?", a: "Check our detailed Size Guide linked on every product page. If you are between sizes, we recommend sizing up for a relaxed fit." },
      { q: "Do you offer restocks?", a: "Our collections are often limited edition. However, you can sign up for 'Back in Stock' notifications on the product page." }
    ]
  }
];

const FAQ = () => {
    const [activeCategory, setActiveCategory] = useState("Orders");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredData = faqData.map(cat => ({
        ...cat,
        questions: cat.questions.filter(
            item => item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.a.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(cat => cat.questions.length > 0);

    return (
        <div className="min-h-screen bg-white text-black pt-32 pb-24 px-6 md:px-12">

            {/* Header */}
            <div className="container mx-auto max-w-4xl text-center mb-20">
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-4">Support Center</span>
                <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8">How can we help?</h1>

                {/* Search Bar */}
                <div className="relative max-w-lg mx-auto">
                    <input
                        type="text"
                        placeholder="Search for answers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full py-4 pl-12 pr-6 bg-neutral-100 border-none rounded-full focus:ring-2 focus:ring-black transition-all font-medium placeholder:text-neutral-400"
                    />
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                </div>
            </div>

            <div className="container mx-auto max-w-6xl grid lg:grid-cols-4 gap-12">

                {/* Sidebar Navigation (Hidden on mobile if searching) */}
                <div className={`space-y-2 ${searchQuery ? 'hidden lg:block' : ''}`}>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-6 pl-4">Categories</h3>
                    {faqData.map((cat) => (
                        <button
                            key={cat.category}
                            onClick={() => setActiveCategory(cat.category)}
                            className={`w-full text-left px-4 py-3 rounded-lg font-bold text-sm transition-all ${activeCategory === cat.category ? 'bg-black text-white' : 'text-neutral-500 hover:bg-neutral-100'}`}
                        >
                            {cat.category}
                        </button>
                    ))}
                    <div className="pt-8 mt-8 border-t border-neutral-100">
                        <button className="w-full text-left px-4 py-3 text-sm font-medium text-neutral-500 hover:text-black">
                            Contact Support
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3">
                    {searchQuery ? (
                        // Search Results View
                        <div className="space-y-12">
                            {filteredData.length > 0 ? filteredData.map((cat) => (
                                <div key={cat.category}>
                                    <h2 className="text-sm font-bold uppercase tracking-widest mb-6 text-neutral-400">{cat.category}</h2>
                                    <div className="space-y-2">
                                        {cat.questions.map((q, i) => (
                                            <FAQAccordion key={i} question={q.q} answer={q.a} />
                                        ))}
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-20 text-neutral-400">
                                    <p>No results found for "{searchQuery}"</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        // Tabbed View
                        <div>
                             <h2 className="text-2xl font-black tracking-tight mb-8 hidden lg:block">{activeCategory}</h2>
                             <div className="space-y-2">
                                {faqData.find(c => c.category === activeCategory)?.questions.map((q, i) => (
                                    <FAQAccordion key={i} question={q.q} answer={q.a} />
                                ))}
                             </div>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};

export default FAQ;
