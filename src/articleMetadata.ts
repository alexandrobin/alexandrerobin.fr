// Existing articles use plain scalars; the importer writes JSON-quoted YAML values.
export function readArticleMetadata(content: string) {
    const header = content.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---(?:\n|$)/)?.[1]
    if (!header) throw new Error('Missing article frontmatter')
    const fields = new Map<string, string>()
    for (const line of header.split('\n')) {
        const separator = line.indexOf(':')
        if (separator > 0) fields.set(line.slice(0, separator), line.slice(separator + 1).trim())
    }
    function scalar(key: string): string {
        const value = fields.get(key) || ''
        return value.startsWith('"') ? JSON.parse(value) : value
    }
    const title = scalar('title')
    if (!title) throw new Error('Missing article title')
    const topics: unknown = JSON.parse(fields.get('topics') || '[]')
    if (!Array.isArray(topics) || !topics.every(tag => typeof tag === 'string')) throw new Error('Invalid topics')
    const order = scalar('featured_order').trim()
    const featuredOrder = order ? Number(order) : undefined
    if (featuredOrder !== undefined && (!Number.isSafeInteger(featuredOrder) || featuredOrder < 1)) {
        throw new Error('featured_order must be a positive integer')
    }
    return {
        title, status: scalar('status'), updated: scalar('updated'),
        excerpt: scalar('excerpt'), date: scalar('date'), image: scalar('image'), topics,
        featured: scalar('featured') === 'true', featuredOrder, shortTitle: scalar('short_title').trim()
    }
}
