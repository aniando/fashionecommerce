
import React from 'react';
import Button from '../components/common/Button';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-800">Get In Touch</h1>
          <p className="mt-4 text-xl text-gray-600">We'd love to hear from you. Let us know how we can help.</p>
        </div>
        <div className="mt-12 max-w-4xl mx-auto grid md:grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow-lg">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Information</h2>
            <p className="text-gray-700 mb-2"><strong>Address:</strong> 123 Fashion Ave, Style City, 10101</p>
            <p className="text-gray-700 mb-2"><strong>Email:</strong> support@chicboutique.com</p>
            <p className="text-gray-700"><strong>Phone:</strong> (555) 123-4567</p>
          </div>
          <form className="md:col-span-1 space-y-4">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input type="text" id="name" placeholder="Your Name" className="w-full p-3 border rounded-md" />
            </div>
            <div>
              <label htmlFor="email-contact" className="sr-only">Email</label>
              <input type="email" id="email-contact" placeholder="Your Email" className="w-full p-3 border rounded-md" />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" rows={5} placeholder="Your Message" className="w-full p-3 border rounded-md"></textarea>
            </div>
            <Button type="submit" className="w-full">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
