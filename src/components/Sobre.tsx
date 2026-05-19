import Image from 'next/image'
import { empresa } from '@/lib/data'

export default function Sobre() {
  return (
    <section id="sobre" className="relative py-10 md:py-20 overflow-hidden bg-white">
      {/* Blobs decorativos */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-[100px] relative">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* Imagem */}
          <div className="relative order-2 md:order-1">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/projeto-4.webp"
                alt="Projeto Bella Pedra"
                width={800}
                height={740}
                className="w-full h-[400px] md:h-[640px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-white/0 via-white to-white/0 -skew-x-12" />
                  <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-white/0 via-white to-white/0 -skew-x-12" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          </div>

          {/* Texto */}
          <div className="space-y-6 md:space-y-8 order-1 md:order-2">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold text-primary text-center md:text-left font-display">
                A Bella Pedra
              </h2>
              <h4 className="text-lg md:text-xl text-primary/80 font-medium italic text-center md:text-left">
                &ldquo;Transformando pedras em obras de arte há mais de 15 anos&rdquo;
              </h4>
            </div>

            <div className="space-y-4 md:space-y-6">
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                Nossa marmoraria é especializada em oferecer soluções completas em Granitos, Mármores
                e Quartzos. Com um portfólio diversificado, desenvolvemos projetos sob medida para
                atender às necessidades de residências e comércios, garantindo qualidade, durabilidade
                e acabamento impecável.
              </p>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                Priorizamos a excelência no atendimento e a satisfação dos nossos clientes, entregando
                produtos elegantes e funcionais que agregam valor e estilo aos mais diversos ambientes.
                Atendemos todo o estado de São Paulo.
              </p>
            </div>

            <div className="space-y-3 md:space-y-4 pt-4 md:pt-8">
              {[
                'Precisão e modernidade em cada projeto',
                'Acabamento impecável garantido',
                'Atendimento personalizado',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                  <span className="text-sm md:text-base text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-center md:justify-start">
              <a
                href={empresa.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 md:mt-8 flex items-center gap-2 px-7 py-3.5 rounded-md w-fit transition-all duration-300 text-base font-medium text-white hover:shadow-lg"
                style={{ background: 'linear-gradient(to right, #2B2D2C, #404242)' }}
              >
                <span className="text-amber-300">★</span>
                Fazer orçamento
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
