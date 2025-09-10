
import React, { useState, useEffect, useCallback } from 'react';
import { useSettings } from '../../context/SettingsContext';
import Button from '../common/Button';
import { Link } from 'react-router-dom';

const HeroSlider: React.FC = () => {
  const { settings } = useSettings();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % settings.heroSlider.length);
  }, [settings.heroSlider.length]);

  const prevSlide = () => {
    setCurrentIndex(prevIndex => (prevIndex - 1 + settings.heroSlider.length) % settings.heroSlider.length);
  };

  useEffect(() => {
    if (settings.heroSlider.length > 1) {
      const slideInterval = setInterval(nextSlide, 5000);
      return () => clearInterval(slideInterval);
    }
  }, [nextSlide, settings.heroSlider.length]);

  if (!settings.heroSlider || settings.heroSlider.length === 0) {
    return <div className="h-96 bg-gray-200 flex items-center justify-center"><p>No slides to display.</p></div>;
  }

  return (
    <div className="relative w-full h-[60vh] overflow-hidden">
      {settings.heroSlider.map((slide, index) => (
        <div
          key={slide.id}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: index === currentIndex ? 1 : 0 }}
        >
          <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 animate-fade-in-down">{slide.title}</h1>
            <p className="text-lg md:text-xl mb-8 animate-fade-in-up">{slide.subtitle}</p>
            <Link to="/shop">
              <Button variant="primary" className="text-lg px-8 py-3 animate-fade-in-up">Shop Now</Button>
            </Link>
          </div>
        </div>
      ))}

      {settings.heroSlider.length > 1 && (
        <>
            <button onClick={prevSlide} className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={nextSlide} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
        </>
      )}
    </div>
  );
};

export default HeroSlider;
