import { Shield, Clock, DollarSign, Star, MapPin, Headphones } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Motoristas Verificados',
      description: 'Todos os profissionais são verificados e avaliados pela comunidade.',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Rastreamento em Tempo Real',
      description: 'Acompanhe sua mudança pelo mapa a cada momento.',
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Melhor Preço',
      description: 'Compare ofertas e escolha a que cabe no seu bolso.',
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Avaliações Reais',
      description: 'Veja o que outros clientes falam sobre cada motorista.',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Cobertura Nacional',
      description: 'Fretes para qualquer lugar do Brasil.',
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: 'Suporte 24/7',
      description: 'Estamos aqui para ajudar quando você precisar.',
    },
  ];

  return (
    <section id="beneficios" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Por que escolher o SOS Fretes?</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Confiança, transparência e praticidade em cada frete
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#5865F2]/10 rounded-lg flex items-center justify-center text-[#5865F2] mb-3 sm:mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Receba ofertas instantaneamente
            </h3>
            <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
              Nosso sistema conecta você com motoristas disponíveis em segundos. 
              Compare perfis, avaliações e preços para escolher a melhor opção com total transparência.
            </p>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-center gap-3 text-sm sm:text-base text-gray-700">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs sm:text-sm flex-shrink-0">✓</div>
                <span>Propostas em tempo real</span>
              </li>
              <li className="flex items-center gap-3 text-sm sm:text-base text-gray-700">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs sm:text-sm flex-shrink-0">✓</div>
                <span>Compare múltiplas ofertas</span>
              </li>
              <li className="flex items-center gap-3 text-sm sm:text-base text-gray-700">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs sm:text-sm flex-shrink-0">✓</div>
                <span>Contrate com total transparência</span>
              </li>
            </ul>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg">
            <div className="space-y-3 sm:space-y-4">
              {[
                { name: 'João Silva', price: 'R$ 200', rating: 4.9, img: '🚛' },
                { name: 'Maria Santos', price: 'R$ 300', rating: 4.8, img: '🚚' },
                { name: 'Pedro Costa', price: 'R$ 1500', rating: 5.0, img: '🚙' },
              ].map((offer, i) => (
                <div key={i} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#5865F2]/10 rounded-full flex items-center justify-center text-xl sm:text-2xl flex-shrink-0">
                      {offer.img}
                    </div>
                    <div>
                      <div className="font-semibold text-sm sm:text-base text-gray-900">{offer.name}</div>
                      <div className="text-xs sm:text-sm text-gray-500 flex items-center gap-1">
                        <span>★ {offer.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm sm:text-base text-[#5865F2]">{offer.price}</div>
                    <div className="text-xs text-gray-500">por frete</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}