import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Sobre from '@/components/Sobre'
import Aplicacoes from '@/components/Aplicacoes'
import TiposPedra from '@/components/TiposPedra'
import Portfolio from '@/components/Portfolio'
import ComoContratar from '@/components/ComoContratar'
import Depoimentos from '@/components/Depoimentos'
import Contato from '@/components/Contato'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Aplicacoes />
        <TiposPedra />
        <Portfolio />
        <ComoContratar />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
