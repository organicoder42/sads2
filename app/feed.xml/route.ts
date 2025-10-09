import { getAllArticles } from '@/lib/content'

export async function GET() {
  const baseUrl = 'https://scienceatdigitalspeed.com'
  const articles = getAllArticles()

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Science at Digital Speed</title>
    <link>${baseUrl}</link>
    <description>Exploring how AI is accelerating scientific discovery in drug discovery, computational biology, and beyond</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${articles
      .slice(0, 20)
      .map(
        (article) => `
    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${baseUrl}/articles/${article.slug}</link>
      <description><![CDATA[${article.description}]]></description>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
      <guid>${baseUrl}/articles/${article.slug}</guid>
      <category>${article.category}</category>
      <author>${article.author}</author>
    </item>`
      )
      .join('')}
  </channel>
</rss>`

  return new Response(rssFeed, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  })
}
