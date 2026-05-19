'use client'

import Image from 'next/image'
import { useState } from 'react'
import { empresa } from '@/lib/data'

const marmores = [
  { nome: 'Mármore Travertino', descricao: 'Pedra natural de tons suaves e textura elegante, ideal para ambientes clássicos e sofisticados.', imagem: '/images/projeto-6.webp' },
  { nome: 'Mármore Branco', descricao: 'Elegância clássica e atemporal. Veios delicados que trazem requinte e exclusividade ao espaço.', imagem: '/images/projeto-5.webp' },
  { nome: 'Mármore Importado', descricao: 'Mármore raro de rara beleza, perfeito para ambientes minimalistas e contemporâneos.', imagem: '/images/projeto-2.webp' },
]

const granitos = [
  { nome: 'Granito Preto', descricao: 'Granito escuro de alta resistência com beleza atemporal e contraste marcante.', imagem: '/images/projeto-3.webp' },
  { nome: 'Granito Branco', descricao: 'Textura única com padrões delicados que conferem modernidade ao ambiente.', imagem: '/images/projeto-4.webp' },
  { nome: 'Granito Nacional', descricao: 'Resistência e beleza para ambientes internos e externos com custo-benefício excelente.', imagem: '/images/projeto-7.webp' },
]

const quartzos = [
  { nome: 'Quartzo Branco', descricao: 'Quartzo puro e minimalista, perfeito para ambientes contemporâneos e clean.', imagem: '/images/projeto-1.webp' },
  { nome: 'Quartzo Premium', descricao: 'Superfície branca com micropigmentos que conferem profundidade e elegância.', imagem: '/images/projeto-5.webp' },
  { nome: 'Quartzo Preto', descricao: 'Quartzo escuro com padrão exclusivo, ideal para projetos sofisticados.', imagem: '/images/projeto-3.webp' },
]

function PedraCard({ item, whatsappLink }: { item: typeof marmores[0], whatsappLink: string }) {
  return (
    <div className="relative rounded-3xl bg-white shadow-xl overflow-hidden transition hover:-translate-y-1 hover:shadow-2xl group">
      <div className="relative h-80 overflow-hidden">
        <Image src={item.imagem} alt={item.nome} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0 transition-all duration-500 group-hover:from-black/40" />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-primary mb-3 font-display">{item.nome}</h3>
        <p className="text-gray-600 leading-relaxed">{item.descricao}</p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full hover:bg-primary/20 transition w-full text-center block"
        >
          Saiba mais
        </a>
      </div>
    </div>
  )
}

function CarrosselMobile({ items, whatsappLink }: { items: typeof marmores, whatsappLink: string }) {
  const [idx, setIdx] = useState(0)
  const item = items[idx]
  return (
    <div className="md:hidden relative">
      <div className="relative rounded-3xl bg-white shadow-xl overflow-hidden">
        <div className="relative h-80 overflow-hidden">
          <Image src={item.imagem} alt={item.nome} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0" />
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold text-primary mb-3 font-display">{item.nome}</h3>
          <p className="text-gray-600 leading-relaxed">{item.descricao}</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="mt-6 bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full hover:bg-primary/20 transition w-full text-center block">
            Saiba mais
          </a>
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-primary' : 'w-2 bg-primary/20'}`}
          />
        ))}
      </div>
      <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
        {idx + 1} / {items.length}
      </div>
    </div>
  )
}

export default function TiposPedra() {
  return (
    <>
      {/* MÁRMORES */}
      <section id="marmore" className="relative py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-4xl md:text-5xl font-bold text-primary mb-2 font-display">
            Nossa Linha de Mármores
          </h2>
          <p className="text-center max-w-3xl mx-auto text-gray-600 text-xl md:text-2xl font-light mb-8">
            Combinação perfeita de precisão, modernidade e a nobreza das pedras naturais.
          </p>
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4 flex-wrap justify-center">
              {['Qualidade Premium', 'Acabamento Impecável', 'Pedras Selecionadas'].map(t => (
                <span key={t} className="py-2 px-4 bg-primary/10 text-primary text-sm rounded-full font-medium">{t}</span>
              ))}
            </div>
          </div>
          <CarrosselMobile items={marmores} whatsappLink={empresa.whatsappLink} />
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {marmores.map(item => <PedraCard key={item.nome} item={item} whatsappLink={empresa.whatsappLink} />)}
          </div>
        </div>
      </section>

      {/* GRANITOS */}
      <section className="relative py-16 overflow-hidden bg-cover bg-center bg-fixed" style={{ backgroundImage: 'url("/images/projeto-7.webp")' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="container mx-auto px-4 relative">
          <h2 className="text-center text-4xl md:text-5xl font-bold text-white mb-2 font-display">
            Nossa Linha de Granitos
          </h2>
          <p className="text-center max-w-3xl mx-auto text-gray-200 text-xl md:text-2xl font-light mb-8">
            Durabilidade excepcional e beleza natural em cada peça.
          </p>
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4 flex-wrap justify-center">
              {['Qualidade Premium', 'Alta Durabilidade', 'Pedras Selecionadas'].map(t => (
                <span key={t} className="py-2 px-4 bg-white/10 backdrop-blur-sm rounded-full font-medium text-champagne text-sm">{t}</span>
              ))}
            </div>
          </div>
          <CarrosselMobile items={granitos} whatsappLink={empresa.whatsappLink} />
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {granitos.map(item => <PedraCard key={item.nome} item={item} whatsappLink={empresa.whatsappLink} />)}
          </div>
        </div>
      </section>

      {/* QUARTZOS */}
      <section className="relative py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-4xl md:text-5xl font-bold text-primary mb-2 font-display">
            Nossa Linha de Quartzos
          </h2>
          <p className="text-center max-w-3xl mx-auto text-gray-600 text-xl md:text-2xl font-light mb-8">
            Tecnologia e natureza em perfeita harmonia. Explore nossa seleção premium.
          </p>
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4 flex-wrap justify-center">
              {['Alta Resistência', 'Durabilidade Superior', 'Tecnologia Avançada'].map(t => (
                <span key={t} className="py-2 px-4 bg-primary/10 text-primary text-sm rounded-full font-medium">{t}</span>
              ))}
            </div>
          </div>
          <CarrosselMobile items={quartzos} whatsappLink={empresa.whatsappLink} />
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {quartzos.map(item => <PedraCard key={item.nome} item={item} whatsappLink={empresa.whatsappLink} />)}
          </div>
        </div>
      </section>
    </>
  )
}
