import Head from 'next/head'
import Hero from '../components/Hero'
import Services from '../components/Services'
import SuccessCases from '../components/SuccessCases'
import InsightDashboard from '../components/InsightDashboard'
import Testimonials from '../components/Testimonials'

export default function Home() {
  return (
    <>
      <Head>
        <title>Maatworks - Transforming Businesses Through Process Optimization</title>
        <meta name="description" content="Transforming businesses through process optimization and digital transformation. Expert consulting services for sustainable growth and operational excellence." />
        <meta name="keywords" content="process optimization, digital transformation, business consulting, efficiency improvement, team training" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Hero />
      <Services />
      <SuccessCases />
      <InsightDashboard />
      <Testimonials />

      <style jsx global>{`
        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
        .font-heading {
          font-family: 'Playfair Display', serif;
        }
        .font-body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </>
  )
}
