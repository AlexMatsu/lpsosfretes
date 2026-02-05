import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronDown, Package } from 'lucide-react';
import { useState } from 'react';

export function Vehicles() {
  const [selectedCity, setSelectedCity] = useState('São Paulo');

  const vehicles = [
    {
      name: 'Moto',
      image: 'https://images.unsplash.com/photo-1659484789150-7d9e164cf8a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwZGVsaXZlcnklMjBiaWtlfGVufDF8fHx8MTc3MDMwNjgzOHww&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 'Até 30kg',
      description: 'Ideal para pequenos volumes e entregas rápidas',
    },
    {
      name: 'Carro Hatch',
      image: 'https://images.unsplash.com/photo-1767949374162-5cbb31071b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGhhdGNoYmFjayUyMGNhciUyMHdoaXRlfGVufDF8fHx8MTc3MDMwNjgzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 'Até 100kg',
      description: 'Perfeito para volumes médios e mudanças pequenas',
    },
    {
      name: 'Carro Sedan',
      image: 'https://images.unsplash.com/photo-1620835945873-be442a72764b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWRhbiUyMGNhciUyMHRyYW5zcG9ydHxlbnwxfHx8fDE3NzAzMDY4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 'Até 150kg',
      description: 'Ótimo para documentos e cargas leves',
    },
    {
      name: 'Van',
      image: 'https://images.unsplash.com/photo-1653406260213-f453364b6528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJnbyUyMHZhbiUyMGRlbGl2ZXJ5fGVufDF8fHx8MTc3MDMwNjg0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 'Até 500kg',
      description: 'Ideal para mudanças e cargas maiores',
    },
    {
      name: 'Utilitário',
      image: 'https://images.unsplash.com/photo-1633155565182-16c06ed45ec5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWNrdXAlMjB0cnVjayUyMGZyZWlnaHR8ZW58MXx8fHwxNzcwMzA2ODQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 'Até 800kg',
      description: 'Perfeito para materiais de construção',
    },
    {
      name: 'Caminhão',
      image: 'https://images.unsplash.com/photo-1758219944627-4d9b32ed7019?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3glMjB0cnVjayUyMG1vdmluZ3xlbnwxfHx8fDE3NzAzMDY4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 'Até 3000kg',
      description: 'Para grandes mudanças e fretes pesados',
    },
  ];

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 px-4">
            O veículo certo para suas necessidades de entrega
          </h2>
        </div>

        {/* Vehicle grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <div className="relative mb-3 sm:mb-4 bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 h-36 sm:h-48 flex items-center justify-center overflow-hidden">
                <ImageWithFallback
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-[#5865F2] text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-semibold">
                  {vehicle.capacity}
                </div>
              </div>
              
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 flex items-center justify-between">
                {vehicle.name}
                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-[#5865F2] transition-colors" />
              </h3>
              
              <p className="text-gray-600 text-xs sm:text-sm flex items-start gap-2">
                <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-[#5865F2]" />
                {vehicle.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8 sm:mt-12">
          <p className="text-sm sm:text-base text-gray-600 mb-4">
            Baixe o app e solicite seu frete agora mesmo!
          </p>
          <button className="w-full sm:w-auto bg-[#5865F2] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-[#4752C4] transition-all hover:scale-105 shadow-lg">
            Baixar na Play Store
          </button>
        </div>
      </div>
    </section>
  );
}