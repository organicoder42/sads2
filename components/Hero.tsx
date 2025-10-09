import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'
import StatsCounter from './StatsCounter'
import { getAllArticles, getAllCategories, getAllTags } from '@/lib/content'

export default function Hero() {
  const articles = getAllArticles()
  const categories = getAllCategories()
  const tags = getAllTags()

  const stats = [
    { label: 'Articles Published', value: articles.length },
    { label: 'Topics Covered', value: categories.length },
    { label: 'Research Areas', value: tags.length, suffix: '+' },
    { label: 'AI-Generated', value: 100, suffix: '%' },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-science-600 via-tech-600 to-science-900 py-20 text-white md:py-32">
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
      <div className="container relative mx-auto px-4">
        <div className="max-w-3xl">
          <Badge className="mb-6 border-white/30 bg-white/10 text-white hover:bg-white/20">
            <Sparkles className="mr-2 h-4 w-4" />
            Powered by AI
          </Badge>
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Science at Digital Speed
          </h1>
          <p className="mb-8 text-xl text-gray-100">
            Exploring how artificial intelligence is accelerating scientific discovery
            in drug development, computational biology, and beyond
          </p>
          <div className="mb-12 flex flex-wrap gap-4">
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

          {/* Stats Counter */}
          <div className="rounded-xl border border-white/20 bg-white/5 p-8 backdrop-blur-sm">
            <StatsCounter stats={stats} />
          </div>
        </div>
      </div>
    </section>
  )
}
