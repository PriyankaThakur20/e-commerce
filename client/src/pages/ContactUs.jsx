import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ContactUs = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success('Your message has been sent successfully! We will get back to you shortly.');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white">
      
      {/* Header Banner */}
      <section className="relative h-[30vh] bg-neutral-900 overflow-hidden flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200')] bg-cover bg-center opacity-20"></div>
        <div className="relative text-center space-y-2 px-4">
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-wider">Contact Us</h1>
          <p className="text-xs text-neutral-300 uppercase tracking-widest font-semibold text-accent">We are here to assist you</p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column: Form */}
        <div className="space-y-8 bg-neutral-50 p-8 border border-gray-100 rounded-lg shadow-sm">
          <div className="space-y-2">
            <h2 className="font-display font-extrabold text-lg uppercase tracking-wider">Get in Touch</h2>
            <p className="text-xs text-gray-500">Fill out the form below and our customer service team will respond within 24 business hours.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-200 bg-white rounded px-3 py-2.5 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-200 bg-white rounded px-3 py-2.5 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-200 bg-white rounded px-3 py-2.5 focus:outline-none"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Message</label>
              <textarea
                name="message"
                rows="6"
                placeholder="Write your questions or order inquiries here..."
                value={form.message}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-200 bg-white rounded p-3 focus:outline-none resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-black text-white text-xs font-bold py-3 px-8 uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center space-x-2 rounded cursor-pointer"
            >
              <FiSend />
              <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Contact Cards & Map */}
        <div className="space-y-10">
          
          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-gray-600">
            <div className="border border-gray-100 rounded p-5 flex items-start space-x-3.5 shadow-sm">
              <div className="p-2.5 bg-neutral-50 rounded text-accent"><FiPhone className="w-4 h-4" /></div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-black">Phone Channel</h4>
                <p className="text-gray-500 leading-snug">+1 (555) 123-4567</p>
                <p className="text-[9px] text-gray-400">Toll-free customer line</p>
              </div>
            </div>

            <div className="border border-gray-100 rounded p-5 flex items-start space-x-3.5 shadow-sm">
              <div className="p-2.5 bg-neutral-50 rounded text-accent"><FiMail className="w-4 h-4" /></div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-black">Email Channel</h4>
                <p className="text-gray-500 leading-snug">support@aura.co</p>
                <p className="text-[9px] text-gray-400">Response within 24 hours</p>
              </div>
            </div>

            <div className="border border-gray-100 rounded p-5 flex items-start space-x-3.5 shadow-sm">
              <div className="p-2.5 bg-neutral-50 rounded text-accent"><FiMapPin className="w-4 h-4" /></div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-black">HQ Office</h4>
                <p className="text-gray-500 leading-snug">123 Fashion Street, NY, 10001</p>
                <p className="text-[9px] text-gray-400">New York, USA</p>
              </div>
            </div>

            <div className="border border-gray-100 rounded p-5 flex items-start space-x-3.5 shadow-sm">
              <div className="p-2.5 bg-neutral-50 rounded text-accent"><FiClock className="w-4 h-4" /></div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-black">Support Hours</h4>
                <p className="text-gray-500 leading-snug">Mon - Fri: 9am - 6pm EST</p>
                <p className="text-[9px] text-gray-400">Closed on holidays</p>
              </div>
            </div>
          </div>

          {/* Embedded Google Maps mockup */}
          <div className="w-full h-72 border border-gray-100 rounded overflow-hidden shadow-sm bg-neutral-100 relative flex items-center justify-center">
            {/* Standard embedded map code */}
            <iframe
              title="AURA HQ Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617352721473!2d-73.98785312344795!3d40.748440471388674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m1d0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

      </section>

    </div>
  );
};

export default ContactUs;
