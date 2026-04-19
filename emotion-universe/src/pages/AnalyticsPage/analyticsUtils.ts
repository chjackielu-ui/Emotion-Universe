import type { EChartsOption } from 'echarts'
import { applyTimeRange, type TimeRangeFilter } from '../GrowthPage/timelineUtils'
import { EMOTION_OPTIONS, EVENT_CATEGORIES } from '../../modules/emotion/constants'
import type { EmotionEntry, EmotionKind } from '../../modules/emotion/types'

export interface AnalyticsSummary {
  insight: string[]
  risks: string[]
}

const emotionValence: Record<EmotionKind, number> = {
  happy: 1,
  calm: 0.6,
  anxious: -0.65,
  sad: -1,
  angry: -0.9,
  tired: -0.4,
}

const negativeEmotions: EmotionKind[] = ['anxious', 'sad', 'angry']

function getCssVar(name: string, fallback: string) {
  if (typeof window === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

export function getFilteredEntries(entries: EmotionEntry[], range: TimeRangeFilter) {
  const sorted = [...entries].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
  return applyTimeRange(sorted, range)
}

function baseAxisStyle() {
  return {
    axisLine: { lineStyle: { color: getCssVar('--chart-axis', 'rgba(255,255,255,0.22)') } },
    axisLabel: { color: getCssVar('--chart-label', '#bec9e9') },
    splitLine: { lineStyle: { color: getCssVar('--chart-grid', 'rgba(255,255,255,0.08)') } },
  }
}

export function createTrendOption(entries: EmotionEntry[]): EChartsOption {
  const labels = entries.map((entry) =>
    new Date(entry.createdAt).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
  )
  const values = entries.map((entry) => Number((entry.intensity * emotionValence[entry.emotion]).toFixed(1)))
  const lineStart = getCssVar('--chart-line-start', '#8a9aff')
  const lineEnd = getCssVar('--chart-line-end', '#7e8fff')
  const areaStart = getCssVar('--chart-area-start', 'rgba(138,154,255,0.35)')
  const areaEnd = getCssVar('--chart-area-end', 'rgba(138,154,255,0.02)')
  const tooltipBg = getCssVar('--chart-tooltip-bg', 'rgba(12,18,38,0.92)')
  const tooltipBorder = getCssVar('--chart-tooltip-border', 'rgba(147,167,231,0.35)')
  const tooltipText = getCssVar('--chart-tooltip-text', '#eff4ff')

  return {
    grid: { left: 30, right: 16, top: 20, bottom: 24, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: tooltipBg,
      borderColor: tooltipBorder,
      borderWidth: 1,
      textStyle: { color: tooltipText },
    },
    xAxis: { type: 'category', data: labels, ...baseAxisStyle() },
    yAxis: { type: 'value', min: -100, max: 100, ...baseAxisStyle() },
    series: [
      {
        type: 'line',
        smooth: true,
        symbolSize: 6,
        data: values,
        lineStyle: {
          width: 2.5,
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: lineStart },
              { offset: 1, color: lineEnd },
            ],
          },
        },
        itemStyle: { color: lineStart },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: areaStart },
              { offset: 1, color: areaEnd },
            ],
          },
        },
      },
    ],
  }
}

export function createEmotionRatioOption(entries: EmotionEntry[]): EChartsOption {
  const counts = new Map<EmotionKind, number>()
  entries.forEach((entry) => counts.set(entry.emotion, (counts.get(entry.emotion) ?? 0) + 1))

  const data = EMOTION_OPTIONS.map((item) => ({
    name: item.label,
    value: counts.get(item.key) ?? 0,
  })).filter((item) => item.value > 0)

  const tooltipBg = getCssVar('--chart-tooltip-bg', 'rgba(12,18,38,0.92)')
  const tooltipBorder = getCssVar('--chart-tooltip-border', 'rgba(147,167,231,0.35)')
  const tooltipText = getCssVar('--chart-tooltip-text', '#eff4ff')
  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: tooltipBg,
      borderColor: tooltipBorder,
      borderWidth: 1,
      textStyle: { color: tooltipText },
    },
    legend: { bottom: 0, textStyle: { color: getCssVar('--chart-label', '#bec9e9') } },
    series: [
      {
        type: 'pie',
        radius: ['45%', '72%'],
        center: ['50%', '46%'],
        itemStyle: { borderColor: getCssVar('--chart-tooltip-bg', 'rgba(12,18,38,0.92)'), borderWidth: 2 },
        label: { color: getCssVar('--chart-tooltip-text', '#eff4ff') },
        data,
      },
    ],
  }
}

