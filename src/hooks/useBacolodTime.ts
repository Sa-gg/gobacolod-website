import { useEffect, useState } from 'react'

const timeFormatter = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'Asia/Manila',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** Live clock for Bacolod (Asia/Manila), refreshed every half minute. */
export function useBacolodTime() {
  const [time, setTime] = useState(() => timeFormatter.format(new Date()))

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(timeFormatter.format(new Date()))
    }, 30_000)

    return () => window.clearInterval(intervalId)
  }, [])

  return time
}
