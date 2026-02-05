import { ArrowRight, Building2, User, TruckIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroNew() {
  return (
    <section className="relative pt-20 sm:pt-24 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#5865F2] via-[#6875FF] to-[#7B88FF] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-20 h-20 bg-white/10 rounded-lg rotate-12 animate-float hidden lg:block" />
      <div className="absolute top-40 right-32 w-16 h-16 bg-white/10 rounded-lg -rotate-12 animate-float-delayed hidden lg:block" />
      <div className="absolute bottom-32 left-20 w-24 h-24 bg-white/10 rounded-lg rotate-45 animate-float hidden lg:block" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="text-white z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
              Solução Rápida em Fretes
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl mb-6 sm:mb-8 text-white/90 leading-relaxed">
              Plataforma de fretes sob demanda
            </p>

            <button className="w-full sm:w-auto bg-white text-[#5865F2] px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all hover:scale-105 flex items-center justify-center gap-2 group shadow-xl">
              Começar a usar!
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="relative z-10 order-first lg:order-last">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1768554058655-ffc14e476826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRyaXZlciUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDI0OTM1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Motorista profissional SOS FRETES"
              className="w-full rounded-xl sm:rounded-2xl shadow-2xl object-cover aspect-[4/3]"
            />
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 relative z-10">
          {/* Para Empresas */}
          <div className="bg-[#4752C4] hover:bg-[#3d45a8] transition-all cursor-pointer rounded-xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:scale-105 transform duration-300 group">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                Para<br />empresas
              </h3>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Gaste menos com logística e entregue no mesmo dia
            </p>
          </div>

          {/* Para Você */}
          <div className="bg-[#5865F2] hover:bg-[#4752C4] transition-all cursor-pointer rounded-xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:scale-105 transform duration-300 group">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                Para você
              </h3>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Faça um veículo sem complicação sempre que precisar de frete
            </p>
          </div>

          {/* Seja Motorista */}
          <div className="bg-[#7B88FF] hover:bg-[#6875FF] transition-all cursor-pointer rounded-xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:scale-105 transform duration-300 group sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <TruckIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                Seja<br />motorista
              </h3>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Cadastre seu veículo, entregue com a SOS FRETES e ganhe dinheiro
            </p>
          </div>
        </div>
      </div>

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAgMTBjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6TTIwIDM0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDEwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wLTIwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0zNiAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')]" />
      </div>
    </section>
  );
}