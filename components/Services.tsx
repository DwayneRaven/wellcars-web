
import React from 'react';
import { Service } from '../types';
import CheckCircleIcon from './icons/CheckCircleIcon';
import TruckIcon from './icons/TruckIcon';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import DocumentTextIcon from './icons/DocumentTextIcon';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import BanknotesIcon from './icons/BanknotesIcon';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: <MagnifyingGlassIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Dôkladné preverenie vozidla',
      description: 'Každé vozidlo prechádza detailnou technickou kontrolou a preverením histórie. Zabezpečíme, aby ste poznali skutočný stav auta skôr, ako ho kúpite.'
    },
    {
      icon: <DocumentTextIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Kompletná administratíva',
      description: 'Vybavíme za vás všetky potrebné úkony – od kúpnej zmluvy, cez kontrolu originality, STK/EK, až po prihlásenie na dopravnom inšpektoráte.'
    },
    {
      icon: <TruckIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Doprava až k Vám domov',
      description: 'Zabezpečíme poistenú a bezpečnú prepravu vozidla od predajcu v zahraničí priamo na vašu adresu po celom Slovensku.'
    },
    {
      icon: <BanknotesIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Financovanie na mieru',
      description: 'Pomôžeme vám nájsť najvýhodnejší leasing alebo úver a postaráme sa o kompletné vybavenie financovania vášho nového vozidla.'
    },
    {
      icon: <ShieldCheckIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Predĺžená záruka',
      description: 'Pre váš úplný pokoj v duši ponúkame možnosť predĺženej záruky na dovezené vozidlo, ktorá kryje nečakané poruchy.'
    },
    {
      icon: <CheckCircleIcon className="h-10 w-10 text-brand-blue" />,
      title: 'Servis a poradenstvo',
      description: 'Naše služby nekončia odovzdaním kľúčov. Poskytujeme aj následný servis a sme vám k dispozícii pre akékoľvek otázky.'
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">S nami je dovoz auta bez starostí</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">Poskytujeme komplexné služby, ktoré pokrývajú celý proces od výberu vozidla až po jeho odovzdanie. Vaša spokojnosť je našou prioritou.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-brand-dark p-8 rounded-lg shadow-xl transform hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center">
               <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-700 mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 flex-grow">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
