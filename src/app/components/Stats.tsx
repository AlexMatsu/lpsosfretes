import { TrendingUp, Users, Star, MapPin } from 'lucide-react';

export function Stats() {
  const stats = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      value: '10.000+',
      label: 'Fretes realizados',
      color: 'bg-blue-500',
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: '5.000+',
      label: 'Motoristas ativos',
      color: 'bg-purple-500',
    },
    {
      icon: <Star className="w-8 h-8" />,
      value: '4.8/5.0',
      label: 'Avaliação média',
      color: 'bg-yellow-500',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      value: '50+',
      label: 'Cidades atendidas',
      color: 'bg-green-500',
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group hover:scale-105 transition-transform"
            >
              <div className={`${stat.color} w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white mx-auto mb-3 sm:mb-4 group-hover:rotate-6 transition-transform`}>
                {stat.icon}
              </div>
              <div className="text-2xl sm:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}