import { Article } from '@/lib/content'
import { ArticleCard } from './ArticleCard'

interface FeaturedArticlesProps {
  articles: Article[]
}

export default function FeaturedArticles({ articles }: FeaturedArticlesProps) {
  if (articles.length === 0) {
    return null
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-3xl font-bold">Featured Articles</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard
              key={article.slug}
              title={article.title}
              description={article.description}
              date={article.date}
              category={article.category}
              readingTime={article.readingTime}
              slug={article.slug}
              featured={article.featured}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
