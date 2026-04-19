/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { Card } from '../../../components/ui'
import { Loading } from '../../../components/ui/Loading'

interface EChartCardProps {
  title: string
  subtitle: string
  option: EChartsOption
  height?: string
}

export function EChartCard({ title, subtitle, option, height = 'h-72' }: EChartCardProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const instanceRef = useRef<echarts.ECharts | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }
    if (!instanceRef.current) {
      instanceRef.current = echarts.init(chartRef.current)
      setReady(true)
    }
    instanceRef.current.setOption(option, { notMerge: true })
    const onResize = () => instanceRef.current?.resize()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [option])

  useEffect(() => {
    return () => {
      instanceRef.current?.dispose()
      instanceRef.current = null
    }
  }, [])

  return (
    <Card className="space-y-1">
      <div>
        <h3 className="text-base font-semibold text-[color:var(--text-primary)]">{title}</h3>
        <p className="eu-caption">{subtitle}</p>
      </div>
      <div className="relative">
        <div
          ref={chartRef}
            className={`w-full rounded-[14px] border border-[var(--card-border)] bg-[var(--bg-elevated)] ${height}`}
        />
        {!ready ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Loading label="图表加载中…" />
          </div>
        ) : null}
      </div>
    </Card>
  )
}
