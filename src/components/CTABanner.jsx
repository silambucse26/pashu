import React from 'react';
import { Button } from './ui/Button';

export const CTABanner = ({ title, description, buttonText, onClick }) => {
  return (
    <div className="bg-primary rounded-3xl p-8 md:p-12 text-center text-white my-16 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-primary-light text-lg mb-8 max-w-2xl mx-auto">
          {description}
        </p>
        <Button variant="secondary" className="px-8 py-3 text-lg font-semibold" onClick={onClick}>
          {buttonText}
        </Button>
      </div>
    </div>
  );
};
