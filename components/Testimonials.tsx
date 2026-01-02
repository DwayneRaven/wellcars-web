
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">O nás</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
            Sme vaším spoľahlivým partnerom pre dovoz vozidiel od roku 2020. Naša vášeň pre autá a odhodlanie poskytovať prvotriedne služby nám pomohli splniť sen o novom aute už tisíckam spokojných klientov.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Naša misia: Váš komfort a istota</h3>
            <p className="text-gray-300 mb-6">
                Našou misiou je zjednodušiť proces dovozu vozidiel a priniesť vám radosť z jazdy bez zbytočných starostí. Veríme v transparentnosť, profesionalitu a individuálny prístup ku každému klientovi.
            </p>
            <p className="text-gray-300 mb-8">
                Okrem dovozu a preverenia vozidiel vám pomôžeme aj s výhodným financovaním na mieru. Spolupracujeme s poprednými finančnými inštitúciami, aby sme vám zabezpečili tie najlepšie podmienky.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <p className="text-4xl font-extrabold text-brand-blue">10 000+</p>
                    <p className="text-gray-400 mt-2">Dovezených vozidiel</p>
                </div>
                 <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <p className="text-4xl font-extrabold text-brand-blue">98%</p>
                    <p className="text-gray-400 mt-2">Spokojných klientov</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
