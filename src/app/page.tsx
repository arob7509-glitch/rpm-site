import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Hero from '@/components/home/Hero'
import ClientLogos from '@/components/home/ClientLogos'
import FeaturedWork from '@/components/home/FeaturedWork'
import DifferentiatorBlock from '@/components/home/DifferentiatorBlock'
import Testimonials from '@/components/home/Testimonials'
import FooterCTA from '@/components/home/FooterCTA'
import StructuredData from '@/components/StructuredData'
import { SITE_CONFIG } from '@/data/content'

export const metadata: Metadata = {
  title: 'Robertson Pro Media — Brand Films & Fundraising Campaigns | Northwest Arkansas',
  description:
    'Robertson Pro Media produces brand films, fundraising campaigns, and documentary-style videos for Fortune 500 brands, Walmart suppliers, and mission-driven nonprofits. Fayetteville, AR.',
  alternates: {
    canonical: SITE_CONFIG.url,
  },
}

// FAQ structured data — GEO signal for AI search (ChatGPT, Perplexity, Gemini)
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What types of video production does Robertson Pro Media specialize in?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Robertson Pro Media specializes in three areas: brand and corporate films for Fortune 500 companies and Walmart suppliers, fundraising and cause campaign videos for nonprofits and foundations, and documentary-style awareness films for organizations driving social change.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Robertson Pro Media located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Robertson Pro Media is based in Fayetteville, Arkansas (Northwest Arkansas) and works with clients nationally, including Fortune 500 brands, Walmart ecosystem suppliers, and nonprofits across the United States.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who founded Robertson Pro Media and what is their background?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Robertson Pro Media was founded by Todd Robertson, a former broadcast journalist with over twenty years of experience. His journalism background — structured storytelling, interview technique, and narrative arc — distinguishes RPM's approach from conventional video production companies.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is the typical budget for a Robertson Pro Media project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Robertson Pro Media primarily works with clients whose project budgets range from $10,000 to $150,000 or more, depending on scope. They work with Walmart suppliers, Fortune 500 corporate communications teams, and nonprofit organizations running major fundraising campaigns.',
      },
    },
    {
      '@type': 'Question',
      name: 'Has Robertson Pro Media worked with Walmart suppliers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes. Robertson Pro Media has produced brand films and supplier story videos for companies within Walmart's supplier ecosystem, including Tyson Foods, Reckitt, General Mills, and others. The firm's proximity to Walmart's Bentonville headquarters gives it specific expertise in this market.",
      },
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <StructuredData schema={faqSchema} />
      <Navigation />
      <main id="main-content">
        <Hero />
        <ClientLogos />
        <FeaturedWork />
        <DifferentiatorBlock />
        <Testimonials />
        <FooterCTA />
      </main>
      <Footer />
    </>
  )
}
