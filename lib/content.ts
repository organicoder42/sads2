import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

export interface ArticleFrontmatter {
  title: string
  description: string
  date: string
  author: string
  category: string
  tags: string[]
  featured?: boolean
  image?: string
}

export interface Article extends ArticleFrontmatter {
  slug: string
  content: string
  readingTime: string
}

const articlesDirectory = path.join(process.cwd(), 'content/articles')

export function getAllArticles(): Article[] {
  // Check if directory exists
  if (!fs.existsSync(articlesDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(articlesDirectory)
  const articles = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '')
      const fullPath = path.join(articlesDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)
      const readTime = readingTime(content)

      return {
        slug,
        content,
        readingTime: readTime.text,
        ...(data as ArticleFrontmatter),
      }
    })

  // Sort by date
  return articles.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })
}

export function getArticleBySlug(slug: string): Article | null {
  try {
    const fullPath = path.join(articlesDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const readTime = readingTime(content)

    return {
      slug,
      content,
      readingTime: readTime.text,
      ...(data as ArticleFrontmatter),
    }
  } catch {
    return null
  }
}

export function getArticlesByCategory(category: string): Article[] {
  const articles = getAllArticles()
  return articles.filter((article) => article.category === category)
}

export function getAllCategories(): string[] {
  const articles = getAllArticles()
  const categories = articles.map((article) => article.category)
  return Array.from(new Set(categories))
}

export function getAllTags(): string[] {
  const articles = getAllArticles()
  const tags = articles.flatMap((article) => article.tags)
  return Array.from(new Set(tags))
}
