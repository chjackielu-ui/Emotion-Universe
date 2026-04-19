import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageTitle } from '../../components/common'
import { Button, Card, EmptyState, PageShell, Tag } from '../../components/ui'
import { ROUTES } from '../../constants/routes'
import { useEmotionStore } from '../../store'
import type { TimeRangeFilter } from '../GrowthPage/timelineUtils'
import { EChartCard } from './components'
import {
  createEmotionRatioOption,
  createIntensityDistributionOption,
  createSummary,
  createTopTags,
  createTrendOption,
  getFilteredEntries,
} from './analyticsUtils'

export function AnalyticsPage() {
  const navigate = useNavigate()
  const entries = useEmotionStore((state) => state.entries)
  const [range, setRange] = useState<TimeRangeFilter>('7d')

  const filtered = useMemo(() => getFilteredEntries(entries, range), [entries, range])
  const trendOption = useMemo(() => createTrendOption(filtered), [filtered])
  const ratioOption = useMemo(() => createEmotionRatioOption(filtered), [filtered])
  const intensityOption = useMemo(() => createIntensityDistributionOption(filtered), [filtered])
  const topTags = useMemo(() => createTopTags(filtered), [filtered])
  const summary = useMemo(() => createSummary(filtered), [filtered])

  const rangeOptions: Array<{ label: string; value: TimeRangeFilter }> = [
    { label: '最近 7 天', value: '7d' },
    { label: '最近 30 天', value: '30d' },
    { label: '全部', value: 'all' },
  ]

  return (
    <PageShell>
      <PageTitle title="情绪分析" description="趋势图、分布图和时段洞察将在这里展示。" />

      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-[color:var(--text-primary)]">分析时间范围</h2>
            <p className="eu-caption">切换时间后，所有图表与洞察同步更新。</p>
          </div>
          <Tag>{filtered.length} 条样本</Tag>
        </div>
        <div className="flex flex-wrap gap-2">
          {rangeOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setRange(item.value)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                range === item.value
                  ? 'border-[var(--border-color)] bg-[var(--surface-overlay)] text-[color:var(--text-primary)]'
                  : 'border-[var(--border-color)] text-[color:var(--text-secondary)] hover:brightness-[1.06]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </Card>

      {entries.length === 0 ? (
        <Card className="space-y-4">
          <EmptyState title="还没有足够的数据用于分析" description="先记录几次情绪，分析舱会生成趋势图和洞察结论。" />
          <div className="flex justify-center">
            <Button onClick={() => navigate(ROUTES.emotionLog)}>去记录情绪</Button>
          </div>
        </Card>
      ) : filtered.length === 0 ? (
        <Card>
          <p className="eu-body">当前时间范围下没有数据，试试切换到更长时间范围。</p>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            <EChartCard title="情绪趋势（强度×倾向）" subtitle="折线展示情绪波动方向与强度变化" option={trendOption} />
            <EChartCard title="情绪类别占比" subtitle="查看不同情绪类型在当前阶段的分布" option={ratioOption} />
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
            <EChartCard title="情绪强度分布" subtitle="识别高压与低压区间出现频率" option={intensityOption} />

            <Card className="space-y-3">
              <h3 className="text-base font-semibold text-[color:var(--text-primary)]">高频标签统计</h3>
              <p className="eu-caption">反映高频触发主题，可用于后续习惯/任务联动。</p>
              {topTags.length === 0 ? (
                <p className="eu-body">当前样本没有标签数据。</p>
              ) : (
                <div className="space-y-2">
                  {topTags.map((item) => (
                    <div key={item.tag} className="eu-glass flex items-center justify-between rounded-[12px] px-3 py-2">
                      <p className="text-sm text-[color:var(--text-secondary)]">#{item.tag}</p>
                      <Tag>{item.count} 次</Tag>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="space-y-3">
              <h3 className="text-base font-semibold text-[color:var(--text-primary)]">情绪洞察总结</h3>
              {summary.insight.map((line) => (
                <p key={line} className="eu-body">
                  {line}
                </p>
              ))}
            </Card>

            <Card className="space-y-3">
              <h3 className="text-base font-semibold text-[color:var(--text-primary)]">温和风险提示</h3>
              {summary.risks.length === 0 ? (
                <p className="eu-body">当前阶段未出现明显风险信号，继续保持记录节奏即可。</p>
              ) : (
                summary.risks.map((line) => (
                  <p key={line} className="eu-body">
                    {line}
                  </p>
                ))
              )}
            </Card>
          </div>
        </>
      )}
    </PageShell>
  )
}
