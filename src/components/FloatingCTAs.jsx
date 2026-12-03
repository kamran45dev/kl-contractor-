import { useEffect, useState } from 'react'
import ContactFloat from './ContactFloat'
import StickyCTA from './StickyCTA'
import useScrollPast from '../hooks/useScrollPast'

export default function FloatingCTAs() {
  const scrolledPast = useScrollPast(500)
  const [dismissed, setDismissed] = useState(false)
  const ctaVisible = scrolledPast && !dismissed

  useEffect(() => {
    document.documentElement.classList.toggle('has-sticky-cta', ctaVisible)
    return () => document.documentElement.classList.remove('has-sticky-cta')
  }, [ctaVisible])

  return (
    <>
      <ContactFloat raised={ctaVisible} />
      <StickyCTA visible={ctaVisible} onDismiss={() => setDismissed(true)} />
    </>
  )
}
