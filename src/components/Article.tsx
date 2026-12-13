import { isValidElement, type ComponentProps, useState, useEffect } from 'react'
import { useParams } from 'react-router'
import ReactMarkdown, { type Components } from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

function Article() {
    const { slug } = useParams<{ slug: string }>()
    const [content, setContent] = useState<string>('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadArticle = async () => {
            try {
                const markdownFiles = import.meta.glob('/src/articles/*.md', { query: '?raw', import: 'default' })
                const path = `/src/articles/${slug}.md`
                const importFn = markdownFiles[path]
                if (importFn) {
                    const rawContent = await importFn() as string
                    setContent(rawContent.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ''))
                } else {
                    setContent('Article not found')
                }
            } catch (error) {
                console.error('Error loading article:', error)
                setContent('Error loading article')
            } finally {
                setLoading(false)
            }
        }

        if (slug) {
            loadArticle()
        }
    }, [slug])

    const components: Partial<Components> = {
        // Handle block code via <pre> so inline spans never get misclassified
        pre: (preProps) => {
            const child = Array.isArray(preProps.children) ? preProps.children[0] : preProps.children
            const codeProps = isValidElement<ComponentProps<"code">>(child) ? child.props : undefined
            const className = codeProps?.className || ''
            const codeString = String(codeProps?.children ?? '').replace(/\n$/, '')
            const match = /language-(\w+)/.exec(className)

            if (match) {
                return (
                    <SyntaxHighlighter style={oneDark} language={match[1]} PreTag="div">
                        {codeString}
                    </SyntaxHighlighter>
                )
            }
            return (
                <pre className="md-codeblock">
                    <code className={className}>{codeString}</code>
                </pre>
            )
        },
        // Inline code spans only
        code: (props) => {
            const { className, children } = props
            return (
                <code className={`md-inline-code ${className ?? ''}`}>
                    {children}
                </code>
            )
        },
        blockquote: (props) => (
            <blockquote className="custom-blockquote" {...props} />
        ),
    }

    if (loading) return <div>Loading...</div>

    return (
        <>
            <a href="/"><p>Back</p></a>
            <div className="article">
                <ReactMarkdown components={components}>{content}</ReactMarkdown>
            </div>
        </>
    )
}

export default Article
