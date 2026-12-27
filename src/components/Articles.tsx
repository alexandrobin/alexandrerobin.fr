import { readArticleMetadata } from '../articleMetadata'
import { useState, useEffect } from 'react'

interface Article {
    topics: string[];
    id: string;
    slug: string;
    title: string;
    date: string;
    excerpt: string;
}

function Articles() {
    const [articles, setArticles] = useState<Article[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                // Import all markdown files from articles folder
                const markdownFiles = import.meta.glob('/src/articles/*.md', { query: '?raw', import: 'default' })
                const articles: Article[] = []

                for (const [path, importFn] of Object.entries(markdownFiles)) {
                    const content = await importFn() as string
                    const metadata = readArticleMetadata(content)
                    const slug = path.split('/').pop()?.replace('.md', '') || ''

                    articles.push({
                        id: slug,
                        slug,
                        ...metadata
                    })
                }

                setArticles(articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
            } catch (error) {
                console.error('Error loading articles:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchArticles()
    }, [])

    if (loading) return <section className="articles"><p>Loading articles...</p></section>

    return (
        <section className="articles">
            <h2>Articles</h2>
            <div className="articles-grid">
                {articles.map(article => (
                    <div className="article-card" key={article.id}>
                    <a href={`/article/${article.slug}/`}>
                        <h3>{article.title}</h3>
                     </a>
                        <p className="article-date">{new Date(article.date).toLocaleDateString()}</p>
                        <p className="article-excerpt">{article.excerpt}</p>
                        {article.topics.length > 0 && <p aria-label="Topics">{article.topics.join(" · ")}</p>}
                    </div>
                   
                ))}
            </div>
        </section>
    )
}

export default Articles