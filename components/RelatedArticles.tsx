import { Article } from '@/lib/content'
import { ArticleCard } from './ArticleCard'

interface RelatedArticlesProps {
  currentArticle: Article
  allArticles: Article[]
}

export default function RelatedArticles({ currentArticle, allArticles }: RelatedArticlesProps) {
  // Find related articles based on shared tags or same category
  const relatedByTags = allArticles.filter(
    (article) =>
      article.slug !== currentArticle.slug &&
      article.tags.some((tag) => currentArticle.tags.includes(tag))
  )

  const relatedByCategory = allArticles.filter(
    (article) =>
      article.slug !== currentArticle.slug &&
      article.category === currentArticle.category &&
      !relatedByTags.includes(article)
  )

  const related = [...relatedByTags, ...relatedByCategory].slice(0, 3)

  if (related.length === 0) return null

  return (
    <section className="mt-16">
      <h2 className="mb-6 text-2xl font-bold">Related Articles</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {related.map((article) => (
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
    </section>
  )
}
