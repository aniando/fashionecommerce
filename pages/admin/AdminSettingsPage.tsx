import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import Button from '../../components/common/Button';

const AdminSettingsPage: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const [formState, setFormState] = useState(settings);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };
  
  const handleNestedChange = (e: React.ChangeEvent<HTMLInputElement>, section: 'infoSection' | 'promoBanner' | 'testimonials', index?: number) => {
    const { name, value } = e.target;
    if (section === 'promoBanner') {
        setFormState({ ...formState, promoBanner: { ...formState.promoBanner, [name]: value }});
    } else {
        const newArr = [...formState[section]];
        if (typeof index === 'number') {
            newArr[index] = { ...newArr[index], [name]: value };
            setFormState({ ...formState, [section]: newArr });
        }
    }
  };
  
  const handleSlideChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const newSlides = [...formState.heroSlider];
    newSlides[index] = { ...newSlides[index], [e.target.name]: e.target.value };
    setFormState({ ...formState, heroSlider: newSlides });
  };
  
  const addSlide = () => {
      const newSlide = { id: `slide${Date.now()}`, imageUrl: 'https://picsum.photos/1400/600', title: 'New Slide Title', subtitle: 'New slide subtitle' };
      setFormState({...formState, heroSlider: [...formState.heroSlider, newSlide]});
  }

  const removeSlide = (index: number) => {
      const newSlides = formState.heroSlider.filter((_, i) => i !== index);
      setFormState({...formState, heroSlider: newSlides});
      if(activeSlideIndex >= newSlides.length) {
          setActiveSlideIndex(Math.max(0, newSlides.length - 1));
      }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formState);
    alert('Settings saved!');
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Site Settings</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* General Settings */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">General</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-medium mb-1">Site Name</label>
              <input type="text" name="siteName" value={formState.siteName} onChange={handleChange} className="w-full p-2 border rounded-md"/>
            </div>
            <div>
              <label className="block font-medium mb-1">Logo URL</label>
              <input type="text" name="logoUrl" value={formState.logoUrl} onChange={handleChange} className="w-full p-2 border rounded-md"/>
            </div>
          </div>
        </div>

        {/* Color Settings */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Theme Colors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <label className="block font-medium mb-1">Primary Color</label>
              <input type="color" name="primaryColor" value={formState.primaryColor} onChange={handleChange} className="w-full h-10 p-1 border rounded-md"/>
            </div>
            <div>
              <label className="block font-medium mb-1">Secondary Color</label>
              <input type="color" name="secondaryColor" value={formState.secondaryColor} onChange={handleChange} className="w-full h-10 p-1 border rounded-md"/>
            </div>
          </div>
        </div>

        {/* Homepage Hero Slider */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Homepage Hero Slider</h2>
          <div className="flex items-center gap-2 mb-4 border-b pb-4 flex-wrap">
              {formState.heroSlider.map((slide, index) => (
                  <button type="button" key={slide.id} onClick={() => setActiveSlideIndex(index)} className={`px-4 py-2 rounded-md ${activeSlideIndex === index ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                    Slide {index + 1}
                  </button>
              ))}
              <Button type="button" variant="outline" onClick={addSlide}>+ Add Slide</Button>
          </div>
          {formState.heroSlider.map((slide, index) => (
             <div key={slide.id} className={`${activeSlideIndex === index ? 'block' : 'hidden'} space-y-4`}>
                <h3 className="font-semibold">Editing Slide {index + 1}</h3>
                 <div>
                    <label className="block font-medium mb-1">Image URL</label>
                    <input type="text" name="imageUrl" value={slide.imageUrl} onChange={(e) => handleSlideChange(e, index)} className="w-full p-2 border rounded-md"/>
                 </div>
                 <div>
                    <label className="block font-medium mb-1">Title</label>
                    <input type="text" name="title" value={slide.title} onChange={(e) => handleSlideChange(e, index)} className="w-full p-2 border rounded-md"/>
                 </div>
                 <div>
                    <label className="block font-medium mb-1">Subtitle</label>
                    <input type="text" name="subtitle" value={slide.subtitle} onChange={(e) => handleSlideChange(e, index)} className="w-full p-2 border rounded-md"/>
                 </div>
                 <Button type="button" variant="danger" onClick={() => removeSlide(index)}>Remove Slide {index + 1}</Button>
             </div>
          ))}
        </div>
        
        {/* Homepage Content */}
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Homepage Content</h2>
            <div className="space-y-6">
                {/* Info Section */}
                <div>
                    <h3 className="font-semibold border-b pb-2 mb-2">Info Section</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        {formState.infoSection.map((info, index) => (
                            <div key={index} className="space-y-2">
                                <label className="block font-medium text-sm">Title {index+1}</label>
                                <input type="text" name="title" value={info.title} onChange={(e) => handleNestedChange(e, 'infoSection', index)} className="w-full p-2 border rounded-md"/>
                                <label className="block font-medium text-sm">Text {index+1}</label>
                                <input type="text" name="text" value={info.text} onChange={(e) => handleNestedChange(e, 'infoSection', index)} className="w-full p-2 border rounded-md"/>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Promo Banner */}
                <div>
                    <h3 className="font-semibold border-b pb-2 mb-2">Promo Banner</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                         <div className="space-y-2">
                            <label className="block font-medium text-sm">Title</label>
                            <input type="text" name="title" value={formState.promoBanner.title} onChange={(e) => handleNestedChange(e, 'promoBanner')} className="w-full p-2 border rounded-md"/>
                         </div>
                          <div className="space-y-2">
                            <label className="block font-medium text-sm">Subtitle</label>
                            <input type="text" name="subtitle" value={formState.promoBanner.subtitle} onChange={(e) => handleNestedChange(e, 'promoBanner')} className="w-full p-2 border rounded-md"/>
                         </div>
                          <div className="space-y-2">
                            <label className="block font-medium text-sm">Button Text</label>
                            <input type="text" name="buttonText" value={formState.promoBanner.buttonText} onChange={(e) => handleNestedChange(e, 'promoBanner')} className="w-full p-2 border rounded-md"/>
                         </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div className="text-right">
          <Button type="submit" className="text-lg px-8 py-3">Save All Settings</Button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettingsPage;
