import React from 'react';
import { CheckCircle } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    'Produse CARLEXX certificate',
    'Echipă de specialiști cu experiență',
    'Tehnici avansate de detailing',
    'Garanție de satisfacție 100%',
    'Excelență în fiecare detaliu',
    'Transformăm vehiculele cu precizie și dedicare'
  ];

  const statistics = [
    {
      number: '10+',
      label: 'Ani Experiență',
    },
    {
      number: '500+',
      label: 'Clienți Mulțumiți',
    },
    {
      number: '100%',
      label: 'Satisfacție Garantată',
    },
  ];

  const handleLearnMore = () => {
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="relative py-24 bg-gradient-to-br from-background via-background-gradient to-background-alt overflow-hidden">
      {/* Spotlight Effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl animate-spotlight opacity-30" />
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-gradient-radial from-primary/15 via-primary/5 to-transparent rounded-full blur-2xl opacity-40" />
      </div>
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Side - Video/Image */}
          <div className="relative z-10">
            <div className="relative rounded-3xl overflow-hidden shadow-gold-lg mb-10">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[500px] object-cover"
              >
                <source src="/videos/about.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Process Label */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="font-poppins font-semibold text-background text-sm">
                  Procesul Nostru
                </span>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-3 gap-6">
              {statistics.map((stat, index) => (
                <div key={index} className="bg-card-elevated/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-glass border border-card-glass hover:shadow-gold transition-all duration-300">
                  <div className="font-poppins font-bold text-2xl text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="font-inter text-text-muted text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="relative z-10">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6 leading-tight">
              Nu este doar un detailing auto. {' '}
              <span className="text-primary">Este artă automotivă.</span>
            </h2>
            
            <p className="font-inter text-lg text-text-muted mb-10 leading-relaxed">
              LUS Detailing s-a născut din pasiunea pentru automobile și dorința de a oferi 
              servicii de detailing care depășesc așteptările. Cu o echipă de specialiști 
              dedicați și utilizând cele mai avansate tehnici din industrie, transformăm 
              fiecare vehicul într-o operă de artă.
            </p>

            {/* Features List */}
            <div className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                  <span className="font-inter text-text-muted">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={handleLearnMore}
              className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105"
            >
              Despre Noi
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;