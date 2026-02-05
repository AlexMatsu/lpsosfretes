import { MapPin, ArrowRight } from 'lucide-react';
import heroImage from 'figma:asset/1cfe5e078439a9a84bc288e872f63ab6c9a5f70f.png';

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#5865F2] via-[#6875FF] to-[#7B88FF]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Fretes rápidos e confiáveis</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              O frete ideal para sua mudança
            </h1>
            
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              Compare preços, avaliações e escolha o motorista perfeito para seu frete. 
              Acompanhe tudo em tempo real pelo mapa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-white text-[#5865F2] px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all hover:scale-105 flex items-center justify-center gap-2 group">
                Criar conta grátis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Já tem uma conta?
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold mb-1">10k+</div>
                <div className="text-white/80 text-sm">Fretes realizados</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">4.8★</div>
                <div className="text-white/80 text-sm">Avaliação média</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">24/7</div>
                <div className="text-white/80 text-sm">Suporte</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src={heroImage}
                alt="App de fretes SOS FRETES"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
            
            {/* Floating cards */}
            <div className="absolute top-8 -left-4 bg-white rounded-xl shadow-xl p-4 animate-float hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FFB800] rounded-full flex items-center justify-center">
                  <span className="text-2xl">🚚</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Frete rápido</div>
                  <div className="text-sm text-gray-500">Disponível agora</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 -right-4 bg-white rounded-xl shadow-xl p-4 animate-float-delayed hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Melhor preço</div>
                  <div className="text-sm text-gray-500">Garantido</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}