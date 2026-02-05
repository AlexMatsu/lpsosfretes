import { ArrowRight, Smartphone } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CTA() {
  return (
    <section id="contato" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#5865F2] via-[#6875FF] to-[#7B88FF]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6">
              <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">Disponível para iOS e Android</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
              Comece a usar hoje mesmo
            </h2>
            
            <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 text-white/90 leading-relaxed">
              Baixe o app, crie sua conta grátis e faça seu primeiro frete com desconto especial.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button className="bg-white text-[#5865F2] px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all hover:scale-105 flex items-center justify-center gap-2 group text-sm sm:text-base">
                Baixar para iOS
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20 flex items-center justify-center gap-2 text-sm sm:text-base">
                Baixar para Android
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 sm:gap-8 pt-4 sm:pt-6 border-t border-white/20">
              <div>
                <div className="text-xl sm:text-2xl font-bold mb-1">10.000+</div>
                <div className="text-white/80 text-xs sm:text-sm">Downloads</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold mb-1">4.8/5.0</div>
                <div className="text-white/80 text-xs sm:text-sm">Avaliação</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold mb-1">98%</div>
                <div className="text-white/80 text-xs sm:text-sm">Satisfação</div>
              </div>
            </div>
          </div>

          <div className="relative order-first lg:order-last">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1763561843671-195c87e2f685?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHRydWNrJTIwbW92aW5nJTIwc2VydmljZXxlbnwxfHx8fDE3NzAzMDY0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Caminhão de frete e mudança"
              className="rounded-xl sm:rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}