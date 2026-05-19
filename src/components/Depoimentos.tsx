'use client'

import { useState } from 'react'
import { depoimentos } from '@/lib/data'

function Estrelas({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Card({ dep }: { dep: typeof depoimentos[0] }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col h-full">
      <Estrelas count={dep.estrelas} />
      <p className="text-gray-600 leading-relaxed mt-5 flex-1">&ldquo;{dep.texto}&rdquo;</p>
      <div className="flex items-center gap-3 mt-8 pt-6 border-t border-gray-100">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          <span className="font-display font-bold text-primary text-lg leading-none">
            {dep.autor.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-gray-800 text-sm">{dep.autor}</p>
          <p className="text-gray-400 text-xs mt-0.5">Avaliação Google</p>
        </div>
        <svg className="w-5 h-5 text-[#4285F4] ml-auto shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
      </div>
    </div>
  )
}

export default function Depoimentos() {
  const [current, setCurrent] = useState(0)

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium mb-4 tracking-widest uppercase">Depoimentos</p>
          <h2 className="text-primary text-4xl md:text-5xl font-bold mb-4 leading-tight font-display">
            O que Nossos Clientes Dizem
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A satisfação dos nossos clientes é o melhor indicador da qualidade do nosso trabalho.
          </p>
        </div>

        {/* Desktop: 3 colunas */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {depoimentos.map((dep) => (
            <Card key={dep.autor} dep={dep} />
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <Card dep={depoimentos[current]} />
          <div className="flex justify-center gap-2 mt-6">
            {depoimentos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-primary' : 'w-2 bg-primary/20'}`}
              />
            ))}
          </div>
        </div>

        {/* Avaliação geral */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-md border border-gray-100">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-600 text-sm font-medium">
              <span className="text-gray-900 font-bold">5,0</span> · 718 avaliações no Google
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
