import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-science-600 via-tech-600 to-science-900 py-20 text-white md:py-32">
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
      <div className="container relative mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Science at Digital Speed
          </h1>
          <p className="mb-8 text-xl text-gray-100">
            Exploring how artificial intelligence is accelerating scientific discovery
            in drug development, computational biology, and beyond
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/articles">
              <Button size="lg" className="bg-white text-science-900 hover:bg-gray-100">
                Explore Articles
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="border-2 border-white bg-transparent text-white hover:bg-white/10">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
