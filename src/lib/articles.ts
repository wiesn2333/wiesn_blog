export interface ArticleMeta {
  title: string
  description: string
  date: Date
  tags: string[]
}

export interface Article extends ArticleMeta {
  slug: string
  content: string
}

const rawFiles = import.meta.glob('../content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parseTags(value: string): string[] {
  const trimmed = value.trim()
  if (!trimmed) return []
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed
      .slice(1, -1)
      .split(',')
      .map((tag) => tag.trim().replace(/^['"]|['"]$/g, ''))
      .filter(Boolean)
  }
  return [trimmed]
}

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const normalized = raw.replace(/\r\n?/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: normalized }

  const data: Record<string, string> = {}
  for (const line of (match[1] ?? '').split('\n')) {
    const separator = line.indexOf(':')
    if (separator === -1) continue
    const key = line.slice(0, separator).trim()
    const value = line.slice(separator + 1).trim()
    if (key) data[key] = value
  }

  return { data, content: match[2] ?? '' }
}

function loadArticles(): Article[] {
  return Object.entries(rawFiles)
    .map(([path, raw]) => {
      const { data, content } = parseFrontmatter(raw)
      const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? ''
      return {
        slug,
        title: data.title ?? slug,
        description: data.description ?? '',
        date: new Date(data.date ?? ''),
        tags: parseTags(data.tags ?? ''),
        content,
      }
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export const articles: Article[] = loadArticles()

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}
