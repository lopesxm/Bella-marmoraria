'use client'

import Image from 'next/image'
import { useState } from 'react'
import { portfolioItens } from '@/lib/data'

export default function Portfolio() {
  const [current, setCurrent] = useState(0)
  const total = portfolioItens.length
  const visible = 3
  const start = current * visible
  const shown = portfolioItens.slice(start, start + visible)
  const pages = Math.ceil(total / visible)

  return (
    <section id="galeria" className="relative py-24 bg-[#0a0a0a]">
      {/* Linhas decorativas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[1/4, 2/4, 3/4].map((pos, i) => (
          <div key={i} className="absolute top-0 h-screen w-px -skew-x-12 opacity-20"
            style={{ left: `${pos * 100}%`, background: 'linear-gradient(to bottom, transparent, #C7B08A, transparent)' }} />
        ))}
        {[1/3, 2/3].map((pos, i) => (
          <div key={i} className="absolute left-0 w-full h-px opacity-20"
            style={{ top: `${pos * 100}%`, background: 'linear-gradient(to right, transparent, #C7B08A, transparent)' }} />
        ))}
      </div>
      <div className="absolute inset-0 bg-primary/10" />

      <div className="container mx-auto px-4 relative">
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary bg-white/10 px-4 py-2 rounded-full mb-4 tracking-widest uppercase">
            Portfólio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            Inspire-se Com Nossos Projetos
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Conheça alguns dos nossos trabalhos realizados
          </p>
        </div>

        {/* Grid desktop */}
        <div className="hidden md:grid grid-cols-3 gap-6 mb-8 relative">
          {shown.map((item, i) => (
            <div key={`${item.nome}-${i}`} className="relative overflow-hidden rounded-xl aspect-[4/3] group">
              <Image
                src={item.imagem}
                alt={item.nome}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-500 opacity-100 group-hover:opacity-100" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-bold mb-2 font-display">{item.nome}</h3>
              </div>
            </div>
          ))}

          {/* Botões de navegação */}
          {current > 0 && (
            <button
              onClick={() => setCurrent(c => c - 1)}
              className="absolute -left-12 top-1/2 -translate-y-1/2 p-4 rounded-full bg-primary shadow-lg hover:bg-primary-dark transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
          )}
          {current < pages - 1 && (
            <button
              onClick={() => setCurrent(c => c + 1)}
              className="absolute -right-12 top-1/2 -translate-y-1/2 p-4 rounded-full bg-primary shadow-lg hover:bg-primary-dark transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          )}

          <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-white">
            {current + 1} / {pages}
          </div>
        </div>

        {/* Mobile: carrossel individual */}
        <div className="md:hidden relative">
          <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
            <Image
              src={portfolioItens[current].imagem}
              alt={portfolioItens[current].nome}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <h3 className="text-xl font-bold mb-2 font-display">{portfolioItens[current].nome}</h3>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {portfolioItens.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-champagne' : 'w-2 bg-white/30'}`} />
            ))}
          </div>
        </div>

        {/* Dots desktop */}
        <div className="hidden md:flex justify-center gap-2 mt-6">
          {Array.from({ length: pages }).map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-champagne' : 'w-2 bg-white/30'}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
