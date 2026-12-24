'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'

// Counts from 0 to `value` the first time it scrolls into view
const CountUp = ({ value, prefix = '', suffix = '', duration = 1.4 }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' })
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: v => setShown(Math.round(v))
    })
    return () => controls.stop()
  }, [inView, value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {shown.toLocaleString('id-ID')}
      {suffix}
    </span>
  )
}

export default CountUp
