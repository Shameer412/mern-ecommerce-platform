import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const ContactInfo = () => {
  return (
    <div className="space-y-12">
        <div className="space-y-4">
            <h3 className="text-2xl font-black uppercase tracking-tight">Headquarters</h3>
            <div className="flex items-start gap-4 group cursor-pointer hover:bg-neutral-50 p-4 -mx-4 rounded-xl transition-colors">
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin size={20} />
                </div>
                <div>
                    <p className="font-bold text-lg mb-1">New York</p>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                        152 W 57th St, 54th Floor <br/>
                        New York, NY 10019
                    </p>
                </div>
            </div>
        </div>

        <div className="space-y-4">
            <h3 className="text-2xl font-black uppercase tracking-tight">Direct Lines</h3>

            <div className="flex items-center gap-4 group cursor-pointer hover:bg-neutral-50 p-4 -mx-4 rounded-xl transition-colors">
                 <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full shrink-0 group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                </div>
                <div>
                    <p className="font-bold text-lg mb-1">Email Us</p>
                    <p className="text-neutral-500 text-sm">concierge@luxe-aura.com</p>
                </div>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer hover:bg-neutral-50 p-4 -mx-4 rounded-xl transition-colors">
                 <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full shrink-0 group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                </div>
                <div>
                    <p className="font-bold text-lg mb-1">Call Us</p>
                    <p className="text-neutral-500 text-sm">+1 (800) 900-LUXE</p>
                </div>
            </div>
        </div>

        <div className="pt-8 border-t border-neutral-100">
             <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6">Socials</h3>
             <div className="flex gap-6">
                 {['Instagram', 'Twitter', 'LinkedIn'].map((social, i) => (
                     <a key={i} href="#" className="text-sm font-bold uppercase tracking-wider hover:underline decoration-2 underline-offset-4">
                         {social}
                     </a>
                 ))}
             </div>
        </div>
    </div>
  );
};

export default ContactInfo;
