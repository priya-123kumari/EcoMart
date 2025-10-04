'use client';
import { useState } from 'react';
import { MailIcon, PhoneIcon, LocationMarkerIcon, CheckCircleIcon } from '@heroicons/react/outline';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setShowPopup(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <div className="bg-gradient-to-br from-green-50 via-green-100 to-green-200 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Success Popup */}
        {showPopup && (
          <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center space-x-2 animate-fade-in-down">
            <CheckCircleIcon className="h-6 w-6 text-white" />
            <span className="font-medium">Message sent successfully!</span>
          </div>
        )}

        {/* Page Header */}
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-3">Contact Us</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Have questions or need support? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Contact Info + Map */}
          <div className="lg:w-1/2 bg-white rounded-2xl shadow-xl p-8 flex flex-col space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h3>

            <div className="flex items-start space-x-3">
              <LocationMarkerIcon className="h-6 w-6 text-green-600 mt-1" />
              <div className="text-gray-800 font-medium">
                6486 Spring St, Anchorage,<br />
                Georgia 12473, United States
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <PhoneIcon className="h-6 w-6 text-green-600" />
              <span className="text-gray-800 font-medium">(843) 555-0130</span>
            </div>

            <div className="flex items-center space-x-3">
              <MailIcon className="h-6 w-6 text-green-600" />
              <span className="text-gray-800 font-medium">willie.jennings@example.com</span>
            </div>

            {/* Google Map - responsive */}
            <div className="mt-4 w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31564504.17403258!2d36.99216264862822!3d15.043198952881312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1747146309819!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                title="Location map"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-1/2 bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your full name"
                  className="mt-1 block w-full border border-gray-300 rounded-xl shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-300 text-gray-900 font-medium"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="your@email.com"
                  className="mt-1 block w-full border border-gray-300 rounded-xl shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-300 text-gray-900 font-medium"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  placeholder="Your message..."
                  className="mt-1 block w-full border border-gray-300 rounded-xl shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-300 text-gray-900 font-medium"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
