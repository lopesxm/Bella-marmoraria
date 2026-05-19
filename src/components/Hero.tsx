import Image from 'next/image'
import { empresa, heroStats } from '@/lib/data'

export default function Hero() {
  return (
    <div id="home" className="relative h-[700px] md:h-[800px] bg-white md:p-2">
      {/* Imagem de fundo */}
      <div className="absolute inset-0 md:inset-2">
        <Image
          src="/images/hero.webp"
          alt="Bella Pedra — ambiente com mármore"
          fill
          className="object-cover md:rounded-3xl"
          priority
        />
        <div className="absolute inset-0 md:hidden bg-black/20" />
      </div>

      {/* Conteúdo */}
      <div className="relative h-full container mx-auto px-4 md:px-8 pb-[100px] md:pb-0">
        <div className="flex flex-col justify-start md:justify-center h-full max-w-2xl pt-[100px] md:pt-0">

          <h1
            className="font-display text-3xl md:text-6xl font-bold mb-3 md:mb-4 tracking-tight text-center md:text-left"
            style={{
              background: 'linear-gradient(to right, #fdfdfd 48%, #C7B08A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            BELLA PEDRA
          </h1>

          <h2 className="text-xl md:text-3xl text-white mb-3 md:mb-4 leading-snug text-center md:text-left font-light">
            Marmoraria especializada<br />em granitos, mármores e quartzos
          </h2>

          <p className="text-white mb-3 md:mb-4 text-center md:text-left">
            Transformamos pedra em sofisticação
          </p>
          <p className="text-white mb-3 md:mb-4 text-center md:text-left">
            Atendemos todo o estado de São Paulo.
          </p>

          <p
            className="text-base mb-6 md:mb-8 text-center md:text-left font-medium"
            style={{
              background: 'linear-gradient(to right, #fdfdfd 48%, #C7B08A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Granito | Mármore | Quartzo
          </p>

          <a
            href={empresa.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto md:mx-0 mt-8 md:mt-0 flex items-center gap-2 px-7 py-3.5 rounded-md w-fit transition-all duration-300 text-base font-medium text-white hover:shadow-lg"
            style={{ background: 'linear-gradient(to right, #2B2D2C, #404242)' }}
          >
            <span className="text-amber-300">★</span>
            Fazer orçamento
          </a>
        </div>

        {/* Painel de estatísticas flutuante */}
        <div className="absolute bottom-0 right-0 bg-white p-4 md:p-8 w-full md:w-[560px] rounded-tl-[30px] translate-y-[30px] md:translate-y-0">
          <div className="grid grid-cols-3 gap-2 md:gap-8">
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center flex flex-col justify-center items-center">
                <p className="text-xl md:text-4xl font-bold text-primary mb-1 md:mb-2 font-display">
                  {stat.numero}
                </p>
                <p className="text-xs md:text-sm text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
