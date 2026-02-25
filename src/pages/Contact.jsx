import React, { useEffect } from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactForm from '../components/contact/ContactForm';
import ContactInfo from '../components/contact/ContactInfo';

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white text-black min-h-screen">
            <ContactHero />

            <section className="py-24 md:py-32 px-6 md:px-12">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid lg:grid-cols-2 gap-20">
                        {/* Left Column: Info */}
                        <div>
                            <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-8">Direct Access</span>
                            <ContactInfo />
                        </div>

                        {/* Right Column: Form */}
                        <div className="bg-white p-0">
                            <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-8">Send a Message</span>
                            <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase mb-8">
                                Initiate Dialogue.
                            </h2>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
