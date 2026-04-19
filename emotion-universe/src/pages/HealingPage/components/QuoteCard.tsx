import { useMemo, useState } from 'react'
import { Button, Card } from '../../../components/ui'

const quotes = [
  '你不需要立刻变好，只需要被好好照顾。',
  '情绪不是问题，它在告诉你你很在意。',
  '把今天拆小一点，就更容易被完成。',
  '允许自己慢一点，也是一种力量。',
  '你已经在努力了，这一点很真实。',
  '先让身体松下来，心就会更清晰。',
]

export function QuoteCard() {
  const [index, setIndex] = useState(0)
  const quote = useMemo(() => quotes[index % quotes.length], [index])

  return (
    <Card className="space-y-3">
      <h3 className="text-base font-semibold text-[color:var(--text-primary)]">鼓励语录</h3>
      <p className="text-lg leading-relaxed text-[color:var(--text-secondary)]">{quote}</p>
      <div>
        <Button size="sm" variant="secondary" onClick={() => setIndex((v) => v + 1)}>
          换一句
        </Button>
      </div>
    </Card>
  )
}

