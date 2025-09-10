
import React from 'react';
import { useSettings } from '../context/SettingsContext';

const AboutPage: React.FC = () => {
  const { settings } = useSettings();

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-800">About {settings.siteName}</h1>
          <p className="mt-4 text-xl text-gray-600">Our Story of Style and Passion</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="https://picsum.photos/seed/about/800/600" alt="Our Team" className="rounded-lg shadow-2xl"/>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to {settings.siteName}, your premier destination for contemporary fashion. We were founded on the belief that everyone deserves to feel beautiful and confident. Our mission is to provide high-quality, trendy, and affordable clothing, wigs, and accessories that empower you to express your unique style.
            </p>
            <p className="text-gray-700 leading-relaxed">
              From elegant dresses to statement-making hair, each piece in our collection is carefully curated with an eye for detail and a passion for fashion. We believe in style that is accessible, inclusive, and celebrates individuality. Thank you for being a part of our journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
