import { Package, Wrench, Sparkles, Heart } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Package className="w-8 h-8" />,
      title: 'Embalagem',
      description: 'Serviço completo de embalagem profissional para proteger seus itens.',
      badge: '15% OFF',
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Montagem',
      description: 'Montagem e desmontagem de móveis com cuidado e qualidade.',
      badge: '15% OFF',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Limpeza',
      description: 'Limpeza pós-mudança para deixar tudo impecável.',
      badge: 'Novo',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'TransPet',
      description: 'Transporte especial para seus pets com todo carinho.',
      badge: '15% OFF',
    },
  ];

  return (
    <section id="servicos" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Nossos Parceiros</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Serviços adicionais para facilitar ainda mais sua mudança
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-100 rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:border-[#5865F2] hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="relative inline-block mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#5865F2]/10 rounded-xl flex items-center justify-center text-[#5865F2] group-hover:bg-[#5865F2] group-hover:text-white transition-all">
                  {service.icon}
                </div>
                {service.badge && (
                  <span className="absolute -top-1 sm:-top-2 -right-1 sm:-right-2 bg-[#FFB800] text-white text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                    {service.badge}
                  </span>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 bg-gradient-to-r from-[#5865F2] to-[#7B88FF] rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center text-white">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">Primeira mudança com desconto!</h3>
          <p className="text-sm sm:text-base text-white/90 mb-4 sm:mb-6">
            Inicie sua primeira mudança com a gente e ganhe um super desconto!
          </p>
          <button className="w-full sm:w-auto bg-white text-[#5865F2] px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all hover:scale-105">
            Criar conta grátis
          </button>
        </div>
      </div>
    </section>
  );
}