
import React from 'react';
import { Step } from '../types';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import TruckIcon from './icons/TruckIcon';
import KeyIcon from './icons/KeyIcon';

const HowItWorks: React.FC = () => {
  const steps: Step[] = [
    {
      icon: <MagnifyingGlassIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Vyberiete si auto',
      description: 'Pomôžeme vám nájsť ideálne vozidlo podľa vašich požiadaviek z overených zdrojov v zahraničí.',
    },
    {
      icon: <TruckIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Preveríme a dovezieme',
      description: 'Každé auto dôkladne preveríme, vybavíme všetku administratívu a bezpečne ho dopravíme na Slovensko.',
    },
    {
      icon: <KeyIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Odovzdáme vám kľúče',
      description: 'Po prihlásení a príprave vám vozidlo odovzdáme priamo do vašich rúk, pripravené na jazdu.',
    },
  ];

  return (
    <section className="py-20 bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ako to funguje?</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Náš proces dovozu je transparentný a jednoduchý. V 3 krokoch k vášmu novému autu.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {steps.map((step, index) => (
            <div key={index} className="bg-brand-dark p-8 rounded-lg shadow-xl transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-700 mx-auto mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
