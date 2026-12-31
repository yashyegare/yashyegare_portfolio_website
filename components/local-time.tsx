"use client"

import { useSyncExternalStore } from "react"

const MINUTE = 60_000

/** Calls back at the start of every minute. */
function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>
  function schedule() {
    timer = setTimeout(() => {
      onChange()
      schedule()
    }, MINUTE - (Date.now() % MINUTE))
  }
  schedule()
  return () => clearTimeout(timer)
}

/** The current time in `timeZone`. Empty until the page loads, because the server's time would be out of date. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone }).format(new Date()),
    () => "",
  )

  return time ? <span className="local-time tabular-nums"> · {time}</span> : null
}
