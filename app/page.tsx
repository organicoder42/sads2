import Hero from '@/components/Hero'
import FeaturedArticles from '@/components/FeaturedArticles'
import ContentPillars from '@/components/ContentPillars'
import Newsletter from '@/components/Newsletter'
import { getAllArticles } from '@/lib/content'

export default function Home() {
  const allArticles = getAllArticles()
  const featuredArticles = allArticles
    .filter(article => article.featured)
    .slice(0, 3)

  return (
    <>
      <Hero />
      <FeaturedArticles articles={featuredArticles} />
      <ContentPillars />
      <Newsletter />
    </>
  )
}
