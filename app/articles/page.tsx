import { getAllArticles } from '@/lib/content'
import { ArticleCard } from '@/components/ArticleCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Explore our collection of articles on AI in science, drug discovery, computational biology, and more',
}

export default function ArticlesPage() {
  const articles = getAllArticles()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold">Articles</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Exploring how AI is transforming scientific discovery across multiple domains
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400">
            No articles yet. Check back soon for insights on AI in science!
          </p>
        </div>
      ) : (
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
      )}
    </div>
  )
}
