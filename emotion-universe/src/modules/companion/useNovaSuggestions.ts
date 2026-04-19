import { useMemo } from 'react'
import type { CompanionPageKey } from './types'
import { novaSuggestions, type NovaSuggestion } from './novaSuggestions'

function shuffle<T>(items: T[]) {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

export function useNovaSuggestions(page: CompanionPageKey, seed: number) {
  return useMemo(() => {
    const prioritized = novaSuggestions.filter((item) => item.pages?.includes(page))
    const fallback = novaSuggestions.filter((item) => !prioritized.includes(item))
    const ordered: NovaSuggestion[] = [...shuffle(prioritized), ...shuffle(fallback)]
    const count = page === 'home' ? 3 : 2
    return ordered.slice(0, count === 2 ? 2 + (seed % 2) : 3)
  }, [page, seed])
}

