import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const ContactForm = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Message sent successfully! We'll be in touch.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest ml-1 block">Full Name</label>
                <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-neutral-50 border-0 border-b-2 border-neutral-200 focus:border-black focus:ring-0 px-4 py-4 transition-colors placeholder:text-neutral-400 font-medium"
                />
                {errors.name && <span className="text-red-500 text-xs font-bold ml-1">{errors.name.message}</span>}
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest ml-1 block">Email Address</label>
                 <input
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address"
                        }
                    })}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-neutral-50 border-0 border-b-2 border-neutral-200 focus:border-black focus:ring-0 px-4 py-4 transition-colors placeholder:text-neutral-400 font-medium"
                />
                 {errors.email && <span className="text-red-500 text-xs font-bold ml-1">{errors.email.message}</span>}
            </div>
        </div>

        <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest ml-1 block">Subject</label>
             <select
                {...register("subject")}
                className="w-full bg-neutral-50 border-0 border-b-2 border-neutral-200 focus:border-black focus:ring-0 px-4 py-4 transition-colors font-medium text-neutral-600"
            >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Order Support">Order Support</option>
                <option value="Press & Media">Press & Media</option>
                <option value="Wholesale">Wholesale</option>
            </select>
        </div>

        <div className="space-y-2">
             <label className="text-xs font-bold uppercase tracking-widest ml-1 block">Message</label>
             <textarea
                {...register("message", { required: "Message is required", minLength: { value: 10, message: "Message is too short" } })}
                rows={6}
                placeholder="How can we help you?"
                className="w-full bg-neutral-50 border-0 border-b-2 border-neutral-200 focus:border-black focus:ring-0 px-4 py-4 transition-colors placeholder:text-neutral-400 font-medium resize-none"
             />
             {errors.message && <span className="text-red-500 text-xs font-bold ml-1">{errors.message.message}</span>}
        </div>

        <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-black text-white font-bold uppercase tracking-widest py-5 hover:bg-neutral-800 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
        >
            {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
    </form>
  );
};

export default ContactForm;