export function createIntensityDistributionOption(entries: EmotionEntry[]): EChartsOption {
  const bins = [
    { label: '0-20', min: 0, max: 20, count: 0 },
    { label: '21-40', min: 21, max: 40, count: 0 },
    { label: '41-60', min: 41, max: 60, count: 0 },
    { label: '61-80', min: 61, max: 80, count: 0 },
    { label: '81-100', min: 81, max: 100, count: 0 },
  ]

  entries.forEach((entry) => {
    const target = bins.find((bin) => entry.intensity >= bin.min && entry.intensity <= bin.max)
    if (target) {
      target.count += 1
    }
  })

  const tooltipBg = getCssVar('--chart-tooltip-bg', 'rgba(12,18,38,0.92)')
  const tooltipBorder = getCssVar('--chart-tooltip-border', 'rgba(147,167,231,0.35)')
  const tooltipText = getCssVar('--chart-tooltip-text', '#eff4ff')
  const areaStart = getCssVar('--chart-area-start', 'rgba(94,234,212,0.8)')
  const areaEnd = getCssVar('--chart-area-end', 'rgba(45,212,191,0.35)')
  return {
    grid: { left: 24, right: 16, top: 20, bottom: 24, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: tooltipBg,
      borderColor: tooltipBorder,
      borderWidth: 1,
      textStyle: { color: tooltipText },
    },
    xAxis: { type: 'category', data: bins.map((item) => item.label), ...baseAxisStyle() },
    yAxis: { type: 'value', ...baseAxisStyle() },
    series: [
      {
        type: 'bar',
        data: bins.map((item) => item.count),
        barWidth: '45%',
        itemStyle: {
          borderRadius: [8, 8, 0, 0],
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: areaStart },
              { offset: 1, color: areaEnd },
            ],
          },
        },
      },
    ],
  }
}

export function createTopTags(entries: EmotionEntry[]) {
  const counts = new Map<string, number>()
  entries.forEach((entry) => {
    entry.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1))
  })
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
}

export function createSummary(entries: EmotionEntry[]): AnalyticsSummary {
  if (entries.length === 0) {
    return { insight: [], risks: [] }
  }

  const latest = entries.slice(-7)
  const avgIntensity = latest.reduce((acc, item) => acc + item.intensity, 0) / latest.length
  const negativeCount = entries.filter((entry) => negativeEmotions.includes(entry.emotion)).length
  const topCategory = [...EVENT_CATEGORIES]
    .map((category) => ({
      label: category.label,
      count: entries.filter((entry) => entry.category === category.key).length,
    }))
    .sort((a, b) => b.count - a.count)[0]

  const insight = [
    `最近 ${latest.length} 条记录的平均情绪强度为 ${avgIntensity.toFixed(1)}，整体波动${avgIntensity >= 60 ? '偏高' : '相对平稳'}。`,
    `${topCategory.label} 相关记录出现 ${topCategory.count} 次，是当前最主要的情绪触发场景。`,
    `当前时间范围内共记录 ${entries.length} 次，情绪追踪连续性正在逐步建立。`,
  ]

  const risks: string[] = []
  const latestNegativeStreak = [...entries]
    .reverse()
    .slice(0, 5)
    .filter((entry) => negativeEmotions.includes(entry.emotion)).length
  if (latestNegativeStreak >= 3) {
    risks.push('最近多条记录出现低落或焦虑情绪，建议安排一次低负荷恢复时段。')
  }

  if (negativeCount / entries.length >= 0.55) {
    risks.push('当前负面情绪占比偏高，可以尝试增加“短时放松 + 规律作息”的组合策略。')
  }

  const stressCategory = [...EVENT_CATEGORIES]
    .map((category) => ({
      label: category.label,
      count: entries.filter(
        (entry) => category.key === entry.category && negativeEmotions.includes(entry.emotion) && entry.intensity >= 70,
      ).length,
    }))
    .sort((a, b) => b.count - a.count)[0]
  if (stressCategory.count >= 3) {
    risks.push(`${stressCategory.label} 场景下的高强度负面情绪较集中，建议针对该场景做节奏拆分。`)
  }

  return { insight, risks }
}
