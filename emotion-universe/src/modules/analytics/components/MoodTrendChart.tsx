import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

export function MoodTrendChart() {
  const chartRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const chart = echarts.init(chartRef.current)
    chart.setOption({
      backgroundColor: 'transparent',
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        axisLabel: { color: '#cbd5e1' },
      },
      yAxis: {
        type: 'value',
        min: -5,
        max: 5,
        axisLabel: { color: '#cbd5e1' },
      },
      series: [
        {
          type: 'line',
          smooth: true,
          data: [1, -1, 2, 0, 3, 1, 2],
          lineStyle: { color: '#818cf8', width: 3 },
          areaStyle: { color: 'rgba(129, 140, 248, 0.25)' },
        },
      ],
      grid: { left: 20, right: 20, top: 20, bottom: 20, containLabel: true },
    })

    const resizeHandler = () => chart.resize()
    window.addEventListener('resize', resizeHandler)

    return () => {
      window.removeEventListener('resize', resizeHandler)
      chart.dispose()
    }
  }, [])

  return <div ref={chartRef} className="h-72 w-full" />
}
