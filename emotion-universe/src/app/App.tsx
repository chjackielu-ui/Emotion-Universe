import { AppLayout } from './layout/AppLayout'
import { useLayoutEffect } from 'react'
import { useAppStore } from '../store'

function App() {
  const settings = useAppStore((s) => s.settings)

  useLayoutEffect(() => {
    document.documentElement.dataset.skin = settings.theme
    document.documentElement.dataset.scheme = settings.colorScheme
    document.body.classList.toggle('eu-bg-off', !settings.backgroundEffects)
    document.body.classList.toggle('eu-reduced-motion', settings.reducedMotion)
  }, [settings])

  return <AppLayout />
}

export default App
