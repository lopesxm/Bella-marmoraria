import { empresa } from '@/lib/data'

const passos = [
  {
    numero: '01',
    titulo: 'Entre em Contato',
    descricao: 'Tem dúvidas? Quer saber mais? Fale direto com nossos especialistas! Aqui, você encontra um atendimento rápido, personalizado e sem enrolação. Pode chamar, estamos prontos para te ajudar.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
      </svg>
    ),
  },
  {
    numero: '02',
    titulo: 'Proposta Personalizada',
    descricao: 'Nada de soluções prontas. Receba uma proposta exclusiva, feita sob medida para o seu projeto. Afinal, seu espaço é único e merece algo à altura.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
      </svg>
    ),
  },
  {
    numero: '03',
    titulo: 'Entrega e Instalação',
    descricao: 'Não basta ser bonito, tem que ser prático. A gente cuida de tudo: agendamos a entrega e instalação para garantir que o serviço seja rápido, bem-feito e sem dor de cabeça.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75" />
      </svg>
    ),
  },
]

export default function ComoContratar() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-primary text-sm font-medium mb-4 tracking-widest uppercase">Zero Burocracia</p>
          <h2 className="text-primary text-4xl md:text-5xl font-bold mb-8 leading-tight font-display">
            Saiba Como Contratar a Bella Pedra
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">
            Processe seu pedido com facilidade, rapidez e total transparência.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {passos.map((passo) => (
            <div
              key={passo.numero}
              className="relative bg-white border border-gray-100 rounded-xl p-8 flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="absolute top-4 right-4 text-primary/30">
                {passo.icon}
              </div>
              <div>
                <span className="block text-primary text-4xl font-bold mb-2 font-display">
                  {passo.numero}
                </span>
                <h3 className="text-gray-800 text-xl font-semibold mb-3">{passo.titulo}</h3>
                <p className="text-gray-600 leading-relaxed">{passo.descricao}</p>
              </div>
              <div className="mt-6 w-full h-[2px] bg-primary/20" />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href={empresa.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto flex items-center gap-2 px-7 py-3.5 rounded-md w-fit transition-all duration-300 text-base font-medium text-white hover:shadow-lg"
            style={{ background: 'linear-gradient(to right, #2B2D2C, #404242)' }}
          >
            <span className="text-amber-300">★</span>
            Fazer orçamento
          </a>
        </div>
      </div>
    </section>
  )
}
