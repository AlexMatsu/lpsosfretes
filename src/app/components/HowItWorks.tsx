import { MapPin, Users, Truck, CheckCircle } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Informe origem e destino',
      description: 'Digite o local de retirada e entrega da sua mudança ou frete.',
      color: 'bg-blue-500',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Compare ofertas',
      description: 'Receba propostas instantâneas de motoristas verificados e compare preços.',
      color: 'bg-purple-500',
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Acompanhe em tempo real',
      description: 'Veja o trajeto do seu frete em tempo real pelo mapa no app.',
      color: 'bg-indigo-500',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Avalie o serviço',
      description: 'Após a entrega, avalie o motorista e ajude outros usuários.',
      color: 'bg-green-500',
    },
  ];

  return (
    <section id="como-funciona" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Como funciona</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Em poucos passos você encontra o frete ideal
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className={`${step.color} w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white mb-3 sm:mb-4`}>
                  {step.icon}
                </div>
                
                <div className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3 bg-[#5865F2] text-white w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm">
                  {index + 1}
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-4 w-8 h-0.5 bg-gray-300">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}