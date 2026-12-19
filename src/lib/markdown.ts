function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeAttr(text: string): string {
  return escapeHtml(text)
}

function renderInline(text: string): string {
  const tokens = text.split(
    /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g,
  )

  return tokens
    .map((token) => {
      if (!token) return ''

      const code = token.match(/^`([^`]+)`$/)
      if (code) return `<code>${escapeHtml(code[1] ?? '')}</code>`

      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link) {
        const label = renderInline(link[1] ?? '')
        const href = escapeAttr((link[2] ?? '').trim())
        return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
      }

      const strong = token.match(/^\*\*([^*]+)\*\*$/)
      if (strong) return `<strong>${renderInline(strong[1] ?? '')}</strong>`

      const em = token.match(/^\*([^*]+)\*$/)
      if (em) return `<em>${renderInline(em[1] ?? '')}</em>`

      return escapeHtml(token)
    })
    .join('')
}

function isBlockStart(line: string): boolean {
  return (
    /^\s*```/.test(line) ||
    /^#{1,6}\s+/.test(line) ||
    /^\s*>/.test(line) ||
    /^\s*([-*+]|\d+\.)\s+/.test(line) ||
    /^\s*([-*_])\s*(\1\s*){2,}$/.test(line)
  )
}

function renderBlocks(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n')
  const output: string[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i] ?? ''

    if (line.trim() === '') {
      i++
      continue
    }

    const fence = line.match(/^\s*```\s*(\S*)\s*$/)
    if (fence) {
      const lang = fence[1] ?? ''
      const code: string[] = []
      i++
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i] ?? '')) {
        code.push(lines[i] ?? '')
        i++
      }
      i++
      const cls = lang ? ` class="language-${escapeAttr(lang)}"` : ''
      output.push(`<pre><code${cls}>${escapeHtml(code.join('\n'))}</code></pre>`)
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      const level = heading[1]?.length ?? 1
      output.push(`<h${level}>${renderInline(heading[2] ?? '')}</h${level}>`)
      i++
      continue
    }

    if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(line)) {
      output.push('<hr />')
      i++
      continue
    }

    if (/^\s*>/.test(line)) {
      const quote: string[] = []
      while (i < lines.length && /^\s*>/.test(lines[i] ?? '')) {
        quote.push((lines[i] ?? '').replace(/^\s*>\s?/, ''))
        i++
      }
      output.push(`<blockquote>${renderBlocks(quote.join('\n'))}</blockquote>`)
      continue
    }

    const unordered = /^\s*[-*+]\s+(.*)$/
    if (unordered.test(line)) {
      const items: string[] = []
      while (i < lines.length && unordered.test(lines[i] ?? '')) {
        items.push(`<li>${renderInline((lines[i] ?? '').match(unordered)?.[1] ?? '')}</li>`)
        i++
      }
      output.push(`<ul>${items.join('')}</ul>`)
      continue
    }

    const ordered = /^\s*\d+\.\s+(.*)$/
    if (ordered.test(line)) {
      const items: string[] = []
      while (i < lines.length && ordered.test(lines[i] ?? '')) {
        items.push(`<li>${renderInline((lines[i] ?? '').match(ordered)?.[1] ?? '')}</li>`)
        i++
      }
      output.push(`<ol>${items.join('')}</ol>`)
      continue
    }

    const paragraph: string[] = []
    while (i < lines.length && (lines[i] ?? '').trim() !== '' && !isBlockStart(lines[i] ?? '')) {
      paragraph.push((lines[i] ?? '').trim())
      i++
    }
    output.push(`<p>${renderInline(paragraph.join('\n'))}</p>`)
  }

  return output.join('\n')
}

export function renderMarkdown(markdown: string): string {
  return renderBlocks(markdown)
}
