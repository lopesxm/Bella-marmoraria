import Image from 'next/image'
import { aplicacoes } from '@/lib/data'

const icons = [
  // Bancadas
  <svg key="bancadas" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 text-primary">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
  </svg>,
  // Escadas
  <svg key="escadas" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 text-primary">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
  </svg>,
  // Pias
  <svg key="pias" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 text-primary">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
  </svg>,
  // Lavabos
  <svg key="lavabos" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 text-primary">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" />
  </svg>,
  // Gourmet
  <svg key="gourmet" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 text-primary">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 1.5v-1.5m0 0c0-.621.504-1.125 1.125-1.125m0 0h7.5" />
  </svg>,
]

const descricoes = [
  'Nossas bancadas são feitas sob medida, transformamos pedras nobres em peças únicas que deixam o ambiente exatamente como você sempre sonhou.',
  'Escadas e degraus que combinam segurança e sofisticação. Mármore e granito são a escolha perfeita para quem busca durabilidade e beleza.',
  'Seu banheiro ou lavabo merece mais do que o básico. Nossas pias esculpidas em pedras nobres são o equilíbrio perfeito entre beleza e funcionalidade.',
  'Lavabos que combinam utilidade e estética. Além de praticidade, o seu ambiente ganha um toque de sofisticação.',
  'Quer exclusividade de verdade? Criamos ambientes gourmet completos em pedra premium. Sua casa vai ser o assunto principal em qualquer encontro.',
]

function Card({ item, icon, descricao, colSpan }: { item: typeof aplicacoes[0], icon: React.ReactNode, descricao: string, colSpan?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-3xl bg-[#FAFBFC] shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${colSpan ?? ''}`}>
      <div className="relative h-64 overflow-hidden">
        <Image
          src={item.imagem}
          alt={item.titulo}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0 group-hover:from-black/40 transition-all duration-500" />
      </div>
      <div className="p-8 pt-14 relative">
        {/* Badge circular flutuante */}
        <div className="absolute -top-12 left-8 w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center group-hover:scale-105 transition-transform">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            {icon}
          </div>
        </div>
        <h3 className="text-2xl font-bold text-primary mb-3 font-display">{item.titulo}</h3>
        <p className="text-gray-600 leading-relaxed">{descricao}</p>
      </div>
    </div>
  )
}

export default function Aplicacoes() {
  return (
    <section className="relative py-10 bg-white overflow-hidden">
      {/* Blobs decorativos */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-[150px] relative">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary font-medium text-sm mb-4">
            Nossos Serviços
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-display">
            Excelência em Mármore e Granito
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Já imaginou entrar em casa e sentir que ela saiu direto de uma revista de decoração?
          </p>
        </div>

        {/* Mobile: coluna única */}
        <div className="grid grid-cols-1 gap-6 md:hidden">
          {aplicacoes.map((item, i) => (
            <Card key={item.titulo} item={item} icon={icons[i]} descricao={descricoes[i]} />
          ))}
        </div>

        {/* Desktop: grid com spans específicos */}
        <div className="hidden md:grid grid-cols-2 gap-8">
          <Card item={aplicacoes[0]} icon={icons[0]} descricao={descricoes[0]} colSpan="col-span-1" />
          <Card item={aplicacoes[1]} icon={icons[1]} descricao={descricoes[1]} colSpan="col-span-1" />
          <Card item={aplicacoes[2]} icon={icons[2]} descricao={descricoes[2]} colSpan="col-span-2" />
          <Card item={aplicacoes[3]} icon={icons[3]} descricao={descricoes[3]} colSpan="col-span-1" />
          <Card item={aplicacoes[4]} icon={icons[4]} descricao={descricoes[4]} colSpan="col-span-1" />
        </div>
      </div>
    </section>
  )
}
